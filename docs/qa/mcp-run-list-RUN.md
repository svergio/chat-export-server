# MCP run-list RUN

- Started: pending

| Id | Tool | Platform | Result |
| --- | --- | --- | --- |
| 001 | browsers_list | * | PASS |
| 002 | browsers_bind | * | PASS |
| 003 | browsers_status | * | PASS |
| 004 | __trap_T5_schema_testOnly | * | PASS(schema ok) |
| 005 | __trap_T1_empty_platforms | * | SKIP(no online empty-platforms browser) |
| 006 | __trap_T2_testOnly_default | perplexity | PASS(ok:0 DESTRUCTIVE_DISABLED) |
| 007 | __skip_janitorai | janitorai | SKIP(wire-filtered) |
| 008 | platforms_list | chatgpt | PASS |
| 009 | tabs_ensure | chatgpt | PASS |
| 010 | platforms_status | chatgpt | PASS |
| 011 | platforms_capabilities | chatgpt | PASS |
| 012 | chats_list | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 013 | chats_create | chatgpt | PASS |
| 014 | chats_send | chatgpt | PASS |
| 015 | chat_ask | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 016 | chats_get | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 017 | chat_outline | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 018 | chat_read | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 019 | chats_export | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 020 | chat_cache_sync | chatgpt | FAIL(NOT_BOUND:browser disconnected) |
| 021 | chat_cache_read | chatgpt | FAIL(missing slots: cacheId) |
| 022 | chat_cache_append | chatgpt | FAIL(missing slots: cacheId) |
| 023 | chat_cache_update_block | chatgpt | FAIL(missing slots: cacheId) |
| 024 | chats_search | chatgpt | PASS |
| 025 | tabs_search | chatgpt | PASS |
| 026 | jobs_enqueue | chatgpt | FAIL(TIMEOUT:job timeout) |
| 027 | jobs_status | chatgpt | PASS |
| 028 | jobs_list | chatgpt | PASS |
| 029 | jobs_enqueue | chatgpt | FAIL(TIMEOUT:job timeout) |
| 030 | jobs_enqueue | chatgpt | FAIL(TIMEOUT:job timeout) |
| 031 | projects_list | chatgpt | PASS |
| 032 | projects_create | chatgpt | SKIP(unsupported:-32001) |
| 033 | projects_chats | chatgpt | SKIP(missing slots: containerId) |
| 034 | projects_move_chat | chatgpt | SKIP(missing slots: containerId) |
| 035 | projects_delete | chatgpt | SKIP(missing slots: containerId) |
| 036 | chats_create | chatgpt | FAIL(HOST_ERROR:ChatGPT submit failed) |
| 037 | jobs_enqueue | chatgpt | FAIL(missing slots: chatId2) |
| 038 | chats_delete | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 039 | chats_create | chatgpt | FAIL(-32001:MCP error -32001: Request timed out) |
| 040 | jobs_enqueue | chatgpt | FAIL(missing slots: chatId3) |
| 041 | chat_cache_delete | chatgpt | SKIP(missing slots: cacheId) |
| 042 | platforms_list | grok | PASS |
| 043 | tabs_ensure | grok | PASS |
| 044 | platforms_status | grok | PASS |
| 045 | platforms_capabilities | grok | PASS |
| 046 | chats_list | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 047 | chats_create | grok | PASS |
| 048 | chats_send | grok | PASS |
| 049 | chat_ask | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 050 | chats_get | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 051 | chat_outline | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 052 | chat_read | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 053 | chats_export | grok | FAIL(NOT_FOUND:conversation not found: c8553c19-d4ee-4c56-8778-fbe8fe230fcb) |
| 054 | chat_cache_sync | grok | FAIL(NOT_FOUND:conversation not found: c8553c19-d4ee-4c56-8778-fbe8fe230fcb) |
| 055 | chat_cache_read | grok | FAIL(missing slots: cacheId) |
| 056 | chat_cache_append | grok | FAIL(missing slots: cacheId) |
| 057 | chat_cache_update_block | grok | FAIL(missing slots: cacheId) |
| 058 | chats_search | grok | PASS |
| 059 | tabs_search | grok | PASS |
| 060 | jobs_enqueue | grok | FAIL(TIMEOUT:job timeout) |
| 061 | jobs_status | grok | PASS |
| 062 | jobs_list | grok | PASS |
| 063 | jobs_enqueue | grok | FAIL(TIMEOUT:job timeout) |
| 064 | jobs_enqueue | grok | FAIL(TIMEOUT:job timeout) |
| 065 | projects_list | grok | SKIP(unsupported:-32001) |
| 066 | projects_create | grok | SKIP(unsupported:HOST_ERROR) |
| 067 | projects_chats | grok | SKIP(missing slots: containerId) |
| 068 | projects_move_chat | grok | SKIP(missing slots: containerId) |
| 069 | projects_delete | grok | SKIP(missing slots: containerId) |
| 070 | chats_create | grok | PASS |
| 071 | jobs_enqueue | grok | FAIL(TIMEOUT:job timeout) |
| 072 | chats_delete | grok | FAIL(-32001:MCP error -32001: Request timed out) |
| 073 | chats_create | grok | PASS |
| 074 | jobs_enqueue | grok | FAIL(TIMEOUT:job timeout) |
| 075 | chat_cache_delete | grok | SKIP(missing slots: cacheId) |
| 076 | platforms_list | grok-x | PASS |
| 077 | tabs_ensure | grok-x | PASS |
| 078 | platforms_status | grok-x | PASS |
| 079 | platforms_capabilities | grok-x | PASS |
| 080 | chats_list | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 081 | chats_create | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 082 | chats_send | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 083 | chat_ask | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 084 | chats_get | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 085 | chat_outline | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 086 | chat_read | grok-x | FAIL(NOT_FOUND:conversation not found or empty: c8553c19-d4ee-4c56-8778-fbe8fe230fcb) |
| 087 | chats_export | grok-x | PASS |
| 088 | chat_cache_sync | grok-x | PASS |
| 089 | chat_cache_read | grok-x | PASS |
| 090 | chat_cache_append | grok-x | PASS |
| 091 | chat_cache_update_block | grok-x | FAIL(NOT_FOUND:cache block not found at turnIndex 0) |
| 092 | chats_search | grok-x | PASS |
| 093 | tabs_search | grok-x | PASS |
| 094 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 095 | jobs_status | grok-x | PASS |
| 096 | jobs_list | grok-x | PASS |
| 097 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 098 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 099 | projects_list | grok-x | PASS |
| 100 | projects_create | grok-x | FAIL(BAD_REQUEST:matches no oneOf branch) |
| 101 | projects_chats | grok-x | SKIP(missing slots: containerId) |
| 102 | projects_move_chat | grok-x | SKIP(missing slots: containerId) |
| 103 | projects_delete | grok-x | SKIP(missing slots: containerId) |
| 104 | chats_create | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 105 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 106 | chats_delete | grok-x | FAIL(-32001:MCP error -32001: Request timed out) |
| 107 | chats_create | grok-x | PASS |
| 108 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 109 | chat_cache_delete | grok-x | PASS |
| 110 | platforms_list | copilot | PASS |
| 111 | tabs_ensure | copilot | PASS |
| 112 | platforms_status | copilot | PASS |
| 113 | platforms_capabilities | copilot | PASS |
| 114 | chats_list | copilot | PASS |
| 115 | chats_create | copilot | PASS |
| 116 | chats_send | copilot | FAIL(UNAUTHORIZED:GitHub Copilot requires login at github.com/copilot) |
| 117 | chat_ask | copilot | FAIL(UNAUTHORIZED:GitHub Copilot requires login at github.com/copilot) |
| 118 | chats_get | copilot | FAIL(-32001:MCP error -32001: Request timed out) |
| 119 | chat_outline | copilot | FAIL(UNAUTHORIZED:GitHub Copilot requires login at github.com/copilot) |
| 120 | chat_read | copilot | FAIL(UNAUTHORIZED:GitHub Copilot requires login at github.com/copilot) |
| 121 | chats_export | copilot | FAIL(-32001:MCP error -32001: Request timed out) |
| 122 | chat_cache_sync | copilot | FAIL(HOST_ERROR:Navigation rejected.) |
| 123 | chat_cache_read | copilot | FAIL(NOT_FOUND:cached chat not found) |
| 124 | chat_cache_append | copilot | FAIL(NOT_FOUND:cached chat not found) |
| 125 | chat_cache_update_block | copilot | FAIL(NOT_FOUND:cached chat not found) |
| 126 | chats_search | copilot | PASS |
| 127 | tabs_search | copilot | PASS |
| 128 | jobs_enqueue | copilot | FAIL(TIMEOUT:job timeout) |
| 129 | jobs_status | copilot | PASS |
| 130 | jobs_list | copilot | PASS |
| 131 | jobs_enqueue | copilot | FAIL(TIMEOUT:job timeout) |
| 132 | jobs_enqueue | copilot | FAIL(TIMEOUT:job timeout) |
| 133 | projects_list | copilot | PASS |
| 134 | projects_create | copilot | FAIL(BAD_REQUEST:matches no oneOf branch) |
| 135 | projects_chats | copilot | SKIP(missing slots: containerId) |
| 136 | projects_move_chat | copilot | SKIP(missing slots: containerId) |
| 137 | projects_delete | copilot | SKIP(missing slots: containerId) |
| 138 | chats_create | copilot | FAIL(-32001:MCP error -32001: Request timed out) |
| 139 | jobs_enqueue | copilot | FAIL(TIMEOUT:job timeout) |
| 140 | chats_delete | copilot | PASS |
| 141 | chats_create | copilot | FAIL(-32001:MCP error -32001: Request timed out) |
| 142 | jobs_enqueue | copilot | FAIL(TIMEOUT:job timeout) |
| 143 | chat_cache_delete | copilot | PASS |
| 144 | platforms_list | claude | PASS |
| 145 | tabs_ensure | claude | PASS |
| 146 | platforms_status | claude | PASS |
| 147 | platforms_capabilities | claude | PASS |
| 148 | chats_list | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 149 | chats_create | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 150 | chats_send | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 151 | chat_ask | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 152 | chats_get | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 153 | chat_outline | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 154 | chat_read | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 155 | chats_export | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 156 | chat_cache_sync | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 157 | chat_cache_read | claude | PASS |
| 158 | chat_cache_append | claude | PASS |
| 159 | chat_cache_update_block | claude | FAIL(NOT_FOUND:cache block not found at turnIndex 0) |
| 160 | chats_search | claude | PASS |
| 161 | tabs_search | claude | PASS |
| 162 | jobs_enqueue | claude | FAIL(TIMEOUT:job timeout) |
| 163 | jobs_status | claude | PASS |
| 164 | jobs_list | claude | PASS |
| 165 | jobs_enqueue | claude | FAIL(TIMEOUT:job timeout) |
| 166 | jobs_enqueue | claude | FAIL(TIMEOUT:job timeout) |
| 167 | projects_list | claude | PASS |
| 168 | projects_create | claude | SKIP(unsupported:-32001) |
| 169 | projects_chats | claude | SKIP(missing slots: containerId) |
| 170 | projects_move_chat | claude | SKIP(missing slots: containerId) |
| 171 | projects_delete | claude | SKIP(missing slots: containerId) |
| 172 | chats_create | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 173 | jobs_enqueue | claude | FAIL(TIMEOUT:job timeout) |
| 174 | chats_delete | claude | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 175 | chats_create | claude | FAIL(-32001:MCP error -32001: Request timed out) |
| 176 | jobs_enqueue | claude | FAIL(TIMEOUT:job timeout) |
| 177 | chat_cache_delete | claude | PASS |
| 178 | platforms_list | qwen | PASS |
| 179 | tabs_ensure | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 180 | platforms_status | qwen | PASS |
| 181 | platforms_capabilities | qwen | PASS |
| 182 | chats_list | qwen | PASS |
| 183 | chats_create | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 184 | chats_send | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 185 | chat_ask | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 186 | chats_get | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 187 | chat_outline | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 188 | chat_read | qwen | FAIL(NOT_FOUND:Этот диалог был удален. Перенаправление на главную страницу через 3 секунды.) |
| 189 | chats_export | qwen | FAIL(NOT_FOUND:Этот диалог был удален. Перенаправление на главную страницу через 3 секунды.) |
| 190 | chat_cache_sync | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 191 | chat_cache_read | qwen | FAIL(NOT_FOUND:cached chat not found) |
| 192 | chat_cache_append | qwen | FAIL(NOT_FOUND:cached chat not found) |
| 193 | chat_cache_update_block | qwen | FAIL(NOT_FOUND:cached chat not found) |
| 194 | chats_search | qwen | PASS |
| 195 | tabs_search | qwen | PASS |
| 196 | jobs_enqueue | qwen | FAIL(TIMEOUT:job timeout) |
| 197 | jobs_status | qwen | PASS |
| 198 | jobs_list | qwen | PASS |
| 199 | jobs_enqueue | qwen | FAIL(TIMEOUT:job timeout) |
| 200 | jobs_enqueue | qwen | FAIL(TIMEOUT:job timeout) |
| 201 | projects_list | qwen | PASS |
| 202 | projects_create | qwen | SKIP(unsupported:HOST_ERROR) |
| 203 | projects_chats | qwen | SKIP(missing slots: containerId) |
| 204 | projects_move_chat | qwen | SKIP(missing slots: containerId) |
| 205 | projects_delete | qwen | SKIP(missing slots: containerId) |
| 206 | chats_create | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 207 | jobs_enqueue | qwen | FAIL(TIMEOUT:job timeout) |
| 208 | chats_delete | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 209 | chats_create | qwen | FAIL(-32001:MCP error -32001: Request timed out) |
| 210 | jobs_enqueue | qwen | FAIL(TIMEOUT:job timeout) |
| 211 | chat_cache_delete | qwen | FAIL(NOT_FOUND:cached chat not found) |
| 212 | platforms_list | deepseek | PASS |
| 213 | tabs_ensure | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 214 | platforms_status | deepseek | PASS |
| 215 | platforms_capabilities | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 216 | chats_list | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 217 | chats_create | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 218 | chats_send | deepseek | FAIL(HOST_ERROR:composer not found) |
| 219 | chat_ask | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 220 | chats_get | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 221 | chat_outline | deepseek | FAIL(UNAUTHORIZED:get INVALID_TOKEN) |
| 222 | chat_read | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 223 | chats_export | deepseek | FAIL(HOST_ERROR:get invalid chat session id) |
| 224 | chat_cache_sync | deepseek | FAIL(UNAUTHORIZED:get INVALID_TOKEN) |
| 225 | chat_cache_read | deepseek | FAIL(NOT_FOUND:cached chat not found) |
| 226 | chat_cache_append | deepseek | FAIL(NOT_FOUND:cached chat not found) |
| 227 | chat_cache_update_block | deepseek | FAIL(NOT_FOUND:cached chat not found) |
| 228 | chats_search | deepseek | PASS |
| 229 | tabs_search | deepseek | PASS |
| 230 | jobs_enqueue | deepseek | FAIL(TIMEOUT:job timeout) |
| 231 | jobs_status | deepseek | PASS |
| 232 | jobs_list | deepseek | PASS |
| 233 | jobs_enqueue | deepseek | FAIL(TIMEOUT:job timeout) |
| 234 | jobs_enqueue | deepseek | FAIL(TIMEOUT:job timeout) |
| 235 | projects_list | deepseek | PASS |
| 236 | projects_create | deepseek | SKIP(unsupported:HOST_ERROR) |
| 237 | projects_chats | deepseek | SKIP(missing slots: containerId) |
| 238 | projects_move_chat | deepseek | SKIP(missing slots: containerId) |
| 239 | projects_delete | deepseek | SKIP(missing slots: containerId) |
| 240 | chats_create | deepseek | FAIL(-32001:MCP error -32001: Request timed out) |
| 241 | jobs_enqueue | deepseek | FAIL(TIMEOUT:job timeout) |
| 242 | chats_delete | deepseek | FAIL(UNAUTHORIZED:delete INVALID_TOKEN) |
| 243 | chats_create | deepseek | FAIL(HOST_ERROR:deepseek tab navigated away during chats.create (page reload / bfcache); result unknown) |
| 244 | jobs_enqueue | deepseek | FAIL(TIMEOUT:job timeout) |
| 245 | chat_cache_delete | deepseek | FAIL(NOT_FOUND:cached chat not found) |
| 246 | platforms_list | perplexity | PASS |
| 247 | tabs_ensure | perplexity | PASS |
| 248 | platforms_status | perplexity | PASS |
| 249 | platforms_capabilities | perplexity | PASS |
| 250 | chats_list | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 251 | chats_create | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 252 | chats_send | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 253 | chat_ask | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 254 | chats_get | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 255 | chat_outline | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 256 | chat_read | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 257 | chats_export | perplexity | FAIL(UNAUTHORIZED:thread not available via API) |
| 258 | chat_cache_sync | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 259 | chat_cache_read | perplexity | FAIL(NOT_FOUND:cached chat not found) |
| 260 | chat_cache_append | perplexity | FAIL(NOT_FOUND:cached chat not found) |
| 261 | chat_cache_update_block | perplexity | FAIL(NOT_FOUND:cached chat not found) |
| 262 | chats_search | perplexity | PASS |
| 263 | tabs_search | perplexity | PASS |
| 264 | jobs_enqueue | perplexity | FAIL(TIMEOUT:job timeout) |
| 265 | jobs_status | perplexity | PASS |
| 266 | jobs_list | perplexity | PASS |
| 267 | jobs_enqueue | perplexity | FAIL(TIMEOUT:job timeout) |
| 268 | jobs_enqueue | perplexity | FAIL(TIMEOUT:job timeout) |
| 269 | projects_list | perplexity | PASS |
| 270 | projects_create | perplexity | SKIP(unsupported:HOST_ERROR) |
| 271 | projects_chats | perplexity | SKIP(missing slots: containerId) |
| 272 | projects_move_chat | perplexity | SKIP(missing slots: containerId) |
| 273 | projects_delete | perplexity | SKIP(missing slots: containerId) |
| 274 | chats_create | perplexity | FAIL(RATE_LIMIT:Перейти на Pro) |
| 275 | jobs_enqueue | perplexity | FAIL(TIMEOUT:job timeout) |
| 276 | chats_delete | perplexity | FAIL(-32001:MCP error -32001: Request timed out) |
| 277 | chats_create | perplexity | FAIL(RATE_LIMIT:Перейти на Pro) |
| 278 | jobs_enqueue | perplexity | FAIL(TIMEOUT:job timeout) |
| 279 | chat_cache_delete | perplexity | FAIL(NOT_FOUND:cached chat not found) |
| 280 | platforms_list | kimi | PASS |
| 281 | tabs_ensure | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 282 | platforms_status | kimi | PASS |
| 283 | platforms_capabilities | kimi | PASS |
| 284 | chats_list | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 285 | chats_create | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 286 | chats_send | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 287 | chat_ask | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 288 | chats_get | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 289 | chat_outline | kimi | PASS |
| 290 | chat_read | kimi | PASS |
| 291 | chats_export | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 292 | chat_cache_sync | kimi | PASS |
| 293 | chat_cache_read | kimi | PASS |
| 294 | chat_cache_append | kimi | PASS |
| 295 | chat_cache_update_block | kimi | FAIL(NOT_FOUND:cache block not found at turnIndex 0) |
| 296 | chats_search | kimi | PASS |
| 297 | tabs_search | kimi | PASS |
| 298 | jobs_enqueue | kimi | FAIL(TIMEOUT:job timeout) |
| 299 | jobs_status | kimi | PASS |
| 300 | jobs_list | kimi | PASS |
| 301 | jobs_enqueue | kimi | FAIL(TIMEOUT:job timeout) |
| 302 | jobs_enqueue | kimi | FAIL(TIMEOUT:job timeout) |
| 303 | projects_list | kimi | PASS |
| 304 | projects_create | kimi | SKIP(unsupported:HOST_ERROR) |
| 305 | projects_chats | kimi | SKIP(missing slots: containerId) |
| 306 | projects_move_chat | kimi | SKIP(missing slots: containerId) |
| 307 | projects_delete | kimi | SKIP(missing slots: containerId) |
| 308 | chats_create | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 309 | jobs_enqueue | kimi | FAIL(TIMEOUT:job timeout) |
| 310 | chats_delete | kimi | FAIL(HOST_ERROR:Kimi delete unavailable — ChatService/UI delete not found for: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 311 | chats_create | kimi | FAIL(-32001:MCP error -32001: Request timed out) |
| 312 | jobs_enqueue | kimi | FAIL(TIMEOUT:job timeout) |
| 313 | chat_cache_delete | kimi | PASS |
| 314 | platforms_list | zai | PASS |
| 315 | tabs_ensure | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 316 | platforms_status | zai | PASS |
| 317 | platforms_capabilities | zai | PASS |
| 318 | chats_list | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 319 | chats_create | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 320 | chats_send | zai | PASS |
| 321 | chat_ask | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 322 | chats_get | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 323 | chat_outline | zai | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 324 | chat_read | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 325 | chats_export | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 326 | chat_cache_sync | zai | FAIL(NOT_FOUND:conversation not found: f3f1c1a3-6b74-44c1-9980-602a1b056d05) |
| 327 | chat_cache_read | zai | FAIL(NOT_FOUND:cached chat not found) |
| 328 | chat_cache_append | zai | FAIL(NOT_FOUND:cached chat not found) |
| 329 | chat_cache_update_block | zai | FAIL(NOT_FOUND:cached chat not found) |
| 330 | chats_search | zai | PASS |
| 331 | tabs_search | zai | PASS |
| 332 | jobs_enqueue | zai | FAIL(TIMEOUT:job timeout) |
| 333 | jobs_status | zai | PASS |
| 334 | jobs_list | zai | PASS |
| 335 | jobs_enqueue | zai | FAIL(TIMEOUT:job timeout) |
| 336 | jobs_enqueue | zai | FAIL(TIMEOUT:job timeout) |
| 337 | projects_list | zai | PASS |
| 338 | projects_create | zai | SKIP(unsupported:HOST_ERROR) |
| 339 | projects_chats | zai | SKIP(missing slots: containerId) |
| 340 | projects_move_chat | zai | SKIP(missing slots: containerId) |
| 341 | projects_delete | zai | SKIP(missing slots: containerId) |
| 342 | chats_create | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 343 | jobs_enqueue | zai | FAIL(TIMEOUT:job timeout) |
| 344 | chats_delete | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 345 | chats_create | zai | FAIL(-32001:MCP error -32001: Request timed out) |
| 346 | jobs_enqueue | zai | FAIL(TIMEOUT:job timeout) |
| 347 | chat_cache_delete | zai | PASS |
| 348 | platforms_list | minimax | PASS |
| 349 | tabs_ensure | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 350 | platforms_status | minimax | PASS |
| 351 | platforms_capabilities | minimax | PASS |
| 352 | chats_list | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 353 | chats_create | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 354 | chats_send | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 355 | chat_ask | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 356 | chats_get | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 357 | chat_outline | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 358 | chat_read | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 359 | chats_export | minimax | PASS |
| 360 | chat_cache_sync | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 361 | chat_cache_read | minimax | FAIL(NOT_FOUND:cached chat not found) |
| 362 | chat_cache_append | minimax | FAIL(NOT_FOUND:cached chat not found) |
| 363 | chat_cache_update_block | minimax | FAIL(NOT_FOUND:cached chat not found) |
| 364 | chats_search | minimax | PASS |
| 365 | tabs_search | minimax | PASS |
| 366 | jobs_enqueue | minimax | FAIL(ok:0 failed:1 UNAUTHORIZED) |
| 367 | jobs_status | minimax | PASS |
| 368 | jobs_list | minimax | PASS |
| 369 | jobs_enqueue | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 370 | jobs_enqueue | minimax | PASS |
| 371 | projects_list | minimax | PASS |
| 372 | projects_create | minimax | SKIP(unsupported:HOST_ERROR) |
| 373 | projects_chats | minimax | SKIP(missing slots: containerId) |
| 374 | projects_move_chat | minimax | SKIP(missing slots: containerId) |
| 375 | projects_delete | minimax | SKIP(missing slots: containerId) |
| 376 | chats_create | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 377 | jobs_enqueue | minimax | FAIL(DESTRUCTIVE_DISABLED:testOnly: chat title does not start with [ce-test]) |
| 378 | chats_delete | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 379 | chats_create | minimax | FAIL(UNAUTHORIZED:MiniMax Agent requires sign-in) |
| 380 | jobs_enqueue | minimax | FAIL(ok:0 failed:1 DESTRUCTIVE_DISABLED) |
| 381 | chat_cache_delete | minimax | FAIL(NOT_FOUND:cached chat not found) |
| 382 | jobs_enqueue | perplexity | PASS |
| 383 | jobs_cancel | perplexity | PASS |
| 001 | browsers_list | * | PASS |
| 002 | browsers_bind | * | PASS |
| 003 | browsers_status | * | PASS |
| 004 | __trap_T5_schema_testOnly | * | PASS(schema ok) |
| 005 | __trap_T1_empty_platforms | * | SKIP(no online empty-platforms browser) |
| 006 | __trap_T2_testOnly_default | perplexity | PASS(ok:0 DESTRUCTIVE_DISABLED) |
| 007 | __skip_janitorai | janitorai | SKIP(wire-filtered) |
| 008 | platforms_list | chatgpt | PASS |
| 009 | tabs_ensure | chatgpt | PASS |
| 010 | platforms_status | chatgpt | PASS |
| 011 | platforms_capabilities | chatgpt | PASS |
| 012 | chats_list | chatgpt | PASS |
| 013 | chats_create | chatgpt | PASS |
| 014 | chats_send | chatgpt | PASS |
| 015 | chat_ask | chatgpt | PASS |
| 016 | chats_get | chatgpt | PASS |
| 017 | chat_outline | chatgpt | PASS |
| 018 | chat_read | chatgpt | PASS |
| 019 | chats_export | chatgpt | PASS |
| 001 | browsers_list | * | PASS |
| 002 | browsers_bind | * | PASS |
| 003 | browsers_status | * | PASS |
| 004 | __trap_T5_schema_testOnly | * | PASS(schema ok) |
| 005 | __trap_T1_empty_platforms | * | SKIP(no online empty-platforms browser) |
| 006 | __trap_T2_testOnly_default | perplexity | PASS(ok:0 DESTRUCTIVE_DISABLED) |
| 007 | __skip_janitorai | janitorai | SKIP(wire-filtered) |
| 008 | platforms_list | chatgpt | PASS |
| 009 | tabs_ensure | chatgpt | PASS |
| 010 | platforms_status | chatgpt | PASS |
| 011 | platforms_capabilities | chatgpt | PASS |
| 012 | chats_list | chatgpt | PASS |
| 013 | chats_create | chatgpt | PASS |
| 014 | chats_send | chatgpt | PASS |
| 015 | chat_ask | chatgpt | PASS |
| 016 | chats_get | chatgpt | PASS |
| 017 | chat_outline | chatgpt | PASS |
| 018 | chat_read | chatgpt | PASS |
| 019 | chats_export | chatgpt | PASS |
| 020 | chat_cache_sync | chatgpt | PASS |
| 021 | chat_cache_read | chatgpt | PASS |
| 022 | chat_cache_append | chatgpt | PASS |
| 023 | chat_cache_update_block | chatgpt | PASS |
| 024 | chats_search | chatgpt | PASS |
| 025 | tabs_search | chatgpt | PASS |
| 026 | jobs_enqueue | chatgpt | PASS |
| 027 | jobs_status | chatgpt | PASS |
| 028 | jobs_list | chatgpt | PASS |
| 029 | jobs_enqueue | chatgpt | PASS |
| 030 | jobs_enqueue | chatgpt | PASS |
| 031 | projects_list | chatgpt | PASS |
| 032 | projects_create | chatgpt | PASS |
| 033 | projects_chats | chatgpt | PASS |
| 034 | projects_move_chat | chatgpt | PASS |
| 035 | projects_delete | chatgpt | PASS |
| 036 | chats_create | chatgpt | PASS |
| 037 | jobs_enqueue | chatgpt | PASS |
| 038 | chats_delete | chatgpt | FAIL(NOT_FOUND:conversation not found: 6b165bcf-1560-83ed-9994-e049e2c62baa) |
| 039 | chats_create | chatgpt | PASS |
| 040 | jobs_enqueue | chatgpt | PASS |
| 041 | chat_cache_delete | chatgpt | PASS |
| 042 | platforms_list | grok | PASS |
| 043 | tabs_ensure | grok | PASS |
| 044 | platforms_status | grok | PASS |
| 045 | platforms_capabilities | grok | PASS |
| 046 | chats_list | grok | PASS |
| 047 | chats_create | grok | PASS |
| 048 | chats_send | grok | PASS |
| 049 | chat_ask | grok | PASS |
| 050 | chats_get | grok | PASS |
| 051 | chat_outline | grok | PASS |
| 052 | chat_read | grok | PASS |
| 053 | chats_export | grok | PASS |
| 054 | chat_cache_sync | grok | PASS |
| 055 | chat_cache_read | grok | PASS |
| 056 | chat_cache_append | grok | PASS |
| 057 | chat_cache_update_block | grok | PASS |
| 058 | chats_search | grok | PASS |
| 059 | tabs_search | grok | PASS |
| 060 | jobs_enqueue | grok | PASS |
| 061 | jobs_status | grok | PASS |
| 062 | jobs_list | grok | PASS |
| 063 | jobs_enqueue | grok | PASS |
| 064 | jobs_enqueue | grok | PASS |
| 065 | projects_list | grok | PASS |
| 066 | projects_create | grok | SKIP(unsupported:HOST_ERROR) |
| 067 | projects_chats | grok | SKIP(missing slots: containerId) |
| 068 | projects_move_chat | grok | SKIP(missing slots: containerId) |
| 069 | projects_delete | grok | SKIP(missing slots: containerId) |
| 070 | chats_create | grok | PASS |
| 071 | jobs_enqueue | grok | PASS |
| 072 | chats_delete | grok | PASS |
| 073 | chats_create | grok | PASS |
| 074 | jobs_enqueue | grok | PASS |
| 075 | chat_cache_delete | grok | PASS |
| 076 | platforms_list | grok-x | PASS |
| 077 | tabs_ensure | grok-x | PASS |
| 078 | platforms_status | grok-x | PASS |
| 079 | platforms_capabilities | grok-x | PASS |
| 080 | chats_list | grok-x | PASS |
| 081 | chats_create | grok-x | FAIL(TIMEOUT:Grok X new chat timeout) |
| 082 | chats_send | grok-x | FAIL(missing slots: chatId) |
| 083 | chat_ask | grok-x | FAIL(missing slots: chatId) |
| 084 | chats_get | grok-x | FAIL(missing slots: chatId) |
| 085 | chat_outline | grok-x | FAIL(missing slots: chatId) |
| 086 | chat_read | grok-x | FAIL(missing slots: chatId) |
| 087 | chats_export | grok-x | FAIL(missing slots: chatId) |
| 088 | chat_cache_sync | grok-x | FAIL(missing slots: chatId) |
| 089 | chat_cache_read | grok-x | FAIL(missing slots: cacheId) |
| 090 | chat_cache_append | grok-x | FAIL(missing slots: cacheId) |
| 091 | chat_cache_update_block | grok-x | FAIL(missing slots: cacheId) |
| 092 | chats_search | grok-x | FAIL(missing slots: chatId) |
| 093 | tabs_search | grok-x | PASS |
| 094 | jobs_enqueue | grok-x | FAIL(missing slots: chatId) |
| 095 | jobs_status | grok-x | PASS |
| 096 | jobs_list | grok-x | PASS |
| 097 | jobs_enqueue | grok-x | FAIL(missing slots: chatId) |
| 098 | jobs_enqueue | grok-x | FAIL(missing slots: chatId) |
| 099 | projects_list | grok-x | PASS |
| 100 | projects_create | grok-x | SKIP(unsupported:PROJECTS_DISABLED) |
| 101 | projects_chats | grok-x | SKIP(missing slots: containerId) |
| 102 | projects_move_chat | grok-x | SKIP(missing slots: chatId,containerId) |
| 103 | projects_delete | grok-x | SKIP(missing slots: containerId) |
| 104 | chats_create | grok-x | FAIL(TIMEOUT:Grok X new chat timeout) |
| 105 | jobs_enqueue | grok-x | FAIL(missing slots: chatId2) |
| 106 | chats_delete | grok-x | FAIL(missing slots: chatId) |
| 107 | chats_create | grok-x | FAIL(TIMEOUT:Grok X new chat timeout) |
| 108 | jobs_enqueue | grok-x | FAIL(missing slots: chatId3) |
| 109 | chat_cache_delete | grok-x | SKIP(missing slots: cacheId) |
| 110 | platforms_list | copilot | PASS |
| 111 | tabs_ensure | copilot | PASS |
| 112 | platforms_status | copilot | PASS |
| 113 | platforms_capabilities | copilot | PASS |
| 114 | chats_list | copilot | PASS |
| 115 | chats_create | copilot | PASS |
| 116 | chats_send | copilot | PASS |
| 117 | chat_ask | copilot | PASS |
| 118 | chats_get | copilot | PASS |
| 119 | chat_outline | copilot | PASS |
| 120 | chat_read | copilot | PASS |
| 121 | chats_export | copilot | PASS |
| 122 | chat_cache_sync | copilot | PASS |
| 123 | chat_cache_read | copilot | PASS |
| 124 | chat_cache_append | copilot | PASS |
| 125 | chat_cache_update_block | copilot | PASS |
| 126 | chats_search | copilot | PASS |
| 127 | tabs_search | copilot | PASS |
| 128 | jobs_enqueue | copilot | PASS |
| 129 | jobs_status | copilot | PASS |
| 130 | jobs_list | copilot | PASS |
| 131 | jobs_enqueue | copilot | PASS |
| 132 | jobs_enqueue | copilot | PASS |
| 133 | projects_list | copilot | PASS |
| 134 | projects_create | copilot | SKIP(unsupported:PROJECTS_DISABLED) |
| 135 | projects_chats | copilot | SKIP(missing slots: containerId) |
| 136 | projects_move_chat | copilot | SKIP(missing slots: containerId) |
| 137 | projects_delete | copilot | SKIP(missing slots: containerId) |
| 138 | chats_create | copilot | PASS |
| 139 | jobs_enqueue | copilot | FAIL(DESTRUCTIVE_DISABLED:testOnly: chat title does not start with [ce-test]) |
| 140 | chats_delete | copilot | PASS |
| 141 | chats_create | copilot | PASS |
| 142 | jobs_enqueue | copilot | FAIL(ok:0 failed:1 DESTRUCTIVE_DISABLED) |
| 143 | chat_cache_delete | copilot | PASS |
| 144 | platforms_list | claude | PASS |
| 145 | tabs_ensure | claude | PASS |
| 146 | platforms_status | claude | PASS |
| 147 | platforms_capabilities | claude | PASS |
| 148 | chats_list | claude | PASS |
| 149 | chats_create | claude | PASS |
| 150 | chats_send | claude | PASS |
| 151 | chat_ask | claude | PASS |
| 152 | chats_get | claude | PASS |
| 153 | chat_outline | claude | PASS |
| 154 | chat_read | claude | PASS |
| 155 | chats_export | claude | PASS |
| 156 | chat_cache_sync | claude | PASS |
| 157 | chat_cache_read | claude | PASS |
| 158 | chat_cache_append | claude | PASS |
| 159 | chat_cache_update_block | claude | PASS |
| 160 | chats_search | claude | PASS |
| 161 | tabs_search | claude | PASS |
| 162 | jobs_enqueue | claude | PASS |
| 163 | jobs_status | claude | PASS |
| 164 | jobs_list | claude | PASS |
| 165 | jobs_enqueue | claude | PASS |
| 166 | jobs_enqueue | claude | PASS |
| 167 | projects_list | claude | PASS |
| 168 | projects_create | claude | PASS |
| 169 | projects_chats | claude | PASS |
| 170 | projects_move_chat | claude | PASS |
| 171 | projects_delete | claude | PASS |
| 172 | chats_create | claude | PASS |
| 173 | jobs_enqueue | claude | PASS |
| 174 | chats_delete | claude | PASS |
| 175 | chats_create | claude | PASS |
| 176 | jobs_enqueue | claude | PASS |
| 177 | chat_cache_delete | claude | PASS |
| 178 | platforms_list | qwen | PASS |
| 179 | tabs_ensure | qwen | PASS |
| 180 | platforms_status | qwen | PASS |
| 181 | platforms_capabilities | qwen | FAIL(HOST_ERROR:unauthorized: Token has expired, please log in again.) |
| 182 | chats_list | qwen | PASS |
| 183 | chats_create | qwen | FAIL(HOST_ERROR:Qwen reply timeout) |
| 184 | chats_send | qwen | FAIL(missing slots: chatId) |
| 185 | chat_ask | qwen | FAIL(missing slots: chatId) |
| 186 | chats_get | qwen | FAIL(missing slots: chatId) |
| 187 | chat_outline | qwen | FAIL(missing slots: chatId) |
| 188 | chat_read | qwen | FAIL(missing slots: chatId) |
| 189 | chats_export | qwen | FAIL(missing slots: chatId) |
| 190 | chat_cache_sync | qwen | FAIL(missing slots: chatId) |
| 191 | chat_cache_read | qwen | FAIL(missing slots: cacheId) |
| 192 | chat_cache_append | qwen | FAIL(missing slots: cacheId) |
| 193 | chat_cache_update_block | qwen | FAIL(missing slots: cacheId) |
| 194 | chats_search | qwen | FAIL(missing slots: chatId) |
| 195 | tabs_search | qwen | PASS |
| 196 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 197 | jobs_status | qwen | PASS |
| 198 | jobs_list | qwen | PASS |
| 199 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 200 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 201 | projects_list | qwen | PASS |
| 202 | projects_create | qwen | SKIP(unsupported:HOST_ERROR) |
| 203 | projects_chats | qwen | SKIP(missing slots: containerId) |
| 204 | projects_move_chat | qwen | SKIP(missing slots: chatId,containerId) |
| 205 | projects_delete | qwen | SKIP(missing slots: containerId) |
| 206 | chats_create | qwen | PASS |
| 207 | jobs_enqueue | qwen | FAIL(DESTRUCTIVE_DISABLED:testOnly: chat title does not start with [ce-test]) |
| 208 | chats_delete | qwen | FAIL(missing slots: chatId) |
| 209 | chats_create | qwen | PASS |
| 210 | jobs_enqueue | qwen | FAIL(ok:0 failed:1 DESTRUCTIVE_DISABLED) |
| 211 | chat_cache_delete | qwen | SKIP(missing slots: cacheId) |
| 212 | platforms_list | deepseek | PASS |
| 213 | tabs_ensure | deepseek | PASS |
| 214 | platforms_status | deepseek | PASS |
| 215 | platforms_capabilities | deepseek | PASS |
| 216 | chats_list | deepseek | PASS |
| 217 | chats_create | deepseek | PASS |
| 218 | chats_send | deepseek | FAIL(HOST_ERROR:DeepSeek reply timeout) |
| 219 | chat_ask | deepseek | PASS |
| 220 | chats_get | deepseek | PASS |
| 221 | chat_outline | deepseek | PASS |
| 222 | chat_read | deepseek | PASS |
| 223 | chats_export | deepseek | PASS |
| 224 | chat_cache_sync | deepseek | PASS |
| 225 | chat_cache_read | deepseek | PASS |
| 226 | chat_cache_append | deepseek | PASS |
| 227 | chat_cache_update_block | deepseek | PASS |
| 228 | chats_search | deepseek | PASS |
| 229 | tabs_search | deepseek | PASS |
| 230 | jobs_enqueue | deepseek | PASS |
| 231 | jobs_status | deepseek | PASS |
| 232 | jobs_list | deepseek | PASS |
| 233 | jobs_enqueue | deepseek | PASS |
| 234 | jobs_enqueue | deepseek | PASS |
| 235 | projects_list | deepseek | PASS |
| 236 | projects_create | deepseek | SKIP(unsupported:HOST_ERROR) |
| 237 | projects_chats | deepseek | SKIP(missing slots: containerId) |
| 238 | projects_move_chat | deepseek | SKIP(missing slots: containerId) |
| 239 | projects_delete | deepseek | SKIP(missing slots: containerId) |
| 240 | chats_create | deepseek | PASS |
| 241 | jobs_enqueue | deepseek | FAIL(DESTRUCTIVE_DISABLED:testOnly: chat title does not start with [ce-test]) |
| 242 | chats_delete | deepseek | PASS |
| 243 | chats_create | deepseek | PASS |
| 244 | jobs_enqueue | deepseek | FAIL(ok:0 failed:1 DESTRUCTIVE_DISABLED) |
| 245 | chat_cache_delete | deepseek | PASS |
| 246 | platforms_list | perplexity | PASS |
| 247 | tabs_ensure | perplexity | PASS |
| 248 | platforms_status | perplexity | PASS |
| 249 | platforms_capabilities | perplexity | PASS |
| 250 | chats_list | perplexity | PASS |
| 251 | chats_create | perplexity | PASS |
| 252 | chats_send | perplexity | FAIL(HOST_ERROR:perplexity upgrade banner is not exhausted quota (send may still work)) |
| 253 | chat_ask | perplexity | PASS |
| 254 | chats_get | perplexity | PASS |
| 255 | chat_outline | perplexity | PASS |
| 256 | chat_read | perplexity | PASS |
| 257 | chats_export | perplexity | PASS |
| 258 | chat_cache_sync | perplexity | PASS |
| 259 | chat_cache_read | perplexity | PASS |
| 260 | chat_cache_append | perplexity | PASS |
| 261 | chat_cache_update_block | perplexity | PASS |
| 262 | chats_search | perplexity | PASS |
| 263 | tabs_search | perplexity | PASS |
| 264 | jobs_enqueue | perplexity | PASS |
| 265 | jobs_status | perplexity | PASS |
| 266 | jobs_list | perplexity | PASS |
| 267 | jobs_enqueue | perplexity | PASS |
| 268 | jobs_enqueue | perplexity | PASS |
| 269 | projects_list | perplexity | PASS |
| 270 | projects_create | perplexity | SKIP(unsupported:HOST_ERROR) |
| 271 | projects_chats | perplexity | SKIP(missing slots: containerId) |
| 272 | projects_move_chat | perplexity | SKIP(missing slots: containerId) |
| 273 | projects_delete | perplexity | SKIP(missing slots: containerId) |
| 274 | chats_create | perplexity | PASS |
| 275 | jobs_enqueue | perplexity | PASS |
| 276 | chats_delete | perplexity | PASS |
| 277 | chats_create | perplexity | PASS |
| 278 | jobs_enqueue | perplexity | PASS |
| 279 | chat_cache_delete | perplexity | PASS |
| 280 | platforms_list | kimi | PASS |
| 281 | tabs_ensure | kimi | PASS |
| 282 | platforms_status | kimi | PASS |
| 283 | platforms_capabilities | kimi | PASS |
| 284 | chats_list | kimi | PASS |
| 285 | chats_create | kimi | FAIL(HOST_ERROR:Kimi chatId timeout) |
| 286 | chats_send | kimi | FAIL(missing slots: chatId) |
| 287 | chat_ask | kimi | FAIL(missing slots: chatId) |
| 288 | chats_get | kimi | FAIL(missing slots: chatId) |
| 289 | chat_outline | kimi | FAIL(missing slots: chatId) |
| 290 | chat_read | kimi | FAIL(missing slots: chatId) |
| 291 | chats_export | kimi | FAIL(missing slots: chatId) |
| 292 | chat_cache_sync | kimi | FAIL(missing slots: chatId) |
| 293 | chat_cache_read | kimi | FAIL(missing slots: cacheId) |
| 294 | chat_cache_append | kimi | FAIL(missing slots: cacheId) |
| 295 | chat_cache_update_block | kimi | FAIL(missing slots: cacheId) |
| 296 | chats_search | kimi | FAIL(missing slots: chatId) |
| 297 | tabs_search | kimi | PASS |
| 298 | jobs_enqueue | kimi | FAIL(missing slots: chatId) |
| 299 | jobs_status | kimi | PASS |
| 300 | jobs_list | kimi | PASS |
| 301 | jobs_enqueue | kimi | FAIL(missing slots: chatId) |
| 302 | jobs_enqueue | kimi | FAIL(missing slots: chatId) |
| 303 | projects_list | kimi | PASS |
| 304 | projects_create | kimi | SKIP(unsupported:HOST_ERROR) |
| 305 | projects_chats | kimi | SKIP(missing slots: containerId) |
| 306 | projects_move_chat | kimi | SKIP(missing slots: chatId,containerId) |
| 307 | projects_delete | kimi | SKIP(missing slots: containerId) |
| 308 | chats_create | kimi | FAIL(HOST_ERROR:Kimi chatId timeout) |
| 309 | jobs_enqueue | kimi | FAIL(missing slots: chatId2) |
| 310 | chats_delete | kimi | FAIL(missing slots: chatId) |
| 311 | chats_create | kimi | FAIL(HOST_ERROR:Kimi chatId timeout) |
| 312 | jobs_enqueue | kimi | FAIL(missing slots: chatId3) |
| 313 | chat_cache_delete | kimi | SKIP(missing slots: cacheId) |
| 314 | platforms_list | zai | PASS |
| 315 | tabs_ensure | zai | PASS |
| 316 | platforms_status | zai | PASS |
| 317 | platforms_capabilities | zai | PASS |
| 318 | chats_list | zai | PASS |
| 319 | chats_create | zai | PASS |
| 320 | chats_send | zai | PASS |
| 321 | chat_ask | zai | FAIL(TIMEOUT:chat_ask wait timed out) |
| 322 | chats_get | zai | PASS |
| 323 | chat_outline | zai | PASS |
| 324 | chat_read | zai | PASS |
| 325 | chats_export | zai | PASS |
| 326 | chat_cache_sync | zai | PASS |
| 327 | chat_cache_read | zai | PASS |
| 328 | chat_cache_append | zai | PASS |
| 329 | chat_cache_update_block | zai | PASS |
| 330 | chats_search | zai | PASS |
| 331 | tabs_search | zai | PASS |
| 332 | jobs_enqueue | zai | PASS |
| 333 | jobs_status | zai | PASS |
| 334 | jobs_list | zai | PASS |
| 335 | jobs_enqueue | zai | PASS |
| 336 | jobs_enqueue | zai | PASS |
| 337 | projects_list | zai | PASS |
| 338 | projects_create | zai | SKIP(unsupported:HOST_ERROR) |
| 339 | projects_chats | zai | SKIP(missing slots: containerId) |
| 340 | projects_move_chat | zai | SKIP(missing slots: containerId) |
| 341 | projects_delete | zai | SKIP(missing slots: containerId) |
| 342 | chats_create | zai | FAIL(HOST_ERROR:Z.ai chatId timeout) |
| 343 | jobs_enqueue | zai | FAIL(missing slots: chatId2) |
| 344 | chats_delete | zai | PASS |
| 345 | chats_create | zai | FAIL(HOST_ERROR:Z.ai chatId timeout) |
| 346 | jobs_enqueue | zai | FAIL(missing slots: chatId3) |
| 347 | chat_cache_delete | zai | PASS |
| 348 | platforms_list | minimax | PASS |
| 349 | tabs_ensure | minimax | PASS |
| 350 | platforms_status | minimax | PASS |
| 351 | platforms_capabilities | minimax | PASS |
| 352 | chats_list | minimax | PASS |
| 353 | chats_create | minimax | PASS |
| 354 | chats_send | minimax | PASS |
| 355 | chat_ask | minimax | PASS |
| 356 | chats_get | minimax | PASS |
| 357 | chat_outline | minimax | PASS |
| 358 | chat_read | minimax | PASS |
| 359 | chats_export | minimax | PASS |
| 360 | chat_cache_sync | minimax | PASS |
| 361 | chat_cache_read | minimax | PASS |
| 362 | chat_cache_append | minimax | PASS |
| 363 | chat_cache_update_block | minimax | PASS |
| 364 | chats_search | minimax | PASS |
| 365 | tabs_search | minimax | PASS |
| 366 | jobs_enqueue | minimax | PASS |
| 367 | jobs_status | minimax | PASS |
| 368 | jobs_list | minimax | PASS |
| 369 | jobs_enqueue | minimax | PASS |
| 370 | jobs_enqueue | minimax | PASS |
| 371 | projects_list | minimax | PASS |
| 372 | projects_create | minimax | SKIP(unsupported:HOST_ERROR) |
| 373 | projects_chats | minimax | SKIP(missing slots: containerId) |
| 374 | projects_move_chat | minimax | SKIP(missing slots: containerId) |
| 375 | projects_delete | minimax | SKIP(missing slots: containerId) |
| 376 | chats_create | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 377 | jobs_enqueue | minimax | FAIL(missing slots: chatId2) |
| 378 | chats_delete | minimax | PASS |
| 379 | chats_create | minimax | FAIL(-32001:MCP error -32001: Request timed out) |
| 380 | jobs_enqueue | minimax | FAIL(missing slots: chatId3) |
| 381 | chat_cache_delete | minimax | PASS |
| 382 | jobs_enqueue | perplexity | PASS |
| 383 | jobs_cancel | perplexity | PASS |
| 015 | chat_ask | chatgpt | PASS |
| 016 | chats_get | chatgpt | PASS |
| 017 | chat_outline | chatgpt | PASS |
| 018 | chat_read | chatgpt | PASS |
| 019 | chats_export | chatgpt | PASS |
| 020 | chat_cache_sync | chatgpt | PASS |
| 021 | chat_cache_read | chatgpt | PASS |
| 022 | chat_cache_append | chatgpt | PASS |
| 023 | chat_cache_update_block | chatgpt | PASS |
| 024 | chats_search | chatgpt | PASS |
| 025 | tabs_search | chatgpt | PASS |
| 026 | jobs_enqueue | chatgpt | PASS |
| 027 | jobs_status | chatgpt | PASS |
| 028 | jobs_list | chatgpt | PASS |
| 029 | jobs_enqueue | chatgpt | PASS |
| 030 | jobs_enqueue | chatgpt | PASS |
| 031 | projects_list | chatgpt | PASS |
| 032 | projects_create | chatgpt | PASS |
| 033 | projects_update | chatgpt | SKIP(unsupported:HOST_ERROR) |
| 034 | projects_chats | chatgpt | PASS |
| 035 | projects_move_chat | chatgpt | PASS |
| 036 | projects_move_chat | chatgpt | PASS |
| 037 | projects_delete | chatgpt | PASS |
| 038 | chats_create | chatgpt | PASS |
| 039 | jobs_enqueue | chatgpt | PASS |
| 040 | chats_delete | chatgpt | FAIL(NOT_FOUND:conversation not found: 6b16885d-f85c-83ed-9fc3-a88eaefac475) |
| 041 | chats_create | chatgpt | PASS |
| 042 | jobs_enqueue | chatgpt | PASS |
| 043 | chat_cache_delete | chatgpt | PASS |
| 044 | platforms_list | grok | PASS |
| 045 | tabs_ensure | grok | PASS |
| 046 | platforms_status | grok | PASS |
| 047 | platforms_capabilities | grok | PASS |
| 048 | chats_list | grok | PASS |
| 049 | chats_create | grok | PASS |
| 050 | chats_send | grok | PASS |
| 051 | chats_rename | grok | PASS |
| 052 | chat_ask | grok | PASS |
| 053 | chats_get | grok | PASS |
| 054 | chat_outline | grok | PASS |
| 055 | chat_read | grok | PASS |
| 056 | chats_export | grok | PASS |
| 057 | chat_cache_sync | grok | PASS |
| 058 | chat_cache_read | grok | PASS |
| 059 | chat_cache_append | grok | PASS |
| 060 | chat_cache_update_block | grok | PASS |
| 061 | chats_search | grok | PASS |
| 062 | tabs_search | grok | PASS |
| 063 | jobs_enqueue | grok | PASS |
| 064 | jobs_status | grok | PASS |
| 065 | jobs_list | grok | PASS |
| 066 | jobs_enqueue | grok | PASS |
| 067 | jobs_enqueue | grok | PASS |
| 068 | projects_list | grok | PASS |
| 069 | projects_create | grok | SKIP(unsupported:HOST_ERROR) |
| 070 | projects_update | grok | SKIP(missing slots: containerId) |
| 071 | projects_chats | grok | SKIP(missing slots: containerId) |
| 072 | projects_move_chat | grok | SKIP(missing slots: containerId) |
| 073 | projects_move_chat | grok | SKIP(missing slots: containerId) |
| 074 | projects_delete | grok | SKIP(missing slots: containerId) |
| 075 | chats_create | grok | PASS |
| 076 | jobs_enqueue | grok | PASS |
| 077 | chats_delete | grok | PASS |
| 078 | chats_create | grok | PASS |
| 079 | jobs_enqueue | grok | PASS |
| 080 | chat_cache_delete | grok | PASS |
| 081 | platforms_list | grok-x | PASS |
| 082 | tabs_ensure | grok-x | PASS |
| 083 | platforms_status | grok-x | PASS |
| 084 | platforms_capabilities | grok-x | PASS |
| 085 | chats_list | grok-x | PASS |
| 086 | chats_create | grok-x | PASS |
| 087 | chats_send | grok-x | FAIL(TIMEOUT:Grok X reply timeout) |
| 088 | chats_rename | grok-x | FAIL(HOST_ERROR:Grok X rename unavailable for: 6496027f-c128-466f-ae14-b4830d9fbc1a) |
| 089 | chat_ask | grok-x | FAIL(TIMEOUT:chat_ask wait timed out) |
| 090 | chats_get | grok-x | PASS |
| 091 | chat_outline | grok-x | PASS |
| 092 | chat_read | grok-x | PASS |
| 093 | chats_export | grok-x | PASS |
| 094 | chat_cache_sync | grok-x | PASS |
| 095 | chat_cache_read | grok-x | PASS |
| 096 | chat_cache_append | grok-x | PASS |
| 097 | chat_cache_update_block | grok-x | FAIL(NOT_FOUND:cache block not found at turnIndex 0) |
| 098 | chats_search | grok-x | PASS |
| 099 | tabs_search | grok-x | PASS |
| 100 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 101 | jobs_status | grok-x | PASS |
| 102 | jobs_list | grok-x | PASS |
| 103 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 104 | jobs_enqueue | grok-x | FAIL(TIMEOUT:job timeout) |
| 105 | projects_list | grok-x | PASS |
| 106 | projects_create | grok-x | SKIP(unsupported:HOST_ERROR) |
| 107 | projects_update | grok-x | SKIP(missing slots: containerId) |
| 108 | projects_chats | grok-x | SKIP(missing slots: containerId) |
| 109 | projects_move_chat | grok-x | SKIP(missing slots: containerId) |
| 110 | projects_move_chat | grok-x | SKIP(missing slots: containerId) |
| 111 | projects_delete | grok-x | SKIP(missing slots: containerId) |
| 112 | chats_create | grok-x | FAIL(TIMEOUT:Grok X new chat timeout) |
| 113 | jobs_enqueue | grok-x | FAIL(missing slots: chatId2) |
| 114 | chats_delete | grok-x | FAIL(HOST_ERROR:history row actions button not found) |
| 115 | chats_create | grok-x | FAIL(TIMEOUT:Grok X new chat timeout) |
| 116 | jobs_enqueue | grok-x | FAIL(missing slots: chatId3) |
| 117 | chat_cache_delete | grok-x | PASS |
| 118 | platforms_list | copilot | PASS |
| 119 | tabs_ensure | copilot | PASS |
| 120 | platforms_status | copilot | PASS |
| 121 | platforms_capabilities | copilot | PASS |
| 122 | chats_list | copilot | PASS |
| 123 | chats_create | copilot | FAIL(HOST_ERROR:rename 400 error: failed to parse JSON from request body.
) |
| 124 | chats_send | copilot | FAIL(missing slots: chatId) |
| 125 | chats_rename | copilot | FAIL(missing slots: chatId) |
| 126 | chat_ask | copilot | FAIL(missing slots: chatId) |
| 127 | chats_get | copilot | FAIL(missing slots: chatId) |
| 128 | chat_outline | copilot | FAIL(missing slots: chatId) |
| 129 | chat_read | copilot | FAIL(missing slots: chatId) |
| 130 | chats_export | copilot | FAIL(missing slots: chatId) |
| 131 | chat_cache_sync | copilot | FAIL(missing slots: chatId) |
| 132 | chat_cache_read | copilot | FAIL(missing slots: cacheId) |
| 133 | chat_cache_append | copilot | FAIL(missing slots: cacheId) |
| 134 | chat_cache_update_block | copilot | FAIL(missing slots: cacheId) |
| 135 | chats_search | copilot | FAIL(missing slots: chatId) |
| 136 | tabs_search | copilot | PASS |
| 137 | jobs_enqueue | copilot | FAIL(missing slots: chatId) |
| 138 | jobs_status | copilot | PASS |
| 139 | jobs_list | copilot | PASS |
| 140 | jobs_enqueue | copilot | FAIL(missing slots: chatId) |
| 141 | jobs_enqueue | copilot | FAIL(missing slots: chatId) |
| 142 | projects_list | copilot | PASS |
| 143 | projects_create | copilot | SKIP(unsupported:HOST_ERROR) |
| 144 | projects_update | copilot | SKIP(missing slots: containerId) |
| 145 | projects_chats | copilot | SKIP(missing slots: containerId) |
| 146 | projects_move_chat | copilot | SKIP(missing slots: chatId,containerId) |
| 147 | projects_move_chat | copilot | SKIP(missing slots: chatId,containerId) |
| 148 | projects_delete | copilot | SKIP(missing slots: containerId) |
| 149 | chats_create | copilot | FAIL(HOST_ERROR:rename 400 error: failed to parse JSON from request body.
) |
| 150 | jobs_enqueue | copilot | FAIL(missing slots: chatId2) |
| 151 | chats_delete | copilot | FAIL(missing slots: chatId) |
| 152 | chats_create | copilot | FAIL(HOST_ERROR:rename 400 error: failed to parse JSON from request body.
) |
| 153 | jobs_enqueue | copilot | FAIL(missing slots: chatId3) |
| 154 | chat_cache_delete | copilot | SKIP(missing slots: cacheId) |
| 155 | platforms_list | claude | PASS |
| 156 | tabs_ensure | claude | PASS |
| 157 | platforms_status | claude | PASS |
| 158 | platforms_capabilities | claude | PASS |
| 159 | chats_list | claude | PASS |
| 160 | chats_create | claude | PASS |
| 161 | chats_send | claude | PASS |
| 162 | chats_rename | claude | PASS |
| 163 | chat_ask | claude | PASS |
| 164 | chats_get | claude | PASS |
| 165 | chat_outline | claude | PASS |
| 166 | chat_read | claude | PASS |
| 167 | chats_export | claude | PASS |
| 168 | chat_cache_sync | claude | PASS |
| 169 | chat_cache_read | claude | PASS |
| 170 | chat_cache_append | claude | PASS |
| 171 | chat_cache_update_block | claude | PASS |
| 172 | chats_search | claude | PASS |
| 173 | tabs_search | claude | PASS |
| 174 | jobs_enqueue | claude | PASS |
| 175 | jobs_status | claude | PASS |
| 176 | jobs_list | claude | PASS |
| 177 | jobs_enqueue | claude | PASS |
| 178 | jobs_enqueue | claude | PASS |
| 179 | projects_list | claude | PASS |
| 180 | projects_create | claude | PASS |
| 181 | projects_update | claude | PASS |
| 182 | projects_chats | claude | PASS |
| 183 | projects_move_chat | claude | PASS |
| 184 | projects_move_chat | claude | SKIP(unsupported:HOST_ERROR) |
| 185 | projects_delete | claude | PASS |
| 186 | chats_create | claude | PASS |
| 187 | jobs_enqueue | claude | PASS |
| 188 | chats_delete | claude | PASS |
| 189 | chats_create | claude | PASS |
| 190 | jobs_enqueue | claude | PASS |
| 191 | chat_cache_delete | claude | PASS |
| 192 | platforms_list | qwen | PASS |
| 193 | tabs_ensure | qwen | PASS |
| 194 | platforms_status | qwen | PASS |
| 195 | platforms_capabilities | qwen | PASS |
| 196 | chats_list | qwen | FAIL(UNAUTHORIZED:401 Unauthorized) |
| 197 | chats_create | qwen | FAIL(HOST_ERROR:Qwen chatId timeout) |
| 198 | chats_send | qwen | FAIL(missing slots: chatId) |
| 199 | chats_rename | qwen | FAIL(missing slots: chatId) |
| 200 | chat_ask | qwen | FAIL(missing slots: chatId) |
| 201 | chats_get | qwen | FAIL(missing slots: chatId) |
| 202 | chat_outline | qwen | FAIL(missing slots: chatId) |
| 203 | chat_read | qwen | FAIL(missing slots: chatId) |
| 204 | chats_export | qwen | FAIL(missing slots: chatId) |
| 205 | chat_cache_sync | qwen | FAIL(missing slots: chatId) |
| 206 | chat_cache_read | qwen | FAIL(missing slots: cacheId) |
| 207 | chat_cache_append | qwen | FAIL(missing slots: cacheId) |
| 208 | chat_cache_update_block | qwen | FAIL(missing slots: cacheId) |
| 209 | chats_search | qwen | FAIL(missing slots: chatId) |
| 210 | tabs_search | qwen | PASS |
| 211 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 212 | jobs_status | qwen | PASS |
| 213 | jobs_list | qwen | PASS |
| 214 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 215 | jobs_enqueue | qwen | FAIL(missing slots: chatId) |
| 216 | projects_list | qwen | PASS |
| 217 | projects_create | qwen | SKIP(unsupported:HOST_ERROR) |
| 218 | projects_update | qwen | SKIP(missing slots: containerId) |
| 219 | projects_chats | qwen | SKIP(missing slots: containerId) |
| 220 | projects_move_chat | qwen | SKIP(missing slots: chatId,containerId) |
| 221 | projects_move_chat | qwen | SKIP(missing slots: chatId,containerId) |
| 222 | projects_delete | qwen | SKIP(missing slots: containerId) |
| 223 | chats_create | qwen | FAIL(HOST_ERROR:Qwen chatId timeout) |
| 224 | jobs_enqueue | qwen | FAIL(missing slots: chatId2) |
| 225 | chats_delete | qwen | FAIL(missing slots: chatId) |
| 226 | chats_create | qwen | FAIL(HOST_ERROR:Qwen chatId timeout) |
| 227 | jobs_enqueue | qwen | FAIL(missing slots: chatId3) |
| 228 | chat_cache_delete | qwen | SKIP(missing slots: cacheId) |
| 229 | platforms_list | deepseek | PASS |
| 230 | tabs_ensure | deepseek | PASS |
| 231 | platforms_status | deepseek | PASS |
| 232 | platforms_capabilities | deepseek | PASS |
| 233 | chats_list | deepseek | PASS |
| 234 | chats_create | deepseek | FAIL(HOST_ERROR:composer not found) |
| 235 | chats_send | deepseek | FAIL(missing slots: chatId) |
| 236 | chats_rename | deepseek | FAIL(missing slots: chatId) |
| 237 | chat_ask | deepseek | FAIL(missing slots: chatId) |
| 238 | chats_get | deepseek | FAIL(missing slots: chatId) |
| 239 | chat_outline | deepseek | FAIL(missing slots: chatId) |
| 240 | chat_read | deepseek | FAIL(missing slots: chatId) |
| 241 | chats_export | deepseek | FAIL(missing slots: chatId) |
| 242 | chat_cache_sync | deepseek | FAIL(missing slots: chatId) |
| 243 | chat_cache_read | deepseek | FAIL(missing slots: cacheId) |
| 244 | chat_cache_append | deepseek | FAIL(missing slots: cacheId) |
| 245 | chat_cache_update_block | deepseek | FAIL(missing slots: cacheId) |
| 246 | chats_search | deepseek | FAIL(missing slots: chatId) |
| 247 | tabs_search | deepseek | PASS |
| 248 | jobs_enqueue | deepseek | FAIL(missing slots: chatId) |
| 249 | jobs_status | deepseek | PASS |
| 250 | jobs_list | deepseek | PASS |
| 251 | jobs_enqueue | deepseek | FAIL(missing slots: chatId) |
| 252 | jobs_enqueue | deepseek | FAIL(missing slots: chatId) |
| 253 | projects_list | deepseek | PASS |
| 254 | projects_create | deepseek | SKIP(unsupported:HOST_ERROR) |
| 255 | projects_update | deepseek | SKIP(missing slots: containerId) |
| 256 | projects_chats | deepseek | SKIP(missing slots: containerId) |
| 257 | projects_move_chat | deepseek | SKIP(missing slots: chatId,containerId) |
| 258 | projects_move_chat | deepseek | SKIP(missing slots: chatId,containerId) |
| 259 | projects_delete | deepseek | SKIP(missing slots: containerId) |
| 260 | chats_create | deepseek | FAIL(HOST_ERROR:composer not found) |
| 261 | jobs_enqueue | deepseek | FAIL(missing slots: chatId2) |
| 262 | chats_delete | deepseek | FAIL(missing slots: chatId) |
| 263 | chats_create | deepseek | FAIL(HOST_ERROR:DeepSeek reply timeout) |
| 264 | jobs_enqueue | deepseek | FAIL(missing slots: chatId3) |
| 265 | chat_cache_delete | deepseek | SKIP(missing slots: cacheId) |
| 266 | platforms_list | perplexity | PASS |
| 267 | tabs_ensure | perplexity | PASS |
| 268 | platforms_status | perplexity | PASS |
| 269 | platforms_capabilities | perplexity | PASS |
| 270 | chats_list | perplexity | PASS |
| 271 | chats_create | perplexity | PASS |
| 272 | chats_send | perplexity | PASS |
| 273 | chats_rename | perplexity | FAIL(HOST_ERROR:rename 405 {"detail":"Method Not Allowed"}) |
| 274 | chat_ask | perplexity | PASS |
| 275 | chats_get | perplexity | PASS |
| 276 | chat_outline | perplexity | PASS |
| 277 | chat_read | perplexity | PASS |
| 278 | chats_export | perplexity | PASS |
| 279 | chat_cache_sync | perplexity | PASS |
| 280 | chat_cache_read | perplexity | PASS |
| 281 | chat_cache_append | perplexity | PASS |
| 282 | chat_cache_update_block | perplexity | PASS |
| 283 | chats_search | perplexity | PASS |
| 284 | tabs_search | perplexity | PASS |
| 285 | jobs_enqueue | perplexity | PASS |
| 286 | jobs_status | perplexity | PASS |
| 287 | jobs_list | perplexity | PASS |
| 288 | jobs_enqueue | perplexity | PASS |
| 289 | jobs_enqueue | perplexity | PASS |
| 290 | projects_list | perplexity | PASS |
| 291 | projects_create | perplexity | SKIP(unsupported:HOST_ERROR) |
| 292 | projects_update | perplexity | SKIP(missing slots: containerId) |
| 293 | projects_chats | perplexity | SKIP(missing slots: containerId) |
| 294 | projects_move_chat | perplexity | SKIP(missing slots: containerId) |
| 295 | projects_move_chat | perplexity | SKIP(missing slots: containerId) |
| 296 | projects_delete | perplexity | SKIP(missing slots: containerId) |
| 297 | chats_create | perplexity | PASS |
| 298 | jobs_enqueue | perplexity | PASS |
| 299 | chats_delete | perplexity | PASS |
| 300 | chats_create | perplexity | PASS |
| 301 | jobs_enqueue | perplexity | PASS |
| 302 | chat_cache_delete | perplexity | PASS |
| 303 | platforms_list | kimi | PASS |
| 304 | tabs_ensure | kimi | PASS |
| 305 | platforms_status | kimi | PASS |
| 306 | platforms_capabilities | kimi | PASS |
| 307 | chats_list | kimi | FAIL(UNAUTHORIZED:list 401) |
| 308 | chats_create | kimi | PASS |
| 309 | chats_send | kimi | PASS |
| 310 | chats_rename | kimi | FAIL(HOST_ERROR:Kimi rename unavailable for: paeba1ea-8a8f-434f-95cb-d7b4daab3831) |
| 311 | chat_ask | kimi | PASS |
| 312 | chats_get | kimi | PASS |
| 313 | chat_outline | kimi | PASS |
| 314 | chat_read | kimi | PASS |
| 315 | chats_export | kimi | PASS |
| 316 | chat_cache_sync | kimi | PASS |
| 317 | chat_cache_read | kimi | PASS |
| 318 | chat_cache_append | kimi | PASS |
| 319 | chat_cache_update_block | kimi | PASS |
| 320 | chats_search | kimi | PASS |
| 321 | tabs_search | kimi | PASS |
| 322 | jobs_enqueue | kimi | PASS |
| 323 | jobs_status | kimi | PASS |
| 324 | jobs_list | kimi | PASS |
| 325 | jobs_enqueue | kimi | PASS |
| 326 | jobs_enqueue | kimi | PASS |
| 327 | projects_list | kimi | PASS |
| 328 | projects_create | kimi | SKIP(unsupported:HOST_ERROR) |
| 329 | projects_update | kimi | SKIP(missing slots: containerId) |
| 330 | projects_chats | kimi | SKIP(missing slots: containerId) |
| 331 | projects_move_chat | kimi | SKIP(missing slots: containerId) |
| 332 | projects_move_chat | kimi | SKIP(missing slots: containerId) |
| 333 | projects_delete | kimi | SKIP(missing slots: containerId) |
| 334 | chats_create | kimi | PASS |
| 335 | jobs_enqueue | kimi | FAIL(HOST_ERROR:conversation still present after delete: pd255244-ee6e-4907-8449-c3fd1b06c8fb) |
| 336 | chats_delete | kimi | FAIL(HOST_ERROR:conversation still present after delete: paeba1ea-8a8f-434f-95cb-d7b4daab3831) |
| 337 | chats_create | kimi | PASS |
| 338 | jobs_enqueue | kimi | FAIL(ok:0 failed:1 HOST_ERROR) |
| 339 | chat_cache_delete | kimi | PASS |
| 340 | platforms_list | zai | PASS |
| 341 | tabs_ensure | zai | PASS |
| 342 | platforms_status | zai | PASS |
| 343 | platforms_capabilities | zai | PASS |
| 344 | chats_list | zai | PASS |
| 345 | chats_create | zai | FAIL(HOST_ERROR:Z.ai chatId timeout) |
| 346 | chats_send | zai | FAIL(missing slots: chatId) |
| 347 | chats_rename | zai | FAIL(missing slots: chatId) |
| 348 | chat_ask | zai | FAIL(missing slots: chatId) |
| 349 | chats_get | zai | FAIL(missing slots: chatId) |
| 350 | chat_outline | zai | FAIL(missing slots: chatId) |
| 351 | chat_read | zai | FAIL(missing slots: chatId) |
| 352 | chats_export | zai | FAIL(missing slots: chatId) |
| 353 | chat_cache_sync | zai | FAIL(missing slots: chatId) |
| 354 | chat_cache_read | zai | FAIL(missing slots: cacheId) |
| 355 | chat_cache_append | zai | FAIL(missing slots: cacheId) |
| 356 | chat_cache_update_block | zai | FAIL(missing slots: cacheId) |
| 357 | chats_search | zai | FAIL(missing slots: chatId) |
| 358 | tabs_search | zai | PASS |
| 359 | jobs_enqueue | zai | FAIL(missing slots: chatId) |
| 360 | jobs_status | zai | PASS |
| 361 | jobs_list | zai | PASS |
| 362 | jobs_enqueue | zai | FAIL(missing slots: chatId) |
| 363 | jobs_enqueue | zai | FAIL(missing slots: chatId) |
| 364 | projects_list | zai | PASS |
| 365 | projects_create | zai | PASS |
| 366 | projects_update | zai | PASS |
| 367 | projects_chats | zai | PASS |
| 368 | projects_move_chat | zai | SKIP(missing slots: chatId) |
| 369 | projects_move_chat | zai | SKIP(missing slots: chatId) |
| 370 | projects_delete | zai | PASS |
| 371 | chats_create | zai | FAIL(HOST_ERROR:Z.ai chatId timeout) |
| 372 | jobs_enqueue | zai | FAIL(missing slots: chatId2) |
| 373 | chats_delete | zai | FAIL(missing slots: chatId) |
| 374 | chats_create | zai | FAIL(HOST_ERROR:Z.ai chatId timeout) |
| 375 | jobs_enqueue | zai | FAIL(missing slots: chatId3) |
| 376 | chat_cache_delete | zai | SKIP(missing slots: cacheId) |
| 377 | platforms_list | minimax | PASS |
| 378 | tabs_ensure | minimax | PASS |
| 379 | platforms_status | minimax | PASS |
| 380 | platforms_capabilities | minimax | PASS |
| 381 | chats_list | minimax | PASS |
| 382 | chats_create | minimax | PASS |
| 383 | chats_send | minimax | FAIL(HOST_ERROR:MiniMax idle timeout) |
| 384 | chats_rename | minimax | FAIL(HOST_ERROR:MiniMax rename unavailable for: 471404404224132) |
| 385 | chat_ask | minimax | FAIL(TIMEOUT:chat_ask wait timed out) |
| 386 | chats_get | minimax | PASS |
| 387 | chat_outline | minimax | PASS |
| 388 | chat_read | minimax | PASS |
| 389 | chats_export | minimax | PASS |
| 390 | chat_cache_sync | minimax | PASS |
| 391 | chat_cache_read | minimax | PASS |
| 392 | chat_cache_append | minimax | PASS |
| 393 | chat_cache_update_block | minimax | PASS |
| 394 | chats_search | minimax | PASS |
| 395 | tabs_search | minimax | PASS |
| 396 | jobs_enqueue | minimax | PASS |
| 397 | jobs_status | minimax | PASS |
| 398 | jobs_list | minimax | PASS |
| 399 | jobs_enqueue | minimax | PASS |
| 400 | jobs_enqueue | minimax | PASS |
| 401 | projects_list | minimax | PASS |
| 402 | projects_create | minimax | SKIP(unsupported:HOST_ERROR) |
| 403 | projects_update | minimax | SKIP(missing slots: containerId) |
| 404 | projects_chats | minimax | SKIP(missing slots: containerId) |
| 405 | projects_move_chat | minimax | SKIP(missing slots: containerId) |
| 406 | projects_move_chat | minimax | SKIP(missing slots: containerId) |
| 407 | projects_delete | minimax | SKIP(missing slots: containerId) |
| 408 | chats_create | minimax | PASS |
| 409 | jobs_enqueue | minimax | PASS |
| 410 | chats_delete | minimax | PASS |
| 411 | chats_create | minimax | PASS |
| 412 | jobs_enqueue | minimax | PASS |
| 413 | chat_cache_delete | minimax | PASS |
| 414 | platforms_list | janitorai | PASS |
| 415 | tabs_ensure | janitorai | PASS |
| 416 | platforms_status | janitorai | PASS |
| 417 | platforms_capabilities | janitorai | PASS |
| 418 | chats_list | janitorai | FAIL(UNAUTHORIZED:list 401) |
| 419 | chats_create | janitorai | FAIL(HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 420 | chats_send | janitorai | FAIL(missing slots: chatId) |
| 421 | chats_rename | janitorai | FAIL(missing slots: chatId) |
| 422 | chat_ask | janitorai | FAIL(missing slots: chatId) |
| 423 | chats_get | janitorai | FAIL(missing slots: chatId) |
| 424 | chat_outline | janitorai | FAIL(missing slots: chatId) |
| 425 | chat_read | janitorai | FAIL(missing slots: chatId) |
| 426 | chats_export | janitorai | FAIL(missing slots: chatId) |
| 427 | chat_cache_sync | janitorai | FAIL(missing slots: chatId) |
| 428 | chat_cache_read | janitorai | FAIL(missing slots: cacheId) |
| 429 | chat_cache_append | janitorai | FAIL(missing slots: cacheId) |
| 430 | chat_cache_update_block | janitorai | FAIL(missing slots: cacheId) |
| 431 | chats_search | janitorai | FAIL(missing slots: chatId) |
| 432 | tabs_search | janitorai | PASS |
| 433 | jobs_enqueue | janitorai | FAIL(missing slots: chatId) |
| 434 | jobs_status | janitorai | PASS |
| 435 | jobs_list | janitorai | PASS |
| 436 | jobs_enqueue | janitorai | FAIL(missing slots: chatId) |
| 437 | jobs_enqueue | janitorai | FAIL(missing slots: chatId) |
| 438 | projects_list | janitorai | PASS |
| 439 | projects_create | janitorai | SKIP(unsupported:HOST_ERROR) |
| 440 | projects_update | janitorai | SKIP(missing slots: containerId) |
| 441 | projects_chats | janitorai | SKIP(missing slots: containerId) |
| 442 | projects_move_chat | janitorai | SKIP(missing slots: chatId,containerId) |
| 443 | projects_move_chat | janitorai | SKIP(missing slots: chatId,containerId) |
| 444 | projects_delete | janitorai | SKIP(missing slots: containerId) |
| 445 | chats_create | janitorai | FAIL(HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 446 | jobs_enqueue | janitorai | FAIL(missing slots: chatId2) |
| 447 | chats_delete | janitorai | FAIL(missing slots: chatId) |
| 448 | chats_create | janitorai | FAIL(HOST_ERROR:composer not found — open a character chat on JanitorAI before create (tabs.ensure alone is not enough)) |
| 449 | jobs_enqueue | janitorai | FAIL(missing slots: chatId3) |
| 450 | chat_cache_delete | janitorai | SKIP(missing slots: cacheId) |
| 451 | jobs_enqueue | perplexity | PASS |
| 452 | jobs_cancel | perplexity | PASS |
