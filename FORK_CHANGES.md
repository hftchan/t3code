# T3 Code Fork Changes (`hftchan/t3code`)

This document tracks all custom changes on top of upstream `pingdotgg/t3code` (`origin/main`), so future upstream merges stay clean and our custom behavior is easy to verify.

- **Fork repo:** https://github.com/hftchan/t3code
- **Active fork branch:** `usage-tracking`
- **Base commit:** `efbd62a7` (`pingdotgg/t3code` `main`)
- **Upstream sync:** Automated daily at `09:00` local time via T3 scheduled task (`scheduled-task:3fa6a9a6-ad64-41ac-85c2-80b59e439b78`), with dirty-tree, conflict-abort, and unit-test rollback guards.

---

## Summary of Custom Features

### 1. 5-Minute Usage Limit History Recorder (Server)

- **Files:**
  - `apps/server/src/usage/limitHistory.ts`
  - `apps/server/src/usage/limitHistory.test.ts`
  - `apps/server/src/server.ts`
- **What it does:**
  - Samples provider `session` and `weekly` limit windows every 5 minutes (`LIMIT_HISTORY_INTERVAL = Duration.minutes(5)`) and appends JSONL rows to `usage-limit-history.jsonl` in the user data directory.
  - Excludes deprecated `fyb-*` Gemini Web bridge windows.
  - Deduplicates identical `(driver, windowId, usedPercent, resetsAt)` readings per tick so multiple instances pointing to the same account (e.g. `claude` and `claudeAgent`) do not double-log, while keeping distinct model-group pools (e.g. Antigravity `3p-weekly` vs `gemini-weekly`) separate.

### 2. 7-Day Hourly Usage Window Support (Server)

- **File:** `apps/server/src/usage/UsageService.ts`
- **What it does:**
  - Raised `MAX_HOURLY_WINDOW_MS` from 24 hours to 7 days so the web Usage tab can query 7 days of hourly buckets to calibrate weekly quota rates and power the **Since reset** view.

### 3. Weekly Quota Calibration & Cost-Weighted Usage Metric (Shared + Web)

- **Files:**
  - `packages/shared/src/usageQuota.ts` & `usageQuota.test.ts`
  - `apps/web/src/components/usage/usageQuotaRates.ts` & `usageQuotaRates.test.ts`
  - `apps/web/src/components/usage/UsagePage.tsx`
  - `apps/web/src/components/usage/UsageProviderChart.tsx` & `UsageProviderChart.test.ts`
- **What it does:**
  - Computes each provider's `tokensPerPct` and `costPerPct` from hourly usage since its weekly reset (`resetsAt - windowDurationMins`), requiring at least `QUOTA_MIN_USED_PERCENT` (3%) used to avoid noisy rates.
  - Converts usage to `% of weekly limit` via `percentOfLimitFromUsage`, preferring API-dollar-weighted `costPerPct` (which accounts for input/output/cache/model tier) and falling back to `tokensPerPct` when pricing is unavailable.
  - For Antigravity, prefers `gemini-weekly` over `3p-weekly` when present so Gemini usage is calibrated against the Gemini weekly pool rather than the 3rd-party Claude pool.

### 4. Reset Markers & "Since Reset" Period Selector (Web)

- **Files:**
  - `apps/web/src/components/usage/usageQuotaRates.ts` (`weeklyResetMarkers`, `resetStartByProvider`, `filterUsageSinceReset`)
  - `apps/web/src/components/usage/UsageProviderChart.tsx`
  - `apps/web/src/components/usage/UsagePage.tsx`
- **What it does:**
  - Plots color-matched vertical dashed lines on `UsageProviderChart` at each provider's weekly reset boundary (keeping Antigravity's `3p` and `gemini` resets distinct).
  - Adds a **Since reset** button to the `/usage` period bar (desktop segmented toggle + compact dropdown) that filters each provider's hourly usage to only what was consumed since its most recent weekly reset, aligned to the rolling hourly bucket timestamps.

### 5. Render-Loop Fix in `useUsage` (Web)

- **File:** `apps/web/src/state/usage.ts`
- **What it does:**
  - Keyed `useUsage`'s render-time state sync (`derived` and `lastAnswered`) by serialized value keys (`windowKey`, `selectionKey`, `hiddenKey`) instead of raw object/`Set` identity, preventing React error #301 ("Too many re-renders") when callers pass freshly constructed `UsageSummaryInput` or `Set` instances.

