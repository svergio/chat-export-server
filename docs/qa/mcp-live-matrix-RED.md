# MCP live matrix RED — parity 2.2.0 / server 1.3.0

Updated: 2026-12-07T11:52Z

Full `mcp-run-list` **452** on extension **2.2.0** + server **1.3.0** (`b-5f5ad90a`).

| Status | Count |
|--------|------:|
| PASS | **259** |
| FAIL | **129** |
| SKIP | **64** |

## Per platform

| Platform | PASS | FAIL | SKIP |
|----------|-----:|-----:|-----:|
| janitorai | 8 | 22 | 7 |
| qwen | 8 | 22 | 7 |
| copilot | 9 | 21 | 7 |
| deepseek | 9 | 21 | 7 |
| zai | 13 | 21 | 3 |
| grok-x | 19 | 12 | 6 |
| kimi | 26 | 5 | 6 |
| minimax | 28 | 3 | 6 |
| chatgpt | 35 | 1 | 1 |
| perplexity | 33 | 1 | 6 |
| * | 4 | 0 | 1 |
| claude | 36 | 0 | 1 |
| grok | 31 | 0 | 6 |

## FAIL rows

| Id | Tool | Platform | Detail |
|----|------|----------|--------|
| 040 | `chats_delete` | `chatgpt` | (NOT_FOUND:conversation not found: 6b16885d-f85c-83ed-9fc3-a88eaefac475) |
| 087 | `chats_send` | `grok-x` | (TIMEOUT:Grok X reply timeout) |
| 088 | `chats_rename` | `grok-x` | (HOST_ERROR:Grok X rename unavailable for: 6496027f-c128-466f-ae14-b4830d9fbc1a) |
| 089 | `chat_ask` | `grok-x` | (TIMEOUT:chat_ask wait timed out) |
| 097 | `chat_cache_update_block` | `grok-x` | (NOT_FOUND:cache block not found at turnIndex 0) |
| 100 | `jobs_enqueue` | `grok-x` | (TIMEOUT:job timeout) |
| 103 | `jobs_enqueue` | `grok-x` | (TIMEOUT:job timeout) |
| 104 | `jobs_enqueue` | `grok-x` | (TIMEOUT:job timeout) |
| 112 | `chats_create` | `grok-x` | (TIMEOUT:Grok X new chat timeout) |
| 113 | `jobs_enqueue` | `grok-x` | (missing slots: chatId2) |
| 114 | `chats_delete` | `grok-x` | (HOST_ERROR:history row actions button not found) |
| 115 | `chats_create` | `grok-x` | (TIMEOUT:Grok X new chat timeout) |
| 116 | `jobs_enqueue` | `grok-x` | (missing slots: chatId3) |
| 123 | `chats_create` | `copilot` | (HOST_ERROR:rename 400 error: failed to parse JSON from request body. |
| 124 | `chats_send` | `copilot` | (missing slots: chatId) |
| 125 | `chats_rename` | `copilot` | (missing slots: chatId) |
| 126 | `chat_ask` | `copilot` | (missing slots: chatId) |
| 127 | `chats_get` | `copilot` | (missing slots: chatId) |
| 128 | `chat_outline` | `copilot` | (missing slots: chatId) |
| 129 | `chat_read` | `copilot` | (missing slots: chatId) |
| 130 | `chats_export` | `copilot` | (missing slots: chatId) |
| 131 | `chat_cache_sync` | `copilot` | (missing slots: chatId) |
| 132 | `chat_cache_read` | `copilot` | (missing slots: cacheId) |
| 133 | `chat_cache_append` | `copilot` | (missing slots: cacheId) |
| 134 | `chat_cache_update_block` | `copilot` | (missing slots: cacheId) |
| 135 | `chats_search` | `copilot` | (missing slots: chatId) |
| 137 | `jobs_enqueue` | `copilot` | (missing slots: chatId) |
| 140 | `jobs_enqueue` | `copilot` | (missing slots: chatId) |
| 141 | `jobs_enqueue` | `copilot` | (missing slots: chatId) |
| 149 | `chats_create` | `copilot` | (HOST_ERROR:rename 400 error: failed to parse JSON from request body. |
| 150 | `jobs_enqueue` | `copilot` | (missing slots: chatId2) |
| 151 | `chats_delete` | `copilot` | (missing slots: chatId) |
| 152 | `chats_create` | `copilot` | (HOST_ERROR:rename 400 error: failed to parse JSON from request body. |
| 153 | `jobs_enqueue` | `copilot` | (missing slots: chatId3) |
| 196 | `chats_list` | `qwen` | (UNAUTHORIZED:401 Unauthorized) |
| 197 | `chats_create` | `qwen` | (HOST_ERROR:Qwen chatId timeout) |
| 198 | `chats_send` | `qwen` | (missing slots: chatId) |
| 199 | `chats_rename` | `qwen` | (missing slots: chatId) |
| 200 | `chat_ask` | `qwen` | (missing slots: chatId) |
| 201 | `chats_get` | `qwen` | (missing slots: chatId) |
| 202 | `chat_outline` | `qwen` | (missing slots: chatId) |
| 203 | `chat_read` | `qwen` | (missing slots: chatId) |
| 204 | `chats_export` | `qwen` | (missing slots: chatId) |
| 205 | `chat_cache_sync` | `qwen` | (missing slots: chatId) |
| 206 | `chat_cache_read` | `qwen` | (missing slots: cacheId) |
| 207 | `chat_cache_append` | `qwen` | (missing slots: cacheId) |
| 208 | `chat_cache_update_block` | `qwen` | (missing slots: cacheId) |
| 209 | `chats_search` | `qwen` | (missing slots: chatId) |
| 211 | `jobs_enqueue` | `qwen` | (missing slots: chatId) |
| 214 | `jobs_enqueue` | `qwen` | (missing slots: chatId) |
| 215 | `jobs_enqueue` | `qwen` | (missing slots: chatId) |
| 223 | `chats_create` | `qwen` | (HOST_ERROR:Qwen chatId timeout) |
| 224 | `jobs_enqueue` | `qwen` | (missing slots: chatId2) |
| 225 | `chats_delete` | `qwen` | (missing slots: chatId) |
| 226 | `chats_create` | `qwen` | (HOST_ERROR:Qwen chatId timeout) |
| 227 | `jobs_enqueue` | `qwen` | (missing slots: chatId3) |
| 234 | `chats_create` | `deepseek` | (HOST_ERROR:composer not found) |
| 235 | `chats_send` | `deepseek` | (missing slots: chatId) |
| 236 | `chats_rename` | `deepseek` | (missing slots: chatId) |
| 237 | `chat_ask` | `deepseek` | (missing slots: chatId) |
| 238 | `chats_get` | `deepseek` | (missing slots: chatId) |
| 239 | `chat_outline` | `deepseek` | (missing slots: chatId) |
| 240 | `chat_read` | `deepseek` | (missing slots: chatId) |
| 241 | `chats_export` | `deepseek` | (missing slots: chatId) |
| 242 | `chat_cache_sync` | `deepseek` | (missing slots: chatId) |
| 243 | `chat_cache_read` | `deepseek` | (missing slots: cacheId) |
| 244 | `chat_cache_append` | `deepseek` | (missing slots: cacheId) |
| 245 | `chat_cache_update_block` | `deepseek` | (missing slots: cacheId) |
| 246 | `chats_search` | `deepseek` | (missing slots: chatId) |
| 248 | `jobs_enqueue` | `deepseek` | (missing slots: chatId) |
| 251 | `jobs_enqueue` | `deepseek` | (missing slots: chatId) |
| 252 | `jobs_enqueue` | `deepseek` | (missing slots: chatId) |
| 260 | `chats_create` | `deepseek` | (HOST_ERROR:composer not found) |
| 261 | `jobs_enqueue` | `deepseek` | (missing slots: chatId2) |
| 262 | `chats_delete` | `deepseek` | (missing slots: chatId) |
| 263 | `chats_create` | `deepseek` | (HOST_ERROR:DeepSeek reply timeout) |
| 264 | `jobs_enqueue` | `deepseek` | (missing slots: chatId3) |
| 273 | `chats_rename` | `perplexity` | (HOST_ERROR:rename 405 {"detail":"Method Not Allowed"}) |
| 307 | `chats_list` | `kimi` | (UNAUTHORIZED:list 401) |
| 310 | `chats_rename` | `kimi` | (HOST_ERROR:Kimi rename unavailable for: paeba1ea-8a8f-434f-95cb-d7b4daab3831) |
| 335 | `jobs_enqueue` | `kimi` | (HOST_ERROR:conversation still present after delete: pd255244-ee6e-4907-8449-c3fd1b06c8fb) |
| 336 | `chats_delete` | `kimi` | (HOST_ERROR:conversation still present after delete: paeba1ea-8a8f-434f-95cb-d7b4daab3831) |
| 338 | `jobs_enqueue` | `kimi` | (ok:0 failed:1 HOST_ERROR) |
| 345 | `chats_create` | `zai` | (HOST_ERROR:Z.ai chatId timeout) |
| 346 | `chats_send` | `zai` | (missing slots: chatId) |
| 347 | `chats_rename` | `zai` | (missing slots: chatId) |
| 348 | `chat_ask` | `zai` | (missing slots: chatId) |
| 349 | `chats_get` | `zai` | (missing slots: chatId) |
| 350 | `chat_outline` | `zai` | (missing slots: chatId) |
| 351 | `chat_read` | `zai` | (missing slots: chatId) |
| 352 | `chats_export` | `zai` | (missing slots: chatId) |
| 353 | `chat_cache_sync` | `zai` | (missing slots: chatId) |
| 354 | `chat_cache_read` | `zai` | (missing slots: cacheId) |
| 355 | `chat_cache_append` | `zai` | (missing slots: cacheId) |
| 356 | `chat_cache_update_block` | `zai` | (missing slots: cacheId) |
| 357 | `chats_search` | `zai` | (missing slots: chatId) |
| 359 | `jobs_enqueue` | `zai` | (missing slots: chatId) |
| 362 | `jobs_enqueue` | `zai` | (missing slots: chatId) |
| 363 | `jobs_enqueue` | `zai` | (missing slots: chatId) |
| 371 | `chats_create` | `zai` | (HOST_ERROR:Z.ai chatId timeout) |
| 372 | `jobs_enqueue` | `zai` | (missing slots: chatId2) |
| 373 | `chats_delete` | `zai` | (missing slots: chatId) |
| 374 | `chats_create` | `zai` | (HOST_ERROR:Z.ai chatId timeout) |
| 375 | `jobs_enqueue` | `zai` | (missing slots: chatId3) |
| 383 | `chats_send` | `minimax` | (HOST_ERROR:MiniMax idle timeout) |
| 384 | `chats_rename` | `minimax` | (HOST_ERROR:MiniMax rename unavailable for: 471404404224132) |
| 385 | `chat_ask` | `minimax` | (TIMEOUT:chat_ask wait timed out) |
| 418 | `chats_list` | `janitorai` | (UNAUTHORIZED:list 401) |
| 419 | `chats_create` | `janitorai` | (HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 420 | `chats_send` | `janitorai` | (missing slots: chatId) |
| 421 | `chats_rename` | `janitorai` | (missing slots: chatId) |
| 422 | `chat_ask` | `janitorai` | (missing slots: chatId) |
| 423 | `chats_get` | `janitorai` | (missing slots: chatId) |
| 424 | `chat_outline` | `janitorai` | (missing slots: chatId) |
| 425 | `chat_read` | `janitorai` | (missing slots: chatId) |
| 426 | `chats_export` | `janitorai` | (missing slots: chatId) |
| 427 | `chat_cache_sync` | `janitorai` | (missing slots: chatId) |
| 428 | `chat_cache_read` | `janitorai` | (missing slots: cacheId) |
| 429 | `chat_cache_append` | `janitorai` | (missing slots: cacheId) |
| 430 | `chat_cache_update_block` | `janitorai` | (missing slots: cacheId) |
| 431 | `chats_search` | `janitorai` | (missing slots: chatId) |
| 433 | `jobs_enqueue` | `janitorai` | (missing slots: chatId) |
| 436 | `jobs_enqueue` | `janitorai` | (missing slots: chatId) |
| 437 | `jobs_enqueue` | `janitorai` | (missing slots: chatId) |
| 445 | `chats_create` | `janitorai` | (HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 446 | `jobs_enqueue` | `janitorai` | (missing slots: chatId2) |
| 447 | `chats_delete` | `janitorai` | (missing slots: chatId) |
| 448 | `chats_create` | `janitorai` | (HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 449 | `jobs_enqueue` | `janitorai` | (missing slots: chatId3) |

Log: `docs/qa/mcp-run-list-452-20261207.log` (or `/tmp/mcp-run-list-452.log` on runner).

Non-blocker buckets: host UNAUTHORIZED/timeout cascades (qwen/janitorai/copilot rename 400), grok-x send flakiness, softFail projects SKIP.
