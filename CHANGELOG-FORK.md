# Fork changelog (`hftchan/t3code`)

Newest first. Each section is self-contained so another model can audit it without the conversation.

## 2026-12-18

### System and operations changes (mini PC and G14)

See `docs/SYSTEM-TECHNIQUES-2026-12-18.md` for the full list with reasons and verification. Summary: hourly usage-history gap fill from the G14 (`usage-sync-g14.timer`), sleep targets masked and `keepAwakeWhileAgentsWork=false` on the headless server, Syncthing ordered after network/Tailscale/NordVPN, nightly git bundle of the Gemini Web bridge into the synced `backups` folder, Tailscale-only key-only OpenSSH on the G14, G14 T3 autostart task. Unfixed audit findings are listed in section 4 of that file.

### Usage calibration wiring, accuracy audit, compaction audit (branch `usage-calibration-wire`)

Base: `t3/unified-2026-12-18` (contains G14 WIP commit `e2674a7ad6`, which added the Codex efficiency RPC; it is kept, not reverted). Commits on top: `4a3f3ffc15` (pure functions), then the wiring and fix commits listed under Verification.

#### A. Delta-based quota calibration, wired end to end

Why: the quota rate (tokens or API dollars per 1% of a limit) was computed as all usage since the window reset divided by the CURRENT used percent. That is wrong when the window was first observed mid-way (first seen at 73%) and when other machines or CLIs spend the same account's limit. The new method divides usage between the first and last 5-minute sample of the current window by the percent the limit actually moved in that span.

What changed:
- Contracts: `UsageLimitSample`, `UsageLimitSampleWindow`, `UsageLimitSamples` in `packages/contracts/src/usage.ts`; RPC `server.getUsageLimitSamples` (`WS_METHODS.serverGetUsageLimitSamples`) in `packages/contracts/src/rpc.ts`. Auth scope `AuthDiagnosticsReadScope` in `apps/server/src/auth/RpcAuthorization.ts`; instrumentation entry in `apps/server/src/observability/RpcInstrumentation.ts`.
- Server: `buildLimitSampleWindows` and `readLimitSamples` in `apps/server/src/usage/limitHistory.ts` read `usage-limit-history.jsonl`, keep the last 8 days of `session` and `weekly` rows, group by instance + driver + window, drop torn/NUL lines, and downsample (keep a row when the percent changed, resetsAt moved by more than 60 s, or 30 min passed since the last kept row; always keep the last row). Handler in `apps/server/src/ws.ts` (`serverGetUsageLimitSamples`), returns `UsageReadError` only if the effect fails (a missing file is an empty answer).
- Client runtime: atom `usageLimitSamples` in `packages/client-runtime/src/state/server.ts` (60 s stale, 5 min refresh).
- Web: `weeklyQuotaRates(pools, hourly, limitSamples)` in `apps/web/src/components/usage/usageQuotaRates.ts` prefers `quotaRateFromSamples` (needs at least `QUOTA_MIN_USED_PERCENT` = 3 points of movement inside the current window) and otherwise falls back to the old cumulative rate. Every rate now carries `method: "samples" | "cumulative" | "observed"` (`observed` is the server's Codex efficiency rate set in `UsagePage.tsx`), plus `sampleCount` and `spanMs` for `samples`. The Usage page provider caption has a native `title` tooltip naming the method. New `SessionWeeklyConversionPanel.tsx` shows "1% of a 5h session = X% of weekly · n samples / span" for Claude and Codex, hidden until the session series gained at least 10 points over the compared span. `driverSessionWeeklyConversion` pairs session and weekly series of the same instance.
- Shared: `sessionWeeklyConversion` (returns ratio, gains, samples, span) added beside `weeklyPercentPerSessionPercent` in `packages/shared/src/usageQuota.ts`; the latter delegates to it.
- Mobile `usageChartData` is untouched (its tests still pass).

#### B. Accuracy audit of Claude and Codex usage

Method: recounted `~/.claude/projects/**/*.jsonl` independently in Python (dedupe assistant lines by `message.id:requestId`, max per token channel, bucket days in `Asia/Shanghai`, price with `usage-model-rates.json` including the 1-hour cache-write rate) and compared with the server's cached summary (`usage-summary-cache-v1.json`, read at 2026-12-18T10:56:48Z; recount cut at that instant).

Result: zero discrepancy. 2026-12-17 haiku-5-5: in 10 / cache read 249,862 / cache write 70,017 / out 1,915, $0.017461 both; sonnet-5-5: in 10 / 178,149 / 121,553 / 2,560, $0.529647 both. 2026-12-18 (to the cut) sonnet-5-5: in 80 / 2,260,349 / 131,700 / 11,741, $0.870405 both. Counting every transcript line without dedupe would give about 1.7-2.1x (e.g. 12-17 haiku cache read 434,119 vs 249,862), so dedupe is essential and works. Subagent files under `<session>/subagents/` are included. Codex could not be recounted: this machine has no `~/.codex/sessions` or `archived_sessions`.

Bug fixed (with test): `percentGained` (`packages/shared/src/usageQuota.ts`) ignored every drop, so the first reading after a real 5-hour session reset was lost, undercounting session gain and overstating the weekly-per-session ratio. A drop with a resetsAt change over 60 s now counts the new reading as gained; a drop inside one window (provider correction) still counts as nothing.

Uncertain, not changed:
1. Provider percents are integers (all 271 weekly and 270 session Claude rows and all Codex rows are whole numbers), so a rate measured over the 3-point minimum can be off by up to about 33%; a higher floor (5-10) would be steadier.
2. Quota is shared with claude.ai chat, other machines and other CLIs; none of that is in local transcripts, so the weekly percent can legitimately move without local usage. The sample method only reduces, not removes, this.
3. Claude server tool use (`web_search_requests`) is not priced although the rate table has `search_context_cost_per_query`; zero requests in local data.
4. Codex fork-copy suppression relies on a 1000 ms gap heuristic (`codexUsage.ts:183`); unverifiable here.
5. `usage-limit-history.jsonl` contains one 1,520-byte NUL-padded line (line 651, a torn append); every reader skips unparsable lines, so it is harmless.


#### C. Compaction audit

See `docs/audit-compaction-2026-12-18.md`. Summary: triggers are `/compact`, provider auto-compact, Claude idle compaction (>= 200k, before cache expiry), and background/async compaction (65%/85%). Claude's meter drops via `compact_metadata.post_tokens`; Codex's compaction item has no token counts, so its meter is blank until the next usage report. The scan does not double count replays for Claude (global `id:requestId` dedupe). Compaction costs quota immediately and pays back after about 7 turns warm (estimate). `compact-full-native-session` does not exist; `agentContextBudget.json` and `database-compaction` are unrelated. No bug found; nothing changed.

#### Verification

Run from the worktree root:
`./node_modules/.bin/vp test run packages/shared/src/usageQuota.test.ts apps/web/src/components/usage apps/server/src/usage/limitHistory.test.ts apps/mobile-nitro/src/features/usage/usageChartData.test.ts`
Type checks: `cd apps/server && ../../node_modules/.bin/effect-tsgo tsc --noEmit -p tsconfig.json` and the same in `apps/web` (needs workspace `node_modules/@t3tools/*` linked to the worktree's own packages, not the main checkout's). Not verified: the Usage page in a browser, and the RPC against a running server (build and restart are done by the lead).