### 6. Composer Usage Meter & Provider Enhancements

- **Files:**
  - `apps/web/src/components/chat/ComposerUsageMeter.tsx`
  - `packages/shared/src/composerUsageSummary.test.ts`
  - `apps/web/src/components/chat/ChatComposer.tsx`
  - `apps/web/src/components/ChatView.tsx`
  - `apps/server/src/usage/geminiWebUsage.ts` & `geminiWebUsage.test.ts`
  - `apps/server/src/claudeModelOptions.ts`, `ClaudeAdapterV2.ts`, `packages/provider-acp-registry/src/server/*`

### 7. Live Orchestrator Policy, Cost/Perf Break-Even & Anti-Sabotage Enforcement

- **Files:**
  - `packages/provider-core/src/server/runtimeInstructions.ts` & `runtimeInstructions.test.ts`
  - `packages/provider-core/src/server/orchestrationInstructions.ts` & `orchestrationInstructions.test.ts`
  - `packages/provider-core/src/server/ProviderAdapter.ts`
  - `packages/provider-acp/src/server/adapter.ts`
  - `apps/server/src/orchestration-v2/ProviderSessionManager.ts`
  - `apps/server/src/orchestration-v2/Adapters/AntigravityAdapterV2.ts`
  - `apps/server/src/orchestration-v2/Adapters/ClaudeAdapterV2.ts`
  - `apps/server/src/orchestration-v2/Adapters/CodexAdapterV2.ts`
  - `apps/server/src/provider/CodexDeveloperInstructions.ts`
  - `apps/server/src/mcp/toolkits/orchestrator/tools.ts` & `apps/server/src/provider/agentContextBudget.json`
- **What it does:**
  - Reads `orchestratorEnabled` and `orchestratorSubagentTarget` live per turn in `ProviderSessionManager` and injects `<t3_orchestrator_mode>` across ACP (Antigravity/Neon), Claude, and Codex without restarting sessions when toggling `Orch ON/OFF` or changing the sub-bot.
  - Removes the contradictory `"Ordinary coding tasks need no T3 tools."` / mandatory `orchestrator_capabilities` friction when `Orch ON` is active with a cheaper cross-tier sub-bot.
  - Enforces the **Parent = Brain, Sub-bot = Mechanical Hands** split: parent keeps 100% of ideas, architecture, ML/LLM design, and verification, while aggressively delegating mechanical writes (>=40 lines), multi-file edits, heavy shell loops, sandbox-blocked external commands, and parallel slices via `delegate_task` (`mode: "async"`, omit `target`).
  - Applies a **cost/performance break-even guard**: same-tier parents (e.g. Haiku → Haiku) stay direct for single sequential work and only delegate for parallel fan-out or `worktree` isolation; delegated children automatically receive a **Faithful Executor** directive instead of recursive delegation instructions.
  - Adds a ~35-token per-turn `<t3_orch_reminder>` on cross-tier ACP threads so long sessions never lose delegation compliance to context decay, plus a system-prompt anchor in `AntigravityAdapterV2`.

---

## Verification Commands

Run these after any edit or upstream merge:

```powershell
# Unit tests for custom usage/quota/limit modules (22 tests)
.\node_modules\.bin\vp.cmd test run `
  packages/shared/src/usageQuota.test.ts `
  apps/web/src/components/usage/usageQuotaRates.test.ts `
  apps/web/src/components/usage/UsageProviderChart.test.ts `
  apps/server/src/usage/limitHistory.test.ts

# Rebuild server bundle
Set-Location apps/server; ..\..\node_modules\.bin\vp.cmd pack

# Rebuild web bundle
Set-Location apps/web; ..\..\node_modules\.bin\vp.cmd run build
```

---

## Known Notes

- `apps/server/src/usage/UsageService.test.ts` has 1 pre-existing Windows-only `EPERM` rename failure (`keeps a newer cached read when a slower scan of another window finishes later`) due to Windows refusing rename over an open file handle.
- `usage-limit-history.jsonl` is currently append-only; future work can read it back to plot historical `usedPercent` curves directly.
