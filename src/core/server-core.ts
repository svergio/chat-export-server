import fs from 'node:fs';
import os from 'node:os';
import {
  ERROR_CODES,
  ProtocolError,
  validateRpcRequest,
  OP_SCHEMAS
} from '@chat-export/protocol';
import { loadConfig, saveConfig, updateSettings, resolveExportDir } from './config.js';
import { PACKAGE_VERSION } from './pkg-version.js';
import {
  generateMcpToken,
  hashKey,
  isBrowserToken,
  isMcpToken,
  mintBrowserId,
  verifyKey,
  writeMcpTokenArtifacts
} from './keys.js';
import { appendAudit, readAuditLines } from './audit.js';
import {
  assertAdvancedMcpTos,
  assertCreateAllowed,
  assertDestructiveAllowed,
  assertPlatformEnabled,
  assertProjectsAllowed,
  mergePlatformsList
} from './settings.js';
import { resolveExportOutDir, writeExportFiles } from './export-files.js';
import { toProtocolError } from './errors.js';
import { resolveHome } from './paths.js';
import { openDatabase, describeDatabase } from './db/index.js';
import { ChatCacheManager } from './chat-cache.js';
import { clearTabSnapshots, replaceTabSnapshots, searchTabSnapshots } from './tab-index.js';
import { createLogger, type FileLogger } from './logger.js';
import { JobManager, clampAskTimeout, type JobManagerOptions } from './jobs/job-manager.js';
import { isTerminal } from './jobs/job-store.js';
import { loadFiles, type FileRef } from './attachments.js';
import {
  enforceCaptchaPolicy,
  stripCaptchaArgs,
  withHost,
  type HostEnvelope
} from './captcha-policy.js';
import type { BrowserHub } from '../hub/browser-hub.js';
import type { DatabaseAdapter, LoadedConfig, Row } from '../types.js';

const KNOWN_PROTOCOL_OPS = new Set(Object.keys(OP_SCHEMAS));

export interface ServerCoreOptions {
  home?: string;
  hub?: BrowserHub | null;
  serverVersion?: string;
  db?: DatabaseAdapter | null;
  logger?: FileLogger;
}

export interface CallOpOptions {
  confirm?: boolean;
}

type OpArgs = Record<string, any>;

export class ServerCore {
  home: string;
  config: LoadedConfig;
  hub: BrowserHub | null;
  serverVersion: string;
  _db: DatabaseAdapter | null;
  _chatCache: ChatCacheManager | null;
  _jobs: JobManager | null;
  _jobOpts?: JobManagerOptions;
  logger: FileLogger;

  constructor(opts: ServerCoreOptions = {}) {
    this.home = opts.home || resolveHome();
    this.config = loadConfig(this.home);
    this.hub = opts.hub || null;
    this.serverVersion = opts.serverVersion || PACKAGE_VERSION;
    this._db = opts.db || null;
    this._chatCache = null;
    this._jobs = null;
    this.logger = opts.logger || createLogger(this.config, () => this._db || null);
  }

  get jobs(): JobManager {
    if (!this._jobs) this._jobs = new JobManager(this, this._jobOpts);
    return this._jobs;
  }

  startJobLanes(hub: BrowserHub, opts?: JobManagerOptions): void {
    this._jobOpts = opts;
    this.jobs.attachHub(hub);
  }

  get chatCache(): ChatCacheManager {
    if (!this._chatCache) this._chatCache = new ChatCacheManager(this.db, this);
    return this._chatCache;
  }

  /** Opened and migrated on first use so one-shot CLI commands do not touch the database. */
  get db(): DatabaseAdapter {
    if (!this._db) {
      this._db = openDatabase(this.config);
      if (this.logger) this.logger._db = () => this._db;
    }
    return this._db;
  }

  close(): void {
    if (this._jobs) {
      this._jobs.close();
      this._jobs = null;
    }
    if (!this._db) return;
    const db = this._db;
    this._db = null;
    db.close();
  }

  reloadConfig(): LoadedConfig {
    this.config = loadConfig(this.home);
    return this.config;
  }

  setHub(hub: BrowserHub | null): void {
    this.hub = hub;
  }

  verifyBearer(token: string | null | undefined): boolean {
    return this.verifyMcpBearer(token);
  }

  ensureAuthState() {
    const token = this.ensureActiveMcpToken();
    this.syncRegisteredBrowsers();
    return token;
  }

  verifyMcpBearer(token: string | null | undefined): boolean {
    if (!token || !isMcpToken(token)) return false;
    const rows = this.db.all(
      'SELECT id, salt, hash FROM mcp_tokens WHERE revoked_at IS NULL ORDER BY created_at DESC, id DESC'
    );
    for (const row of rows) {
      if (!verifyKey(token, row)) continue;
      this.db.run('UPDATE mcp_tokens SET last_used_at = ? WHERE id = ?', [new Date().toISOString(), row.id]);
      return true;
    }
    return false;
  }

