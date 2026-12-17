import {
  isOrchestrationV2WorkActive,
  type ModelSelection,
  type OrchestrationV2Subagent,
  type ProviderDriverKind,
  type ProviderInstanceId,
  type ServerProvider,
  type ServerProviderUsageWindow,
  type UsageLimitSourceSnapshots,
} from "@t3tools/contracts";
import { remainingPercent } from "@t3tools/shared/usageLimits";
import { type M, mSource, msg } from "gt-react";

import { resolveThreadDetailsLimits } from "./ThreadDetailsUsage.logic";

export type OrchestrationHealth = "ok" | "warn" | "error";
/** "info" is cost advice: shown in the checklist but never changes the badge. */
export type OrchestrationCheckStatus = OrchestrationHealth | "info";

export interface OrchestrationCheckItem {
  readonly status: OrchestrationCheckStatus;
  readonly label: string;
}

export interface OrchestrationStatusSummary {
  readonly health: OrchestrationHealth;
  readonly badgeLabel: string;
  readonly orchestratorLabel: string;
  readonly workersLabel: string;
  readonly hasWorkers: boolean;
  readonly activeWorkerCount: number;
  readonly hasWorktreeWorker: boolean;
  readonly checks: readonly OrchestrationCheckItem[];
}

export interface DeriveOrchestrationStatusInput {
  readonly orchestratorInstanceId: ProviderInstanceId | null;
  readonly orchestratorProvider: ProviderDriverKind | null;
  readonly orchestratorModel: string | null;
  readonly orchestratorSelection: ModelSelection | null | undefined;
  readonly subagents: readonly OrchestrationV2Subagent[];
  readonly childWorktreeByThreadId: ReadonlyMap<string, string>;
  readonly providers: readonly ServerProvider[];
  readonly sources: UsageLimitSourceSnapshots;
  readonly nowMs: number;
  readonly orchestratorEnabled?: boolean;
  readonly orchestratorSubagentTarget?: string;
}

export interface SubagentOption {
  readonly value: string;
  readonly providerInstanceId: ProviderInstanceId;
  readonly providerLabel: string;
  readonly model: string;
  readonly label: string;
}

export function listSubagentOptions(
  providers: readonly ServerProvider[],
  m: M = mSource,
): readonly SubagentOption[] {
  const out: SubagentOption[] = [];
  for (const provider of providers) {
    if (!provider.enabled || provider.status !== "ready") continue;
    const providerLabel = provider.displayName?.trim() || String(provider.instanceId);
    for (const model of provider.models ?? []) {
      const slug = model.slug?.trim();
      if (!slug) continue;
      const short = formatShortModelName(slug, m);
      out.push({
        value: `${provider.instanceId}|${slug}`,
        providerInstanceId: provider.instanceId,
        providerLabel,
        model: slug,
        label: short === slug ? model.name?.trim() || slug : short,
      });
    }
  }
  return out;
}

export function parseSubagentTarget(
  raw: string | undefined,
  m: M = mSource,
): {
  readonly providerInstanceId: string;
  readonly model: string;
  readonly shortModel: string;
} | null {
  const trimmed = (raw ?? "").trim();
  const sep = trimmed.indexOf("|");
  if (sep <= 0 || sep >= trimmed.length - 1) return null;
  const providerInstanceId = trimmed.slice(0, sep).trim();
  const model = trimmed.slice(sep + 1).trim();
  if (!providerInstanceId || !model) return null;
  return {
    providerInstanceId,
    model,
    shortModel: formatShortModelName(model, m),
  };
}

function extractEffort(selection: ModelSelection | null | undefined): string | null {
  const options = selection?.options;
  if (!options) return null;
  for (const option of options) {
    if (
      option.id === "thought_level" ||
      option.id === "reasoning_effort" ||
      option.id === "effort" ||
      option.id === "thinking"
    ) {
      return String(option.value).trim().toLowerCase() || null;
    }
  }
  return null;
}

function formatEffortShort(effort: string | null, m: M = mSource): string | null {
  if (!effort) return null;
  switch (effort) {
    case "low":
      return m(msg("Low"));
    case "medium":
    case "med":
      return m(msg("Med"));
    case "high":
      return m(msg("High"));
    case "xhigh":
    case "max":
      return m(msg("Extra"));
    default:
      return effort.charAt(0).toUpperCase() + effort.slice(1);
  }
}

