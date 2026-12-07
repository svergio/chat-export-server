import { ERROR_CODES, ProtocolError } from '@chat-export/protocol';
import { lastAssistantReply, isPlaceholderReply } from '../chat-views.js';
import { enforceCaptchaPolicy, parseOnCaptcha, hostEnvelope } from '../captcha-policy.js';
import { isRetryable, type LaneContext } from './lanes.js';
import type { JobRecord } from './job-store.js';
import type { ServerCore } from '../server-core.js';

// resolveChatId, chatsSend and the platform.host_state op are provided by the extension-side job runner contract,
// which is not yet part of the committed ServerCore.
export type RunnerCore = ServerCore & {
  resolveChatId(platform: string, chatId: string): Promise<string>;
  chatsSend(platform: string, args: Record<string, any>): Promise<any>;
  chatCache: ServerCore['chatCache'];
};

interface RunOptions {
  pollMs?: number;
}

interface BatchItem {
  chatId: string;
  title?: string;
}

export const TEST_PREFIX = '[ce-test]';
const DEFAULT_POLL_MS = 800;
const BATCH_MAX = 500;
const LIST_PAGE = 100;
const CHAT_OPTION_KEYS = ['model', 'mode', 'toggles', 'tools', 'files'];

export function runJob(core: RunnerCore, job: JobRecord, ctx: LaneContext, opts: RunOptions = {}): Promise<any> {
  switch (job.kind) {
    case 'ask':
      return runAsk(core, job, ctx, opts);
    case 'export':
      return runExport(core, job, ctx);
    case 'export_batch':
      return runExportBatch(core, job, ctx);
    case 'library_ingest':
      return runLibraryIngest(core, job, ctx);
    case 'delete':
      return runDelete(core, job, ctx);
    case 'delete_batch':
      return runDeleteBatch(core, job, ctx);
    default:
      throw new ProtocolError(ERROR_CODES.INVALID_ARGS, 'unknown job kind: ' + job.kind);
  }
}

function pickChatOptions(input: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {};
  for (const k of CHAT_OPTION_KEYS) if (input[k] !== undefined) out[k] = input[k];
  return out;
}

async function hostState(core: RunnerCore, platform: string, chatId: string | undefined, cache: { unsupported?: boolean }) {
  if (cache.unsupported) return null;
  try {
    return await core.callOp('platform.host_state', platform, chatId ? { chatId } : {});
  } catch (err) {
    if (isRetryable(err)) throw err;
    // Older extensions do not implement host_state: fall back to chats.get polling only.
    cache.unsupported = true;
    return null;
  }
}

function hostKind(state: any, code: string): string | undefined {
  if (typeof state?.kind === 'string') return state.kind;
  if (code === ERROR_CODES.CAPTCHA) return 'captcha';
  return undefined;
}

/** Compose gates. Paywall blocks ask/send; read/export/delete allow marketing paywall. */
function assertNotBusy(state: any, platform: string, opts?: { allowPaywall?: boolean }): void {
  if (!state?.busy) return;
  const code =
    state.code === ERROR_CODES.RATE_LIMIT ||
    state.code === ERROR_CODES.UNAUTHORIZED ||
    state.code === ERROR_CODES.CAPTCHA
      ? state.code
      : ERROR_CODES.PLATFORM_BUSY;
  const kind = hostKind(state, code);
  if (opts?.allowPaywall && kind === 'paywall') return;
  const retryable =
    typeof state.retryable === 'boolean'
      ? state.retryable
      : code === ERROR_CODES.PLATFORM_BUSY || (code === ERROR_CODES.RATE_LIMIT && kind !== 'paywall');
  throw new ProtocolError(code, state.banner || platform + ' is busy', {
    retryable,
    banner: state.banner || null,
    host: hostEnvelope(state),
    ...(kind ? { kind } : {})
  });
}

async function gateHost(
  core: RunnerCore,
  platform: string,
  chatId: string | undefined,
  input: Record<string, any>,
  cache: { unsupported?: boolean },
  ctx: LaneContext,
  opts?: { allowPaywall?: boolean }
) {
  const onCaptcha = parseOnCaptcha(input.onCaptcha);
  const timeoutMs =
    typeof input.timeout_s === 'number' && Number.isFinite(input.timeout_s)
      ? Math.max(1000, Math.trunc(input.timeout_s) * 1000)
      : 120_000;
  await enforceCaptchaPolicy({
    platform,
    onCaptcha,
    fetchHost: () => hostState(core, platform, chatId, cache),
    sleep: (ms) => ctx.sleep(ms),
    timeoutMs
  });
  assertNotBusy(await hostState(core, platform, chatId, cache), platform, opts);
}