  authorizeBrowserHello(hello: any, meta: { remoteAddress?: string } = {}) {
    if (!isBrowserToken(hello?.key)) return null;
    const claimedId = typeof hello?.browserId === 'string' ? hello.browserId.trim() : '';
    const rows = this.db.all(
      'SELECT browser_id, label, salt, hash, fingerprint, host_ip, permissions_json, status, connected_at, updated_at, tabs_json FROM browsers ORDER BY browser_id'
    );

    const toAuth = (row: any) => ({
      browserId: row.browser_id,
      browserLabel: row.label || hello.browserLabel || row.browser_id,
      fingerprint: row.fingerprint,
      hostIp: meta.remoteAddress || row.host_ip || '',
      permissions: parseJson(row.permissions_json, {
        allowCreate: true,
        allowDestructive: false,
        allowProjects: true
      }),
      tabs: parseJson(row.tabs_json, [])
    });

    // Prefer claimed browserId + key. Fallback: key alone.
    // Two Chrome profiles can clone the same ce.browserId; the ceb_ key is the real identity.
    if (claimedId) {
      for (const row of rows) {
        if (row.browser_id !== claimedId) continue;
        if (!verifyKey(hello.key, row)) continue;
        return toAuth(row);
      }
    }
    for (const row of rows) {
      if (!verifyKey(hello.key, row)) continue;
      if (claimedId && claimedId !== row.browser_id) {
        this.audit({
          action: 'ws.hello',
          ok: true,
          reason: 'browserId_key_mismatch_remapped',
          claimedBrowserId: claimedId,
          browserId: row.browser_id,
          fingerprint: row.fingerprint
        });
      }
      return toAuth(row);
    }

    if (claimedId) {
      const revoked = this.db.all(
        'SELECT salt, hash, fingerprint FROM browser_revoked_tokens WHERE browser_id = ? ORDER BY revoked_at DESC',
        [claimedId]
      );
      for (const row of revoked) {
        if (!verifyKey(hello.key, row)) continue;
        this.audit({
          action: 'ws.hello',
          ok: false,
          code: ERROR_CODES.UNAUTHORIZED,
          reason: 'revoked_token',
          browserId: claimedId,
          fingerprint: row.fingerprint
        });
        return null;
      }
    }
    return null;
  }

  ensureActiveMcpToken() {
    const active = this.db.get(
      'SELECT id, fingerprint, created_at AS createdAt FROM mcp_tokens WHERE revoked_at IS NULL ORDER BY created_at DESC, id DESC LIMIT 1'
    );
    if (active) return { created: false, ...active };
    const preset = String(process.env.CHAT_EXPORT_MCP_TOKEN || '').trim();
    const created =
      preset && isMcpToken(preset)
        ? this.#insertMcpTokenFromPlain(preset, { label: 'env' })
        : this.#insertMcpToken({ rotate: false, label: 'default' });
    this.audit({ action: 'mcp_token.bootstrap', keyId: created.id, fingerprint: created.fingerprint, ok: true });
    return { created: true, id: created.id, fingerprint: created.fingerprint, createdAt: created.createdAt };
  }

  keyNew() {
    const created = this.#insertMcpToken({ rotate: false, label: 'manual' });
    this.audit({ action: 'mcp_token.new', keyId: created.id, fingerprint: created.fingerprint, ok: true });
    return created;
  }

  keyRotate() {
    const created = this.#insertMcpToken({ rotate: true, label: 'rotated' });
    this.audit({ action: 'mcp_token.rotate', keyId: created.id, fingerprint: created.fingerprint, ok: true });
    return created;
  }

  keyList() {
    const rows = this.db.all(
      'SELECT id, label, fingerprint, created_at AS createdAt, last_used_at AS lastUsedAt, revoked_at AS revokedAt FROM mcp_tokens ORDER BY created_at DESC, id DESC'
    );
    return {
      active: rows.find((row) => !row.revokedAt) || null,
      revoked: rows.filter((row) => row.revokedAt)
    };
  }

  audit(event: Record<string, unknown>) {
    return appendAudit(this.config.paths.audit, event);
  }

  readAudit(limit?: number) {
    return readAuditLines(this.config.paths.audit, limit);
  }

  status() {
    return {
      home: this.home,
      host: this.config.host,
      port: this.config.port,
      exportDir: resolveExportDir(this.config),
      settings: this.config.settings,
      keys: this.keyList(),
      registeredBrowsers: this.config.registeredBrowsers,
      database: this._db ? this._db.describe() : describeDatabase(this.config),
      hub: this.hub ? this.hub.status() : null,
      serverVersion: this.serverVersion
    };
  }

  updateServerSettings(patch: { platformsEnabled?: string[]; allowDestructive?: boolean }) {
    this.config = updateSettings(this.home, patch);
    this.audit({ action: 'settings.update', settings: this.config.settings });
    return this.config.settings;
  }

  browserEnroll(input: any, meta: { hostIp?: string } = {}) {
    const claimedId = String(input?.browserId || '').trim();
    const key = String(input?.key || '').trim();
    const previousKey = String(input?.previousKey || '').trim();
    if (!isBrowserToken(key)) {
      throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'browser token must start with ceb_ or legacy cek_');
    }

    // Identity is the ceb_ key. Server owns browserId (1 extension profile ↔ 1 browser).
    const all = this.db.all(
      'SELECT browser_id, salt, hash, fingerprint FROM browsers ORDER BY browser_id'
    );
    let browserId = '';
    let existing: any = null;
    for (const row of all) {
      if (!verifyKey(key, row)) continue;
      browserId = String(row.browser_id);
      existing = row;
      break;
    }

    if (!browserId && claimedId && previousKey && isBrowserToken(previousKey)) {
      const claimed = this.db.get(
        'SELECT browser_id, salt, hash, fingerprint FROM browsers WHERE browser_id = ?',
        [claimedId]
      );
      // Explicit rotate: prove possession of the prior key for this browserId.
      if (claimed && verifyKey(previousKey, claimed)) {
        browserId = claimedId;
        existing = claimed;
      }
    }

    if (!browserId) {
      if (claimedId) {
        const claimed = this.db.get(
          'SELECT browser_id, salt, hash, fingerprint FROM browsers WHERE browser_id = ?',
          [claimedId]
        );
        // Adopt free claimed id only when unused; never steal another browser's id.
        if (!claimed) browserId = claimedId;
      }
      if (!browserId) {
        do {
          browserId = mintBrowserId();
        } while (
          this.db.get('SELECT browser_id FROM browsers WHERE browser_id = ?', [browserId])
        );
      }
    }