function formatShortModelName(model: string | null | undefined, m: M = mSource): string {
  const raw = (model ?? "").trim();
  if (!raw) return m(msg("Unknown"));
  const lower = raw.toLowerCase();
  if (lower.includes("gemini-4-neon") || lower === "neon") return m(msg("Neon"));
  if (lower.includes("gemini-4-hydrogen")) return m(msg("Hydrogen"));
  if (lower.includes("gemini-4-carbon")) return m(msg("Carbon"));
  if (lower.includes("gemini-4-argon")) return m(msg("Argon"));
  if (lower.includes("claude-sonnet-5-5")) return m(msg("Claude Sonnet 5.5"));
  if (lower.includes("claude-opus-5-5")) return m(msg("Claude Opus 5.5"));
  if (lower.includes("claude-haiku-5-5")) return m(msg("Claude Haiku 5.5"));
  if (lower.includes("claude-sonnet-4-6")) return m(msg("Claude Sonnet 4.6"));
  if (lower.includes("claude-opus-4-6")) return m(msg("Claude Opus 4.6"));
  if (lower.includes("claude-sonnet")) return m(msg("Claude Sonnet"));
  if (lower.includes("claude-opus")) return m(msg("Claude Opus"));
  if (lower.includes("claude-haiku")) return m(msg("Claude Haiku"));
  if (lower.startsWith("gpt-")) return raw.toUpperCase();
  return raw;
}

function worstHealth(a: OrchestrationHealth, b: OrchestrationCheckStatus): OrchestrationHealth {
  if (a === "error" || b === "error") return "error";
  if (a === "warn" || b === "warn") return "warn";
  return "ok";
}

function isClaudeDriver(driver: ProviderDriverKind | null | undefined): boolean {
  return driver === "claudeAgent";
}

/**
 * Antigravity meters Gemini and "Claude and GPT models" as separate groups and tags neither
 * window with modelIds, so match the group by its id/label instead of taking the first window.
 */
function antigravityGroupMatches(window: ServerProviderUsageWindow, model: string | null): boolean {
  if (!model) return true;
  const isGeminiWindow = /gemini/i.test(`${window.id} ${window.label}`);
  const isGeminiModel = /gemini/i.test(model);
  return isGeminiWindow === isGeminiModel;
}

function windowAppliesToModel(
  window: ServerProviderUsageWindow,
  driver: ProviderDriverKind | null | undefined,
  model: string | null,
): boolean {
  if (window.modelIds !== undefined) {
    return model !== null && window.modelIds.includes(model);
  }
  if (driver === "antigravity") return antigravityGroupMatches(window, model);
  return true;
}

/** A window whose reset time has passed has refilled; its stored usedPercent is stale. */
function windowHasReset(window: ServerProviderUsageWindow, nowMs: number): boolean {
  if (!window.resetsAt) return false;
  const at = Date.parse(window.resetsAt);
  return Number.isFinite(at) && at <= nowMs;
}

export function weeklyRemainingForInstance(
  instanceId: ProviderInstanceId,
  model: string | null,
  providers: readonly ServerProvider[],
  sources: UsageLimitSourceSnapshots,
  nowMs: number,
): number | null {
  const resolved = resolveThreadDetailsLimits(instanceId, model, providers, sources, nowMs);
  if (resolved === null) return null;
  if (resolved.kind === "instance") {
    if (resolved.limits.unavailable) return null;
    const driver = providers.find((p) => p.instanceId === instanceId)?.driver;
    const weekly = resolved.limits.windows.filter(
      (w) => w.kind === "weekly" && windowAppliesToModel(w, driver, model),
    );
    if (weekly.length === 0) return null;
    // The tightest pool that applies decides whether this model can still run.
    return Math.min(...weekly.map((w) => (windowHasReset(w, nowMs) ? 100 : remainingPercent(w))));
  }
  const weekly = resolved.windows.filter((w) => w.kind === "weekly");
  if (weekly.length === 0) return null;
  return Math.min(...weekly.map((w) => w.remainingPercent));
}