async function gateBeforeMutate(
  core: RunnerCore,
  platform: string,
  chatId: string | undefined,
  input: Record<string, any>,
  cache: { unsupported?: boolean },
  ctx: LaneContext
) {
  await gateHost(core, platform, chatId, input, cache, ctx);
}

async function gateBeforeExport(
  core: RunnerCore,
  platform: string,
  chatId: string | undefined,
  input: Record<string, any>,
  cache: { unsupported?: boolean },
  ctx: LaneContext
) {
  await gateHost(core, platform, chatId, input, cache, ctx, { allowPaywall: true });
}

/** Sidebar delete does not need composer; marketing paywall must not block it. */
async function gateBeforeDelete(
  core: RunnerCore,
  platform: string,
  chatId: string | undefined,
  input: Record<string, any>,
  cache: { unsupported?: boolean },
  ctx: LaneContext
) {
  await gateHost(core, platform, chatId, input, cache, ctx, { allowPaywall: true });
}

async function ensureTabIfRequested(core: RunnerCore, platform: string, input: Record<string, any>, chatId?: string) {
  if (input.ensureTab !== true) return;
  await core.tabsEnsure(platform, chatId ? { chatId } : {});
}

function captchaArg(input: Record<string, any>): Record<string, any> {
  return input.onCaptcha !== undefined ? { onCaptcha: input.onCaptcha } : {};
}

async function runAsk(core: RunnerCore, job: JobRecord, ctx: LaneContext, opts: RunOptions) {
  const { input, platform } = job;
  const pollMs = opts.pollMs ?? DEFAULT_POLL_MS;
  const cache: { unsupported?: boolean } = {};
  let state: Record<string, any> = job.state || {};
  if (!state.startedAt) {
    state = { ...state, startedAt: Date.now() };
    ctx.saveState({ startedAt: state.startedAt });
  }

  if (!state.sent) {
    await ensureTabIfRequested(core, platform, input, input.chatId);
    await gateBeforeMutate(core, platform, input.chatId, input, cache, ctx);
    ctx.checkCancel();
    ctx.progress({ current: 'sending' });
    let chatId: string;
    let minAfter = -1;
    let baselineLen = 0;
    if (!input.chatId) {
      const created = await core.chatsCreate(platform, {
        text: input.prompt,
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...pickChatOptions(input),
        ...captchaArg(input)
      });
      chatId = created.chatId;
    } else {
      chatId = await core.resolveChatId(platform, input.chatId);
      for (let attempt = 0; attempt < 5; attempt++) {
        ctx.checkCancel();
        try {
          const payload = await core.chatsGet(platform, { chatId });
          const msgs = Array.isArray(payload?.messages) ? payload.messages : [];
          baselineLen = msgs.length;
          const lar = lastAssistantReply(payload);
          minAfter = lar.reply ? lar.after : -1;
          if (baselineLen > 0 || lar.reply) break;
        } catch {
          minAfter = -1;
        }
        await ctx.sleep(Math.min(pollMs, 400));
      }
      ctx.checkCancel();
      await core.chatsSend(platform, {
        chatId,
        text: input.prompt,
        ...pickChatOptions(input),
        ...captchaArg(input)
      });
    }
    state = { ...state, sent: true, chatId, minAfter, baselineLen };
    ctx.saveState({ sent: true, chatId, minAfter, baselineLen });
  }

  ctx.setStatus('waiting_host');
  ctx.progress({ current: 'waiting_reply' });
  const { chatId, minAfter = -1, baselineLen = 0 } = state;
  const deadline = state.startedAt + input.timeout_s * 1000;
  let lastAfter = minAfter;
  do {
    ctx.checkCancel();
    const host = await hostState(core, platform, chatId, cache);
    assertNotBusy(host, platform);
    if (!host?.generating) {
      try {
        const { reply, after, total } = lastAssistantReply(await core.chatsGet(platform, { chatId }));
        lastAfter = after;
        const grew = baselineLen <= 0 || total > baselineLen;
        if (reply?.text && after > minAfter && grew && !isPlaceholderReply(reply.text)) {
          return { chatId, platform, status: 'done', reply, after, total };
        }
      } catch (err: any) {
        if (isRetryable(err) || err?.code === ERROR_CODES.NOT_BOUND) throw err;
      }
    }
    await ctx.sleep(pollMs);
  } while (Date.now() < deadline);
  throw new ProtocolError(ERROR_CODES.TIMEOUT, 'no reply within ' + input.timeout_s + 's', {
    chatId,
    platform,
    after: lastAfter,
    hint: 'call chat_read with start=after+1'
  });
}

