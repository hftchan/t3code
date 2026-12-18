# Audit: does compacting the current token level do what is hoped? (2026-12-18)

Scope: read-only analysis of apps/server and the client context meter. Branch `usage-calibration-wire`. No compaction bug was found that needed a code change. Items that could not be verified without a live Codex or a real compaction are marked UNVERIFIED.

## Names in the request that do not exist

- `compact-full-native-session`: not present anywhere in this tree (`git grep` over apps/packages/docs).
- `agentContextBudget.json` (`apps/server/src/provider/agentContextBudget.json`): a size budget for T3's own agent prompt text, enforced by `AgentContextBudget.test.ts:107,355`. It has nothing to do with the token meter or compaction.
- `database-compaction` (`packages/client-runtime/src/state/server.ts:1363`): SQLite space reclaim (`DatabaseMaintenance.ts`), unrelated to conversation context.

The real compaction machinery is below.

## What triggers a compaction

| Trigger | Provider | Evidence |
| --- | --- | --- |
| User sends `/compact` | Claude, Codex | `docs/user/composer.md:174`; Claude `ClaudeAdapter.ts:16864`, `:17327`; Codex `CodexAdapter.ts:8513` |
| Provider auto-compact near the window | Claude: window minus 33,000 (`ClaudeAdapter.ts:364`, `:375-378`), or the instance's "Auto-compact after" 100k-1M setting (`docs/user/providers-claude.md:31`). Codex: its own `model_auto_compact_token_limit` | `CodexAdapter.ts:1793-1810` |
| Idle compaction, "before cache expires" | Claude only, context >= 200,000 (`IdleCompaction.ts:9,102`; `claudeCompaction.ts` `COMPACTION_SUGGESTION_MIN_TOKENS`), started 2 min before the prompt cache expires (`IdleCompaction.ts:12,108`); never compacts a thread whose last user message was `/compact` (`:64`) | `IdleCompactionService.ts:25,134-153` |
| Idle compaction, "when you return" | Claude: a Compact chip appears after the cache expires | `docs/user/providers-claude.md:35`, `claudeCompaction.ts` resume question |
| Background (prepared) compaction | Claude: a fork of the session summarises at 65% of the auto-compact threshold (`BackgroundCompaction.ts:18,52-60`), applied later if the session did not move on (`invalidatesBackgroundCompaction`, `:64-120`). Codex: native `features.async_compaction`, 65% (`CodexAdapter.ts:1760`), or 85% when the config leaves the limit unset (`:1769-1771`) | Labs setting; docs say each summary counts toward Claude usage (`docs/user/providers-claude.md:32`) |
| Scheduled task continuing the same thread | Claude | `docs/user/providers-claude.md:38` |

## What the token meter shows before and after

Meter source: `deriveLatestContextWindowSnapshot` (`packages/client-runtime/src/state/contextWindow.ts:148-230`).

Before compaction the meter shows the size of the LAST request's context, not cumulative spend:
- Claude: `usedTokens = input + cache_creation + cache_read + output` of the last message (`ClaudeAdapter.ts:418-427`, via `claudeMessageInputTokens` `:386-395`; an advisor `iterations` sample is used so the total is not counted twice, `:410`).
- Codex: `usedTokens = tokenUsage.last.totalTokens` from `thread/tokenUsage/updated` (`CodexAdapter.ts:360-372`, notification handler `:6001-6040`).

After compaction:
- Claude: on `compact_boundary` the adapter clears the stored stream usage (`ClaudeAdapter.ts:13122`) and, if the CLI reports `compact_metadata.post_tokens`, emits that as the new `usedTokens` (`:13127-13135`) and writes `beforeTokenCount` / `afterTokenCount` on the compaction item (`:13143-13148`). The next real request then overwrites it with measured usage. Tests assert 1500 -> 400 and 3000 -> 600 (`ClaudeAdapter.test.ts:5972-5977`, `:6060-6067`).
- The client prefers a completed compaction's `afterTokenCount` when the compaction is newer than the last usage report (`contextWindow.ts:156-176`), so the meter drops immediately, and it hides rather than shows stale pre-compaction usage if the count is missing. That is intended and tested (`apps/web/src/lib/contextWindow.test.ts:68-71`).
- Codex: the compaction item is emitted with status only; no `beforeTokenCount` / `afterTokenCount` is set (`CodexAdapter.ts:6355-6401`). So after a Codex compaction that finishes after the last usage report, `compactionSnapshot` returns null (`contextWindow.ts:158-162`) and the meter is blank until Codex sends the next `thread/tokenUsage/updated`. It does not show a stale high number, and it does not show the lower number early. UNVERIFIED whether Codex emits a post-compaction `tokenUsage` update before `item/completed` (in which case the meter drops at once); `apps/server/src/provider/Drivers/codexUsage.ts:343-344` documents a rollout "post-compaction marker whose total is the new context size", which suggests it does.