export function deriveOrchestrationStatus(
  input: DeriveOrchestrationStatusInput,
  m: M = mSource,
): OrchestrationStatusSummary | null {
  if (!input.orchestratorInstanceId && !input.orchestratorModel) return null;

  const effort = extractEffort(input.orchestratorSelection);
  const effortShort = formatEffortShort(effort, m);
  const shortOrch = formatShortModelName(input.orchestratorModel, m);
  const orchestratorLabel = effortShort ? `${shortOrch} · ${effortShort}` : shortOrch;

  const checks: OrchestrationCheckItem[] = [];
  const pushCheck = (status: OrchestrationCheckStatus, label: string) => {
    checks.push({ status, label });
  };

  // 1. Orchestrator check
  const orchModelLower = (input.orchestratorModel ?? "").toLowerCase();
  const activeProviderEntry = input.providers.find(
    (p) => p.instanceId === input.orchestratorInstanceId,
  );
  if (activeProviderEntry && activeProviderEntry.status !== "ready") {
    pushCheck(
      "error",
      m(
        msg`Orchestrator provider (${{ name: activeProviderEntry.displayName ?? "" }}) is not ready`,
      ),
    );
  } else if (orchModelLower.includes("gemini-4-neon")) {
    if (effort === "high" || effort === "xhigh" || effort === "max") {
      pushCheck(
        "info",
        m(
          msg`Orchestrator: ${{ label: orchestratorLabel }} (high burn, prefer Med default or Low for routine)`,
        ),
      );
    } else {
      pushCheck(
        "ok",
        m(msg`Orchestrator: ${{ label: orchestratorLabel }} (optimal cost/intelligence)`),
      );
    }
  } else if (orchModelLower.includes("opus")) {
    pushCheck(
      "info",
      m(msg`Orchestrator: ${{ label: orchestratorLabel }} (cap Opus to 1–2 turns)`),
    );
  } else if (orchModelLower.includes("haiku")) {
    pushCheck(
      "info",
      m(msg`Orchestrator: ${{ label: orchestratorLabel }} (loops many turns, prefer Neon/Sonnet)`),
    );
  } else {
    pushCheck("ok", m(msg`Orchestrator: ${{ label: orchestratorLabel }}`));
  }

  // 2. Worker / delegation check
  const readyClaudeProvider = input.providers.find(
    (p) => isClaudeDriver(p.driver) && p.enabled && p.status === "ready",
  );
  const activeWorkers = input.subagents.filter((s) => isOrchestrationV2WorkActive(s.status));
  const activeWorkerCount = activeWorkers.length;
  const hasWorktreeWorker = input.subagents.some(
    (s) => s.childThreadId !== null && input.childWorktreeByThreadId.has(s.childThreadId),
  );

  const orchestratorEnabled = input.orchestratorEnabled !== false;
  const preferredSub = parseSubagentTarget(input.orchestratorSubagentTarget, m);

  let workersLabel: string;
  if (!orchestratorEnabled) {
    workersLabel = m(msg("Direct only (Orch OFF)"));
    pushCheck(
      "ok",
      m(msg("Orchestrator OFF: delegate_task is blocked; agent runs directly without sub-bots")),
    );
  } else if (input.subagents.length > 0) {
    const modelCounts = new Map<string, number>();
    let hasHaikuWorker = false;
    let hasOpusWorker = false;
    let crossPoolCount = 0;

    for (const sub of input.subagents) {
      const subModel = sub.executedModel ?? sub.modelSelection?.model ?? sub.model ?? null;
      const subLower = (subModel ?? "").toLowerCase();
      if (subLower.includes("haiku")) hasHaikuWorker = true;
      if (subLower.includes("opus")) hasOpusWorker = true;
      if (sub.driver !== input.orchestratorProvider) crossPoolCount += 1;

      const label = subModel
        ? formatShortModelName(subModel, m)
        : isClaudeDriver(sub.driver)
          ? m(msg("Claude"))
          : String(sub.driver);
      modelCounts.set(label, (modelCounts.get(label) ?? 0) + 1);
    }

    const sortedModels = [...modelCounts.entries()].sort((a, b) => b[1] - a[1]);
    const primaryModel = sortedModels[0]?.[0] ?? m(msg("Worker"));
    const totalCount = input.subagents.length;
    const countSuffix =
      activeWorkerCount > 0
        ? m(msg` (${{ count: activeWorkerCount }} active)`)
        : totalCount > 1
          ? ` (${totalCount})`
          : "";
    workersLabel =
      sortedModels.length > 1
        ? `${primaryModel} +${sortedModels.length - 1}${countSuffix}`
        : `${primaryModel}${countSuffix}`;

    if (hasHaikuWorker) {
      pushCheck("info", m(msg("Worker on Claude Haiku: prefer Claude Sonnet 5.5 for coding")));
    } else if (hasOpusWorker) {
      pushCheck("info", m(msg("Worker on Claude Opus: cap to 1-2 turn escalations")));
    } else if (crossPoolCount > 0) {
      pushCheck(
        "ok",
        hasWorktreeWorker
          ? m(
              msg`Workers: ${{ workers: workersLabel }} · worktree isolated (cross-pool routing active)`,
            )
          : m(msg`Workers: ${{ workers: workersLabel }} (cross-pool routing active)`),
      );
    } else if (preferredSub !== null) {
      workersLabel = m(msg`Sub-bot: ${{ bot: preferredSub.shortModel }}`);
      pushCheck(
        "ok",
        m(
          msg`Orchestrator ON: default sub-bot set to ${{ bot: preferredSub.shortModel }} (${{ provider: preferredSub.providerInstanceId }})`,
        ),
      );
    } else if (readyClaudeProvider && !isClaudeDriver(input.orchestratorProvider)) {
      pushCheck(
        "ok",
        hasWorktreeWorker
          ? m(
              msg`Workers: ${{ workers: workersLabel }} · worktree isolated (same pool; Claude Sonnet 5.5 also on standby)`,
            )
          : m(
              msg`Workers: ${{ workers: workersLabel }} (same pool; Claude Sonnet 5.5 also on standby)`,
            ),
      );
    } else {
      pushCheck(
        "ok",
        hasWorktreeWorker
          ? m(msg`Workers: ${{ workers: workersLabel }} · worktree isolated`)
          : m(msg`Workers: ${{ workers: workersLabel }}`),
      );
    }
  } else if (preferredSub !== null) {
    workersLabel = m(msg`Sub-bot: ${{ bot: preferredSub.shortModel }}`);
    pushCheck(
      "ok",
      m(
        msg`Orchestrator ON: default sub-bot set to ${{ bot: preferredSub.shortModel }} (${{ provider: preferredSub.providerInstanceId }})`,
      ),
    );
  } else if (readyClaudeProvider && !isClaudeDriver(input.orchestratorProvider)) {
    workersLabel = m(msg("Direct (Claude standby)"));
    pushCheck(
      "ok",
      m(msg("Direct mode: Claude Sonnet 5.5 on standby for heavy/worktree delegation")),
    );
  } else if (isClaudeDriver(input.orchestratorProvider)) {
    const readyAntigravity = input.providers.find(
      (p) => p.driver === "antigravity" && p.enabled && p.status === "ready",
    );
    workersLabel = readyAntigravity ? m(msg("Direct (Neon standby)")) : m(msg("Direct"));
    pushCheck(
      "ok",
      readyAntigravity
        ? m(msg("Direct mode: Neon also on standby if needed"))
        : m(msg("Direct mode (single provider)")),
    );
  } else {
    workersLabel = m(msg("Direct"));
    pushCheck("ok", m(msg("Direct mode: no secondary worker pool configured")));
  }

  // 3. Weekly quota pool check
  const orchWeekly = input.orchestratorInstanceId
    ? weeklyRemainingForInstance(
        input.orchestratorInstanceId,
        input.orchestratorModel,
        input.providers,
        input.sources,
        input.nowMs,
      )
    : null;
  // A Claude orchestrator already reports the Claude pool; a second Claude instance is the same login.
  const claudeWeekly =
    readyClaudeProvider &&
    readyClaudeProvider.instanceId !== input.orchestratorInstanceId &&
    !isClaudeDriver(input.orchestratorProvider)
      ? weeklyRemainingForInstance(
          readyClaudeProvider.instanceId,
          null,
          input.providers,
          input.sources,
          input.nowMs,
        )
      : null;

  if (orchWeekly !== null || claudeWeekly !== null) {
    const parts: string[] = [];
    if (orchWeekly !== null)
      parts.push(m(msg`${{ name: shortOrch }} ${{ left: orchWeekly }}% left`));
    if (claudeWeekly !== null) parts.push(m(msg`Claude ${{ left: claudeWeekly }}% left`));
    const joined = parts.join(" · ");
    const minLeft = Math.min(orchWeekly ?? 100, claudeWeekly ?? 100);
    if (minLeft <= 10) {
      pushCheck("error", m(msg`Weekly quota critical: ${{ pools: joined }}`));
    } else if (minLeft <= 20) {
      pushCheck("warn", m(msg`Weekly quota low: ${{ pools: joined }}`));
    } else {
      pushCheck("ok", m(msg`Weekly pools healthy: ${{ pools: joined }}`));
    }
  }

  const health: OrchestrationHealth = checks.reduce<OrchestrationHealth>(
    (acc, item) => worstHealth(acc, item.status),
    "ok",
  );

  const badgeLabel =
    health === "error"
      ? m(msg("Quota / route issue"))
      : health === "warn"
        ? m(msg("Check routing"))
        : input.subagents.length > 0
          ? m(msg("Routing OK"))
          : m(msg("Ready"));

  return {
    health,
    badgeLabel,
    orchestratorLabel,
    workersLabel,
    hasWorkers: input.subagents.length > 0,
    activeWorkerCount,
    hasWorktreeWorker,
    checks,
  };
}