function exportArgs(input: Record<string, any>, chatId: string) {
  const args: Record<string, any> = { chatId, formats: input.formats };
  if (input.outDir !== undefined) args.outDir = input.outDir;
  if (input.branch !== undefined) args.branch = input.branch;
  if (input.schema !== undefined) args.schema = input.schema;
  if (input.onCaptcha !== undefined) args.onCaptcha = input.onCaptcha;
  if (input.ensureTab !== undefined) args.ensureTab = input.ensureTab;
  return args;
}

async function runExport(core: RunnerCore, job: JobRecord, ctx: LaneContext) {
  await ensureTabIfRequested(core, job.platform, job.input, job.input.chatId);
  await gateBeforeExport(core, job.platform, job.input.chatId, job.input, {}, ctx);
  return core.chatsExport(job.platform, exportArgs(job.input, job.input.chatId));
}

async function collectItems(core: RunnerCore, platform: string, input: Record<string, any>): Promise<BatchItem[]> {
  if (Array.isArray(input.chatIds) && input.chatIds.length) {
    return [...new Set<string>(input.chatIds)].slice(0, BATCH_MAX).map((chatId) => ({ chatId }));
  }
  const max = Math.min(BATCH_MAX, Math.max(1, Number(input.max) || LIST_PAGE));
  const items: BatchItem[] = [];
  const seen = new Set<string>();
  let cursor: string | null = null;
  do {
    const args: Record<string, any> = { limit: LIST_PAGE, query: input.query };
    if (input.includeProjectChats === false) args.includeProjectChats = false;
    if (cursor) args.cursor = cursor;
    const page = await core.chatsList(platform, args);
    for (const it of page?.items || []) {
      if (!it?.chatId || seen.has(it.chatId)) continue;
      seen.add(it.chatId);
      items.push({ chatId: it.chatId, title: it.title || '' });
      if (items.length >= max) break;
    }
    const next = page?.nextCursor || null;
    cursor = next && next !== cursor ? next : null;
  } while (cursor && items.length < max);
  return items;
}

function itemError(err: any) {
  return { code: err?.code || ERROR_CODES.HOST_ERROR, message: err?.message || String(err) };
}

/** Errors that should fail/retry the whole job instead of being recorded per item. */
function isJobLevelError(err: any): boolean {
  return (
    isRetryable(err) ||
    [
      ERROR_CODES.NOT_BOUND,
      ERROR_CODES.CONFIRM_REQUIRED,
      ERROR_CODES.DESTRUCTIVE_DISABLED,
      ERROR_CODES.PLATFORM_DISABLED
    ].includes(err?.code)
  );
}

async function runBatch(
  core: RunnerCore,
  job: JobRecord,
  ctx: LaneContext,
  eachItem: (item: BatchItem) => Promise<Record<string, unknown>>
) {
  let items: BatchItem[] | undefined = job.state?.items;
  if (!items) {
    ctx.progress({ current: 'listing' });
    items = await collectItems(core, job.platform, job.input);
    ctx.saveState({ items, results: [] });
  }
  const results: Array<Record<string, any>> = [...(job.state?.results || [])];
  ctx.progress({ total: items.length, done: results.length });
  for (let i = results.length; i < items.length; i++) {
    ctx.checkCancel();
    const item = items[i];
    ctx.progress({ current: item.chatId });
    let row: Record<string, any>;
    try {
      row = { chatId: item.chatId, ok: true, ...(await eachItem(item)) };
    } catch (err: any) {
      if (isJobLevelError(err) && !err?.details?.itemOnly) throw err;
      row = { chatId: item.chatId, ok: false, error: itemError(err) };
    }
    results.push(row);
    ctx.saveState({ results });
    ctx.progress({ done: results.length });
  }
  ctx.progress({ current: null });
  const ok = results.filter((r) => r.ok).length;
  return { total: items.length, ok, failed: results.length - ok, items: results };
}