    const browserLabel =
      String(input?.browserLabel || input?.label || browserId).trim() || browserId;
    const permissions = {
      allowCreate: input?.allowCreate === false ? false : true,
      allowDestructive: Boolean(input?.allowDestructive),
      allowProjects: input?.allowProjects === false ? false : true
    };
    if (!existing) {
      existing = this.db.get(
        'SELECT browser_id, salt, hash, fingerprint FROM browsers WHERE browser_id = ?',
        [browserId]
      );
    }
    const sameToken = Boolean(existing && verifyKey(key, existing));
    const hashed = sameToken
      ? {
          salt: String(existing!.salt),
          hash: String(existing!.hash),
          fingerprint: String(existing!.fingerprint)
        }
      : hashKey(key);
    const now = new Date().toISOString();
    let superseded: string | null = null;
    this.db.transaction((db) => {
      if (existing && !sameToken) {
        superseded = String(existing.fingerprint || '');
        db.run(
          `INSERT INTO browser_revoked_tokens (
             id, browser_id, salt, hash, fingerprint, revoked_at, reason
           ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            'brv_' + browserId + '_' + (existing.fingerprint || 'unknown') + '_' + Date.now().toString(36),
            browserId,
            existing.salt,
            existing.hash,
            existing.fingerprint,
            now,
            'superseded'
          ]
        );
      }
      db.run(
        `INSERT INTO browsers (
           browser_id, label, salt, hash, fingerprint, host_ip, permissions_json, tabs_json, status, connected_at, updated_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON CONFLICT(browser_id) DO UPDATE SET
           label = excluded.label,
           salt = excluded.salt,
           hash = excluded.hash,
           fingerprint = excluded.fingerprint,
           host_ip = excluded.host_ip,
           permissions_json = excluded.permissions_json,
           updated_at = excluded.updated_at,
           status = CASE
             WHEN browsers.status = 'online' THEN browsers.status
             ELSE excluded.status
           END`,
        [
          browserId,
          browserLabel,
          hashed.salt,
          hashed.hash,
          hashed.fingerprint,
          meta.hostIp || '',
          JSON.stringify(permissions),
          JSON.stringify([]),
          'registered',
          null,
          now
        ]
      );
    });
    if (superseded && this.hub) {
      this.hub.disconnectBrowser(browserId, 'browser token superseded');
    }
    this.audit({
      action: 'browser.enroll',
      browserId,
      claimedBrowserId: claimedId || null,
      fingerprint: hashed.fingerprint,
      supersededFingerprint: superseded,
      ok: true
    });
    return {
      browserId,
      browserLabel,
      fingerprint: hashed.fingerprint,
      permissions,
      superseded: Boolean(superseded)
    };
  }

  syncRegisteredBrowsers() {
    for (const browser of this.config.registeredBrowsers || []) {
      this.browserEnroll(browser);
    }
  }

  updateBrowserPresence(session: any, meta: { hostIp?: string } = {}): void {
    const browserId = String(session?.browserId || '').trim();
    if (!browserId) return;
    const permissions = {
      allowCreate: session.allowCreate === false ? false : true,
      allowDestructive: Boolean(session.allowDestructive),
      allowProjects: session.allowProjects === false ? false : true
    };
    const tabs = Array.isArray(session.tabs) ? session.tabs : [];
    const now = new Date().toISOString();
    this.db.run(
      `UPDATE browsers
          SET label = ?,
              host_ip = COALESCE(NULLIF(?, ''), host_ip),
              permissions_json = ?,
              tabs_json = ?,
              status = ?,
              connected_at = COALESCE(connected_at, ?),
              updated_at = ?
        WHERE browser_id = ?`,
      [
        session.browserLabel || browserId,
        meta.hostIp || '',
        JSON.stringify(permissions),
        JSON.stringify(tabs),
        session.status || 'online',
        session.connectedAt || now,
        now,
        browserId
      ]
    );
    try {
      replaceTabSnapshots(this.db, browserId, tabs);
    } catch {
      /* index is best-effort */
    }
  }

  markBrowserOffline(browserId: string | null | undefined): void {
    if (!browserId) return;
    this.db.run('UPDATE browsers SET status = ?, tabs_json = ?, updated_at = ? WHERE browser_id = ?', [
      'offline',
      '[]',
      new Date().toISOString(),
      browserId
    ]);
    try {
      clearTabSnapshots(this.db, browserId);
    } catch {
      /* ignore */
    }
    this.logger.alert({
      component: 'ws',
      code: 'WS_DISCONNECT',
      message: 'Browser WebSocket disconnected',
      browser_id: browserId
    });
  }

  browsersList() {
    const live = new Map((this.hub ? this.hub.listBrowsers() : []).map((browser) => [browser.browserId, browser]));
    const rows = this.db.all(
      'SELECT browser_id, label, fingerprint, host_ip, permissions_json, tabs_json, status, connected_at, updated_at FROM browsers ORDER BY browser_id'
    );
    return rows.map((row) => {
      const browserId = row.browser_id;
      const connected = live.get(browserId);
      const permissions = parseJson(row.permissions_json, {
        allowCreate: true,
        allowDestructive: false,
        allowProjects: true
      });
      const storedTabs = parseJson(row.tabs_json, []);
      return {
        browserId,
        browserLabel: connected?.browserLabel || row.label || browserId,
        fingerprint: row.fingerprint || null,
        hostIp: row.host_ip || '',
        platformsEnabled: connected?.platformsEnabled || [],
        allowCreate: connected?.allowCreate ?? permissions.allowCreate,
        allowDestructive: connected?.allowDestructive ?? permissions.allowDestructive,
        allowProjects: connected?.allowProjects ?? permissions.allowProjects,
        tabs: connected ? connected.tabs || storedTabs : [],
        connectedAt: connected?.connectedAt || row.connected_at || null,
        updatedAt: row.updated_at || null,
        // Never advertise DB leftover "online" without a live WS session (blocks bind after restart).
        status: connected ? 'online' : row.status === 'online' ? 'registered' : row.status || 'registered',
        bound: Boolean(connected?.bound)
      };
    });
  }

  browsersBind(browserId: string) {
    const hub = this.#requireHub();
    const status = hub.bind(browserId);
    this.audit({ action: 'browsers.bind', browserId, ok: true });
    return status;
  }

  browsersUnbind() {
    const hub = this.#requireHub();
    const previous = hub.boundBrowserId;
    hub.unbind();
    this.audit({ action: 'browsers.unbind', browserId: previous || null, ok: true });
    return this.browsersStatus();
  }

  browsersRecheck(browserId: string) {
    const id = String(browserId || '').trim();
    if (!id) {
      throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'browserId is required');
    }
    const browsers = this.browsersList();
    const browser = browsers.find((b) => b.browserId === id);
    if (!browser) {
      throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'browser not found: ' + id);
    }
    this.audit({ action: 'browsers.recheck', browserId: id, ok: true, status: browser.status });
    return { browser, browsers };
  }

  browsersStatus() {
    const hub = this.#requireHub();
    return {
      ...hub.status(),
      browsers: this.browsersList()
    };
  }

  cacheSummary() {
    const totals = this.db.get(
      `SELECT COUNT(*) AS totalCaches,
              COALESCE(SUM(total_turns), 0) AS totalTurns,
              COALESCE(SUM(total_chars), 0) AS totalChars
         FROM cached_chats`
    ) || { totalCaches: 0, totalTurns: 0, totalChars: 0 };
    const blocks = this.db.get('SELECT COUNT(*) AS totalBlocks FROM cached_chat_blocks') || {
      totalBlocks: 0
    };
    const byPlatform = this.db.all(
      `SELECT platform,
              COUNT(*) AS caches,
              COALESCE(SUM(total_turns), 0) AS turns,
              COALESCE(SUM(total_chars), 0) AS chars
         FROM cached_chats
        GROUP BY platform
        ORDER BY caches DESC, platform ASC`
    );
    const dbInfo = (this._db ? this._db.describe() : describeDatabase(this.config)) as Record<
      string,
      unknown
    >;
    const dbFile =
      typeof dbInfo.file === 'string'
        ? dbInfo.file
        : typeof dbInfo.path === 'string'
          ? dbInfo.path
          : null;
    let dbSizeBytes = 0;
    let walSizeBytes = 0;
    if (dbFile && dbFile !== ':memory:') {
      try {
        if (fs.existsSync(dbFile)) dbSizeBytes = fs.statSync(dbFile).size;
        const wal = `${dbFile}-wal`;
        if (fs.existsSync(wal)) walSizeBytes = fs.statSync(wal).size;
      } catch {
        /* ignore */
      }
    }
    return {
      totalCaches: Number(totals.totalCaches) || 0,
      totalBlocks: Number(blocks.totalBlocks) || 0,
      totalTurns: Number(totals.totalTurns) || 0,
      totalChars: Number(totals.totalChars) || 0,
      byPlatform: (byPlatform || []).map((row: any) => ({
        platform: String(row.platform || ''),
        caches: Number(row.caches) || 0,
        turns: Number(row.turns) || 0,
        chars: Number(row.chars) || 0
      })),
      db: {
        path: dbFile,
        dbSizeBytes,
        walSizeBytes
      }
    };
  }

  platformsList() {
    const browser = this.hub ? this.hub.getBound() : null;
    return {
      server: this.config.settings,
      platforms: mergePlatformsList(this.config.settings, browser),
      browser: browser
        ? {
            browserId: browser.browserId,
            platformsEnabled: browser.platformsEnabled,
            allowCreate: browser.allowCreate,
            allowDestructive: browser.allowDestructive,
            allowProjects: browser.allowProjects,
            tabs: browser.tabs
          }
        : null
    };
  }

  async platformsStatus(opts: { platform?: string; ensureTab?: boolean } = {}) {
    const {
      pickPlatformTargets,
      normalizeHostGate,
      findLastPlatformAlert
    } = await import('./platform-status.js');
    const hub = this.#requireHub();
    const browser = hub.getBound();
    if (!browser) {
      throw new ProtocolError(ERROR_CODES.NOT_BOUND, 'no browser bound');
    }
    if (!hub.isOnline(browser.browserId)) {
      const checkedAt = new Date().toISOString();
      const targets = pickPlatformTargets(opts.platform, browser.platformsEnabled);
      return {
        browserId: browser.browserId,
        online: false,
        checkedAt,
        platforms: targets.map((platform) => ({
          platform,
          tabOpen: false,
          state: 'offline' as const,
          code: null,
          kind: null,
          retryable: null,
          banner: null,
          generating: null,
          composerReady: null,
          checkedAt,
          lastAlert: findLastPlatformAlert(this.logger.recentAlerts(16), platform),
          error: null
        }))
      };
    }

    const targets = pickPlatformTargets(opts.platform, browser.platformsEnabled);
    const ensureTab = opts.ensureTab === true;
    const checkedAt = new Date().toISOString();
    const alerts = this.logger.recentAlerts(16);
    const platforms = [];

    for (const platform of targets) {
      try {
        assertPlatformEnabled(platform, this.config.settings, browser);
      } catch (err: any) {
        const pe = toProtocolError(err);
        if (pe.code === ERROR_CODES.PLATFORM_DISABLED) {
          platforms.push({
            platform,
            tabOpen: false,
            state: 'disabled' as const,
            code: ERROR_CODES.PLATFORM_DISABLED,
            kind: null,
            retryable: false,
            banner: pe.message || null,
            generating: null,
            composerReady: null,
            checkedAt,
            lastAlert: findLastPlatformAlert(alerts, platform),
            error: { code: ERROR_CODES.PLATFORM_DISABLED, message: pe.message || String(err) }
          });
          continue;
        }
        throw err;
      }
      const lastAlert = findLastPlatformAlert(alerts, platform);
      let tabOpen = Array.isArray(browser.tabs) && browser.tabs.some((t) => t.platform === platform);
      if (!tabOpen && ensureTab) {
        try {
          await this.tabsEnsure(platform, {});
          const fresh = hub.getBound();
          tabOpen = Array.isArray(fresh?.tabs) && fresh.tabs.some((t) => t.platform === platform);
        } catch (err: any) {
          const pe = toProtocolError(err);
          platforms.push({
            platform,
            tabOpen: false,
            state: 'error' as const,
            code: pe.code || ERROR_CODES.HOST_ERROR,
            kind: null,
            retryable: Boolean(pe.details && (pe.details as any).retryable),
            banner: null,
            generating: null,
            composerReady: null,
            checkedAt,
            lastAlert,
            error: { code: pe.code || ERROR_CODES.HOST_ERROR, message: pe.message || String(err) }
          });
          continue;
        }
      }

      if (!tabOpen) {
        platforms.push({
          platform,
          tabOpen: false,
          state: 'no_tab' as const,
          code: lastAlert?.code || null,
          kind: null,
          retryable: lastAlert?.code ? true : null,
          banner: lastAlert?.message || null,
          generating: null,
          composerReady: null,
          checkedAt,
          lastAlert,
          error: null
        });
        continue;
      }

      try {
        const host = await this.callOp('platform.host_state', platform, {});
        const gate = normalizeHostGate(host);
        platforms.push({
          platform,
          tabOpen: true,
          state: gate.state,
          code: gate.code,
          kind: gate.kind,
          retryable: gate.retryable,
          banner: gate.banner,
          bannerSource: gate.bannerSource,
          generating: gate.generating,
          composerReady: gate.composerReady,
          usage: gate.usage,
          captchaWidget: gate.captchaWidget,
          httpEvidence: gate.httpEvidence,
          checkedAt,
          lastAlert,
          error: null
        });
      } catch (err: any) {
        const pe = toProtocolError(err);
        const peDetails = (pe.details || null) as Record<string, unknown> | null;
        const kind = typeof peDetails?.kind === 'string' ? String(peDetails.kind) : null;
        const gateState =
          pe.code === ERROR_CODES.UNAUTHORIZED
            ? 'auth_wall'
            : pe.code === ERROR_CODES.RATE_LIMIT
              ? 'rate_limit'
              : pe.code === ERROR_CODES.PLATFORM_BUSY
                ? 'busy'
                : 'error';
        platforms.push({
          platform,
          tabOpen: true,
          state: gateState,
          code: pe.code || ERROR_CODES.HOST_ERROR,
          kind,
          retryable: typeof peDetails?.retryable === 'boolean' ? Boolean(peDetails.retryable) : null,
          banner: typeof peDetails?.banner === 'string' ? String(peDetails.banner) : pe.message || null,
          generating: null,
          composerReady: null,
          checkedAt,
          lastAlert,
          error: { code: pe.code || ERROR_CODES.HOST_ERROR, message: pe.message || String(err) }
        });
      }
    }

    return {
      browserId: browser.browserId,
      online: true,
      checkedAt,
      platforms
    };
  }

  async callOp(op: string, platform: string, args: OpArgs = {}, mcpOpts: CallOpOptions = {}): Promise<any> {
    const hub = this.#requireHub();
    const browser = hub.getBound();
    if (!browser) {
      throw new ProtocolError(ERROR_CODES.NOT_BOUND, 'no browser bound');
    }

    let rpcArgs = args;
    let exportRoot = resolveExportDir(this.config);
    if (op === 'chats.export' && args && typeof args === 'object') {
      const raw = args as Record<string, unknown>;
      if (raw.outDir !== undefined && String(raw.outDir).trim() !== '') {
        exportRoot = resolveExportOutDir(String(raw.outDir), os.homedir(), [this.home, exportRoot]);
      }
      const { outDir: _drop, ...rest } = raw;
      rpcArgs = rest;
    }

    if (KNOWN_PROTOCOL_OPS.has(op)) {
      const reqCheck = validateRpcRequest({ id: 'precheck', op, platform, args: rpcArgs });
      if (!reqCheck.valid) {
        throw new ProtocolError(
          ERROR_CODES.BAD_REQUEST,
          reqCheck.errors.map((e) => e.path + ' ' + e.message).join('; ')
        );
      }
    }

    assertPlatformEnabled(platform, this.config.settings, browser);

    try {
      assertAdvancedMcpTos(op, this.config.settings);
      assertCreateAllowed(op, browser);
      assertProjectsAllowed(op, browser, { confirm: mcpOpts.confirm });
      assertDestructiveAllowed(op, this.config.settings, browser, { confirm: mcpOpts.confirm });
    } catch (err: any) {
      this.audit({
        action: op,
        platform,
        args: summarizeArgs(op, args),
        ok: false,
        code: err.code,
        confirm: Boolean(mcpOpts.confirm)
      });
      throw err;
    }

    try {
      const data = await hub.rpc({ op, platform, args: rpcArgs });
      if (op === 'chats.export') {
        const written = writeExportFiles(
          exportRoot,
          { platform, chatId: data?.payload?.chatId || rpcArgs.chatId },
          data.files || []
        );
        const result = {
          paths: written.files.map((f) => f.path),
          dir: written.dir,
          files: written.files,
          payload: data.payload
        };
        this.#persistLibrary(platform, browser.browserId, data?.payload || data, rpcArgs.chatId);
        this.audit({
          action: op,
          platform,
          chatId: args.chatId,
          ok: true,
          paths: result.paths
        });
        return result;
      }

      if (op === 'chats.get') {
        this.#persistLibrary(platform, browser.browserId, data, rpcArgs.chatId);
      }

      this.audit({
        action: op,
        platform,
        args: summarizeArgs(op, args),
        ok: true
      });
      return data;
    } catch (err) {
      const pe = toProtocolError(err);
      this.audit({
        action: op,
        platform,
        args: summarizeArgs(op, args),
        ok: false,
        code: pe.code,
        message: pe.message
      });
      const browser = this.hub ? this.hub.getBound() : null;
      this.#auditPlatformLimit({
        source: `rpc:${op}`,
        platform,
        code: pe.code,
        message: pe.message,
        detail: pe.details || null,
        browserId: browser?.browserId || null
      });
      throw pe;
    }
  }

  async chatsList(platform: string, args?: OpArgs) {
    const input = args && typeof args === 'object' ? { ...args } : {};
    const includeProjectChats = input.includeProjectChats !== false;
    delete input.includeProjectChats;
    const base = await this.callOp('chats.list', platform, input);
    if (!includeProjectChats) return base;
    return mergeProjectChats(this, platform, base);
  }

  containersList(platform: string, args?: OpArgs) {
    return this.callOp('containers.list', platform, args || {});
  }

  containersChats(platform: string, args?: OpArgs) {
    return this.callOp('containers.chats', platform, args || {});
  }

  containersCreate(platform: string, args?: OpArgs) {
    return this.callOp('containers.create', platform, args || {});
  }

  containersUpdate(platform: string, args?: OpArgs) {
    return this.callOp('containers.update', platform, args || {});
  }

  containersDelete(platform: string, args?: OpArgs, mcpOpts?: CallOpOptions) {
    return this.callOp('containers.delete', platform, args || {}, mcpOpts || {});
  }

  containersMoveChat(platform: string, args?: OpArgs) {
    return this.callOp('containers.move_chat', platform, args || {});
  }

  async chatsGet(platform: string, args?: OpArgs) {
    const input = args && typeof args === 'object' ? { ...args } : {};
    const includeFiles = input.includeFiles === true;
    delete input.includeFiles;
    const data = await this.callOp('chats.get', platform, input);
    if (!includeFiles || !data) return data;
    const exportFiles = Array.isArray(data.exportFiles) ? data.exportFiles : [];
    if (!exportFiles.length) return data;
    const written = writeExportFiles(
      resolveExportDir(this.config),
      { platform, chatId: data.chatId || input.chatId },
      exportFiles
    );
    const byRel = new Map(written.files.map((f) => [f.name, f.path]));
    if (Array.isArray(data.messages)) {
      for (const msg of data.messages) {
        if (!msg || !Array.isArray(msg.attachments)) continue;
        for (const att of msg.attachments) {
          if (!att || !att.relPath) continue;
          const p = byRel.get(String(att.relPath));
          if (p) att.path = p;
        }
      }
    }
    return Object.assign({}, data, {
      filesDir: written.dir,
      files: written.files,
      // Drop bulky wire payloads from the MCP response once on disk.
      exportFiles: undefined
    });
  }

  async #prepareLiveMutate(
    platform: string,
    args: OpArgs = {},
    opts: { loadFiles?: boolean; chatIdKey?: string } = {}
  ): Promise<{ wire: OpArgs; host: HostEnvelope }> {
    const { wire: stripped, onCaptcha, ensureTab } = stripCaptchaArgs({ ...(args || {}) });
    let wire: OpArgs = opts.loadFiles ? this.#withLoadedFiles(stripped) : stripped;
    const chatIdKey = opts.chatIdKey || 'chatId';
    const chatId = typeof wire[chatIdKey] === 'string' ? String(wire[chatIdKey]) : undefined;
    if (ensureTab) {
      await this.tabsEnsure(platform, chatId ? { chatId } : {});
    }
    const host = await enforceCaptchaPolicy({
      platform,
      onCaptcha,
      fetchHost: async () => {
        try {
          return await this.callOp('platform.host_state', platform, chatId ? { chatId } : {});
        } catch {
          return null;
        }
      }
    });
    return { wire, host };
  }

  async chatsExport(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {});
    const data = await this.callOp('chats.export', platform, wire);
    return withHost(data, host);
  }

  async chatsCreate(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {}, { loadFiles: true });
    const data = await this.callOp('chats.create', platform, wire);
    return withHost(data, host);
  }

  async chatsSend(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {}, { loadFiles: true });
    const data = await this.callOp('chats.send', platform, wire);
    return withHost(data, host);
  }

  async chatsRename(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {});
    const data = await this.callOp('chats.rename', platform, wire);
    return withHost(data, host);
  }

  async chatsAskSelection(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {});
    const data = await this.callOp('chats.ask_selection', platform, wire);
    return withHost(data, host);
  }

  async chatsSideAsk(platform: string, args?: OpArgs) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {});
    const data = await this.callOp('chats.side_ask', platform, wire);
    return withHost(data, host);
  }

  platformCapabilities(platform: string, args?: OpArgs) {
    return this.callOp('platform.capabilities', platform, args || {});
  }

  tabsEnsure(platform: string, args?: OpArgs) {
    return this.callOp('tabs.ensure', platform, args || {});
  }

  async resolveChatId(platform: string, chatId: string): Promise<string> {
    const id = String(chatId || '').trim();
    if (!id) throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'chatId required');
    try {
      await this.chatsGet(platform, { chatId: id });
      return id;
    } catch (err: any) {
      const code = err?.code;
      if (code !== ERROR_CODES.NOT_FOUND && code !== ERROR_CODES.HOST_ERROR && code !== ERROR_CODES.TIMEOUT) {
        throw err;
      }
    }
    const page = await this.chatsList(platform, { query: id, limit: 30 });
    const needle = id.normalize('NFC').toLowerCase();
    const allowTitleMatch = needle.length >= 4;
    for (const item of page?.items || []) {
      if (item?.chatId != null && String(item.chatId) === id) return String(item.chatId);
      if (!allowTitleMatch || !item?.title) continue;
      const title = String(item.title).normalize('NFC').toLowerCase();
      if (title === needle) return String(item.chatId);
    }
    throw new ProtocolError(ERROR_CODES.NOT_FOUND, 'chat not found: ' + id);
  }

  acceptAdvancedMcpTos(at?: string | null): LoadedConfig {
    const when =
      typeof at === 'string' && at.trim() ? at.trim() : new Date().toISOString();
    this.config = updateSettings(this.home, { advancedMcpTosAcceptedAt: when });
    return this.config;
  }

  legalStatus() {
    const at = this.config.settings.advancedMcpTosAcceptedAt;
    return {
      advancedMcpTosAccepted: typeof at === 'string' && Boolean(at.trim()),
      advancedMcpTosAcceptedAt: typeof at === 'string' && at.trim() ? at.trim() : null
    };
  }

  #withLoadedFiles(args: OpArgs): OpArgs {
    if (!Array.isArray(args.files) || !args.files.length) return args;
    const first = args.files[0];
    if (!first || typeof first !== 'object' || !('path' in first)) return args;
    return { ...args, files: loadFiles(args.files as FileRef[], { home: this.home }) };
  }

  async chatsDelete(platform: string, args?: OpArgs, mcpOpts?: CallOpOptions) {
    const { wire, host } = await this.#prepareLiveMutate(platform, args || {});
    const data = await this.callOp('chats.delete', platform, wire, mcpOpts || {});
    return withHost(data, host);
  }

  chatOutline(platform: string, args?: OpArgs) {
    return this.chatCache.chatOutline(platform, args || {});
  }

  chatRead(platform: string, args?: OpArgs) {
    return this.chatCache.chatRead(platform, args || {});
  }

  async chatAsk(args: OpArgs = {}) {
    const platform = String(args.platform || '').trim();
    const prompt = String(args.prompt || '').trim();
    if (!platform) throw new ProtocolError(ERROR_CODES.INVALID_ARGS, 'platform required');
    if (!prompt) throw new ProtocolError(ERROR_CODES.INVALID_ARGS, 'prompt required');
    const wait = args.wait !== false;
    const { onCaptcha, ensureTab } = stripCaptchaArgs(args);
    if (ensureTab) {
      const chatId = typeof args.chatId === 'string' ? args.chatId : undefined;
      await this.tabsEnsure(platform, chatId ? { chatId } : {});
    }
    const spec: OpArgs = { kind: 'ask', platform, prompt, onCaptcha };
    if (ensureTab) spec.ensureTab = true;
    const passthrough = ['chatId', 'browserId', 'timeout_s', 'title', 'model', 'mode', 'toggles', 'tools', 'files'] as const;
    for (const k of passthrough) {
      if (args[k] !== undefined) spec[k] = args[k];
    }
    const enqueued = this.jobs.enqueue(spec as Parameters<JobManager['enqueue']>[0]);
    if (!wait) {
      return { ...enqueued, status: enqueued.status || 'queued' };
    }
    const timeoutMs = (clampAskTimeout(spec.timeout_s) + 60) * 1000;
    const done = await this.jobs.waitFor(enqueued.job_id, timeoutMs);
    if (!done || !isTerminal(done.status)) {
      throw new ProtocolError(ERROR_CODES.TIMEOUT, 'chat_ask wait timed out', { job_id: enqueued.job_id });
    }
    if (done.status === 'error') {
      const code = done.error?.code || ERROR_CODES.HOST_ERROR;
      const details = done.error && typeof done.error === 'object' ? { ...done.error } : undefined;
      throw new ProtocolError(code, done.error?.message || 'ask failed', details);
    }
    if (done.status === 'cancelled') {
      throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'ask cancelled', { job_id: done.id });
    }
    return { job_id: done.id, status: done.status, ...(done.result || {}) };
  }

  chatCacheSync(args?: OpArgs) {
    return this.chatCache.sync(args || {});
  }

  chatCacheRead(args?: OpArgs) {
    return this.chatCache.read(args || {});
  }

  chatCacheAppend(args?: OpArgs) {
    return this.chatCache.append(args || {});
  }

  chatCacheUpdateBlock(args?: OpArgs) {
    return this.chatCache.updateBlock(args || {});
  }

  chatCacheDelete(args?: OpArgs) {
    return this.chatCache.remove(args || {});
  }

  chatsSearch(args?: OpArgs) {
    return this.chatCache.searchLibrary(args || {});
  }

  tabsSearch(args?: OpArgs) {
    return searchTabSnapshots(this.db, args || {});
  }

  #persistLibrary(platform: string, browserId: string, raw: unknown, chatIdHint?: unknown): void {
    try {
      const payload =
        raw && typeof raw === 'object' && (raw as any).payload && typeof (raw as any).payload === 'object'
          ? (raw as any).payload
          : raw;
      this.chatCache.persistAlways(payload as any, {
        platform,
        browserId,
        chatId: typeof chatIdHint === 'string' ? chatIdHint : undefined
      });
    } catch {
      /* library index is best-effort */
    }
  }

  mcpErrorContext(platform?: string | null) {
    const browser = this.hub ? this.hub.getBound() : null;
    const browserId = browser?.browserId || null;
    let activeTabsOnPlatform: any[] = [];
    if (browser?.tabs && platform) {
      activeTabsOnPlatform = browser.tabs.filter((tab) => tab.platform === platform);
    }
    const permissions = browser
      ? {
          allowCreate: browser.allowCreate !== false,
          allowDestructive: Boolean(browser.allowDestructive),
          allowProjects: browser.allowProjects !== false
        }
      : null;
    return {
      browserId,
      platform: platform || null,
      activeTabsOnPlatform,
      permissions,
      recentAlerts: this.logger.recentAlerts(8)
    };
  }

  #isPlatformLimit(code?: string | null, detail?: unknown): boolean {
    if (
      code === ERROR_CODES.RATE_LIMIT ||
      code === ERROR_CODES.PLATFORM_BUSY ||
      code === ERROR_CODES.CAPTCHA
    ) {
      return true;
    }
    if (code !== ERROR_CODES.UNAUTHORIZED) return false;
    const kind = detail && typeof detail === 'object' ? (detail as Record<string, unknown>).kind : null;
    return kind === 'auth_wall';
  }

  #auditPlatformLimit(opts: {
    source: string;
    platform?: string | null;
    code?: string | null;
    message?: string;
    detail?: unknown;
    browserId?: string | null;
  }) {
    if (!this.#isPlatformLimit(opts.code, opts.detail)) return;
    const detail = opts.detail && typeof opts.detail === 'object' ? (opts.detail as Record<string, unknown>) : null;
    this.audit({
      action: 'platform.limit',
      source: opts.source,
      platform: opts.platform || null,
      browserId: opts.browserId || null,
      code: opts.code || null,
      kind: detail?.kind || null,
      banner: detail?.banner || null,
      message: opts.message || '',
      ok: false
    });
  }

  logMcpToolResult(
    tool: string,
    {
      platform,
      duration_ms,
      ok,
      code,
      message,
      detail
    }: {
      platform?: string | null;
      duration_ms?: number;
      ok?: boolean;
      code?: string | null;
      message?: string;
      detail?: unknown;
    }
  ): void {
    const browser = this.hub ? this.hub.getBound() : null;
    this.logger.metric({
      component: 'mcp',
      tool,
      platform: platform || null,
      browser_id: browser?.browserId || null,
      duration_ms,
      ok,
      code: code || null,
      message: message || '',
      detail
    });
    if (ok === false) {
      this.#auditPlatformLimit({
        source: `mcp:${tool}`,
        platform,
        code,
        message,
        detail,
        browserId: browser?.browserId || null
      });
    }
  }

  #insertMcpTokenFromPlain(token: string, { label }: { label?: string }) {
    if (!isMcpToken(token)) {
      throw new ProtocolError(ERROR_CODES.BAD_REQUEST, 'CHAT_EXPORT_MCP_TOKEN must start with cem_');
    }
    const hashed = hashKey(token);
    const now = new Date().toISOString();
    const id = 'mcp_' + hashed.fingerprint;
    this.db.run(
      'INSERT INTO mcp_tokens (id, label, salt, hash, fingerprint, created_at, last_used_at, revoked_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [id, label || 'env', hashed.salt, hashed.hash, hashed.fingerprint, now, null, null]
    );
    return { id, fingerprint: hashed.fingerprint, createdAt: now };
  }

  #insertMcpToken({ rotate, label }: { rotate: boolean; label?: string }) {
    const token = generateMcpToken();
    const hashed = hashKey(token);
    const now = new Date().toISOString();
    const id = 'mcp_' + hashed.fingerprint;
    this.db.transaction((db) => {
      if (rotate) {
        db.run('UPDATE mcp_tokens SET revoked_at = ? WHERE revoked_at IS NULL', [now]);
      }
      db.run(
        'INSERT INTO mcp_tokens (id, label, salt, hash, fingerprint, created_at, last_used_at, revoked_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [id, label || 'default', hashed.salt, hashed.hash, hashed.fingerprint, now, null, null]
      );
    });
    const artifacts = writeMcpTokenArtifacts(this.home, token, {
      searchDirs: [process.cwd()]
    });
    return {
      key: token,
      id,
      fingerprint: hashed.fingerprint,
      createdAt: now,
      artifacts
    };
  }

  #requireHub(): BrowserHub {
    if (!this.hub) {
      throw new ProtocolError(ERROR_CODES.HOST_ERROR, 'browser hub not attached');
    }
    return this.hub;
  }
}

function summarizeArgs(op: string, args: any): Record<string, unknown> {
  if (!args || typeof args !== 'object') return {};
  if (op === 'chats.create') {
    const row: Record<string, unknown> = {
      title: args.title,
      textLen: String(args.text || '').length
    };
    if (Array.isArray(args.files)) {
      row.files = args.files.map((f: any) => ({ name: f.name, size: f.size }));
    }
    return row;
  }
  if (op === 'chats.export') return { chatId: args.chatId, formats: args.formats, schema: args.schema };
  if (op === 'chats.list') {
    return {
      query: args.query,
      limit: args.limit,
      includeProjectChats: args.includeProjectChats,
      containerId: args.containerId
    };
  }
  if (op === 'containers.list') return { query: args.query, limit: args.limit };
  if (op === 'containers.chats') return { containerId: args.containerId, limit: args.limit };
  if (op === 'containers.create') return { name: args.name };
  if (op === 'containers.update') {
    return { containerId: args.containerId, name: args.name, instructions: args.instructions };
  }
  if (op === 'containers.delete') return { containerId: args.containerId, name: args.name };
  if (op === 'containers.move_chat') {
    return { chatId: args.chatId, containerId: args.containerId };
  }
  return { chatId: args.chatId };
}

async function mergeProjectChats(core: ServerCore, platform: string, base: any) {
  const items = [...(base?.items || [])];
  const seen = new Set<string>(items.map((c: any) => c?.chatId).filter(Boolean));
  let containers: any;
  try {
    containers = await core.callOp('containers.list', platform, { limit: 100 });
  } catch {
    return base;
  }
  for (const container of containers?.items || []) {
    if (!container?.containerId) continue;
    let cursor: string | null = null;
    do {
      const pageArgs: OpArgs = { containerId: container.containerId, limit: 100 };
      if (cursor) pageArgs.cursor = cursor;
      let page: any;
      try {
        page = await core.callOp('containers.chats', platform, pageArgs);
      } catch {
        break;
      }
      for (const chat of page?.items || []) {
        if (!chat?.chatId || seen.has(chat.chatId)) continue;
        seen.add(chat.chatId);
        items.push({
          ...chat,
          containerType: chat.containerType || container.containerType || 'project',
          containerId: chat.containerId || container.containerId,
          containerTitle: chat.containerTitle || container.title
        });
      }
      const next = page?.nextCursor || null;
      cursor = next && next !== cursor ? next : null;
    } while (cursor);
  }
  return { items, nextCursor: base?.nextCursor ?? null };
}

function parseJson(value: unknown, fallback: any): any {
  if (!value) return fallback;
  try {
    return JSON.parse(String(value));
  } catch {
    return fallback;
  }
}

export { loadConfig, saveConfig };