Answer: yes, the displayed level drops for Claude immediately when the CLI reports `post_tokens`, and for Codex only once its next usage report arrives (blank in between). Not measured on a live compaction: the local data has zero `compact_boundary` / `isCompactSummary` lines (searched all 7 transcripts under `~/.claude/projects`).

Minor inaccuracy to know about: Claude's `post_tokens` is the CLI's estimate of the summary, and the first real request after it also carries the system prompt, tools and the new user message, so the next measured level is usually higher than the number shown right after compaction.

## Does the usage scan double count post-compaction replays?

No, for Claude, by construction; UNVERIFIED on real data for Codex.

- Claude: `parseClaudeRecord` sets `dedupeKey = messageId:requestId` (`apps/server/src/provider/Drivers/claudeUsage.ts:81-82`). `UsageAccumulator.add` keeps one record per key across ALL files and merges copies with max per channel (`apps/server/src/usage/usageAggregation.ts:446-461`). A background-compaction fork (`CLAUDE_COMPACTION_TITLE`, `claudePreparedCompaction.ts:13`) and any resumed session copy history with the same message ids, so replays collapse. The summary request itself has its own message id and is counted once, which is correct because it was billed.
- Local check: in the real transcripts, 333 assistant usage lines collapse to 177 unique `id:requestId` keys (streaming repeats of the same message, up to 4 lines each), and no key occurs in more than one file, so cross-file replay could not be exercised locally.
- Codex: forks copy parent history in a burst; `isForkCopy` drops usage lines within 1000 ms of each other after a forked `session_meta` (`apps/server/src/provider/Drivers/codexUsage.ts:183`, `:197-199`). This is a timing heuristic: a fork whose copied burst has a gap over 1 s would be counted again. UNVERIFIED, no Codex rollouts exist on this machine. Request-ledger records with `response_id` are deduped by `["codex", sessionId, responseId]` (`codexUsage.ts:282`), and post-compaction zero-component `last` counters are skipped (`codexUsage.ts:343-349`).

## Does compaction change quota consumption?

Yes: it spends quota now to save quota later. It is never free.

- A compaction is one extra full-context model request plus a summary output, and the next turn must write the new, smaller context into the prompt cache. The adapter knows this: the turn result omits compaction work that only the process ledger records (`ClaudeTurnTokenUsage.ts:209`), and the docs state background summaries count toward usage even if never applied (`docs/user/providers-claude.md:32`).
- Estimate from the local rate table (`usage-model-rates.json`, `claude-sonnet-5-5`: cache read 1e-7, 1h cache write 4e-6, output 1e-5 per token; all local cache writes are 1h, `ephemeral_1h_input_tokens` equals `cache_creation_input_tokens` in every line). Compacting a 200k context while the cache is warm costs about 200k x 1e-7 = $0.02 (read) + 8k x 1e-5 = $0.08 (summary) + 8k x 4e-6 = $0.03 (re-cache) = about $0.13 API-equivalent, then saves about 192k x 1e-7 = $0.019 per later turn, so it pays back after roughly 7 turns. Compacting after the cache expired reads the whole context uncached (200k x 4e-6 = $0.80) so the same compaction costs about $0.9 and pays back after roughly 45 turns. This is why idle compaction is timed to run before the cache expires (`IdleCompaction.ts:5-12`). These are estimates from list prices, not measured quota percent; the plan's quota weighting is unknown.
- The percent-of-limit effect cannot be read off the 5-minute limit history yet: it holds 2 Claude weekly changes and no compaction events.

## Bugs found

None in compaction. No code changed for part C.

## Recommendations

1. Set `beforeTokenCount` / `afterTokenCount` on Codex compaction items when the post-compaction `thread/tokenUsage/updated` arrives, so the meter is not blank until the next request (`CodexAdapter.ts:6355`).
2. Record compaction events with the limit sample at the time (extend `usage-limit-history.jsonl` or log compaction timestamps) so the quota cost of a compaction can be measured instead of estimated.
3. Keep idle compaction before cache expiry; compacting after expiry costs about 6x more by the estimate above and rarely pays back.
4. Verify the Codex fork-copy heuristic and the Codex meter behaviour on a machine with real Codex rollouts.