function runExportBatch(core: RunnerCore, job: JobRecord, ctx: LaneContext) {
  return runBatch(core, job, ctx, async (item) => {
    await ensureTabIfRequested(core, job.platform, job.input, item.chatId);
    await gateBeforeExport(core, job.platform, item.chatId, job.input, {}, ctx);
    const r = await core.chatsExport(job.platform, exportArgs(job.input, item.chatId));
    return { dir: r.dir, paths: r.paths, title: r.title, turns: r.turns };
  });
}

function runLibraryIngest(core: RunnerCore, job: JobRecord, ctx: LaneContext) {
  const writeFiles = job.input.writeFiles === true;
  return runBatch(core, job, ctx, async (item) => {
    await ensureTabIfRequested(core, job.platform, job.input, item.chatId);
    await gateBeforeExport(core, job.platform, item.chatId, job.input, {}, ctx);
    if (writeFiles) {
      const r = await core.chatsExport(job.platform, exportArgs(job.input, item.chatId));
      const payload = r?.payload || {};
      const cache = core.chatCache?.persistAlways?.(payload, {
        platform: job.platform,
        chatId: item.chatId
      });
      return {
        dir: r.dir,
        paths: r.paths,
        title: payload.title || item.title || '',
        turns: Array.isArray(payload.messages) ? payload.messages.length : r.turns,
        cacheId: cache?.cacheId || null,
        totalTurns: cache?.totalTurns ?? null
      };
    }
    const getArgs: Record<string, any> = { chatId: item.chatId };
    if (job.input.branch !== undefined) getArgs.branch = job.input.branch;
    const raw = await core.chatsGet(job.platform, getArgs);
    const payload =
      raw && typeof raw === 'object' && raw.payload && typeof raw.payload === 'object' ? raw.payload : raw;
    const cache =
      core.chatCache?.persistAlways?.(payload, { platform: job.platform, chatId: item.chatId }) ||
      null;
    return {
      title: String(payload?.title || item.title || ''),
      turns: Array.isArray(payload?.messages) ? payload.messages.length : 0,
      cacheId: cache?.cacheId || null,
      totalTurns: cache?.totalTurns ?? null
    };
  });
}

async function assertTestChat(core: RunnerCore, platform: string, chatId: string, knownTitle?: string) {
  let title = knownTitle;
  let payload: any;
  if (title === undefined) {
    payload = await core.chatsGet(platform, { chatId });
    title = payload?.title || '';
  }
  if (String(title).trim().startsWith(TEST_PREFIX)) return title;

  // Providers that auto-summarize titles: accept [ce-test] on the first user message.
  if (!payload) {
    try {
      payload = await core.chatsGet(platform, { chatId });
    } catch {
      payload = null;
    }
  }
  const msgs = Array.isArray(payload?.messages) ? payload.messages : [];
  const firstUser = msgs.find((m: any) => m && m.role === 'user') || msgs[0];
  const firstUserText = String(firstUser?.text || '').trim();
  if (firstUserText.startsWith(TEST_PREFIX)) return String(title || firstUserText.slice(0, 80));

  core.audit({
    action: 'chats.delete',
    platform,
    args: { chatId },
    ok: false,
    code: ERROR_CODES.DESTRUCTIVE_DISABLED,
    reason: 'test_only'
  });
  throw new ProtocolError(
    ERROR_CODES.DESTRUCTIVE_DISABLED,
    'testOnly: chat title does not start with ' + TEST_PREFIX,
    { chatId, title, itemOnly: true, hint: 'pass testOnly:false to delete non-test chats' }
  );
}

async function deleteOne(
  core: RunnerCore,
  job: JobRecord,
  ctx: LaneContext,
  chatId: string,
  knownTitle?: string
) {
  const { platform, input } = job;
  await ensureTabIfRequested(core, platform, input, chatId);
  await gateBeforeDelete(core, platform, chatId, input, {}, ctx);
  if (input.testOnly !== false) await assertTestChat(core, platform, chatId, knownTitle);
  const args: Record<string, any> = { chatId, ...captchaArg(input) };
  return core.chatsDelete(platform, args, { confirm: input.confirm === true });
}

async function runDelete(core: RunnerCore, job: JobRecord, ctx: LaneContext) {
  ctx.checkCancel();
  return deleteOne(core, job, ctx, job.input.chatId);
}

function runDeleteBatch(core: RunnerCore, job: JobRecord, ctx: LaneContext) {
  return runBatch(core, job, ctx, async (item) => {
    const r = await deleteOne(core, job, ctx, item.chatId, item.title);
    return { deleted: Boolean(r?.deleted) };
  });
}
