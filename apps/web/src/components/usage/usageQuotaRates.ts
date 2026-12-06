import type { UsageProviderKind } from "@t3tools/contracts";
import type { HourlyTotals, MergedUsage, ModelTotals, ProviderTotals } from "@t3tools/shared/usageMerge";
import type { LimitPool } from "@t3tools/shared/usageLimits";
import { quotaRate, quotaWindowStartMs, type QuotaRate } from "@t3tools/shared/usageQuota";

import { PROVIDER_ORDER, PROVIDER_PRESENTATION } from "./usageProviders";

export interface ChartResetMarker {
  readonly key: string;
  readonly provider: UsageProviderKind;
  readonly label: string;
  readonly atMs: number;
  readonly resetsAtMs: number;
}

function providerForDriver(driver: LimitPool["driver"]): UsageProviderKind | null {
  return (
    PROVIDER_ORDER.find((provider) => String(PROVIDER_PRESENTATION[provider].driverKind) === driver) ??
    null
  );
}

/**
 * Each provider's tokens and API cost per 1% of its own weekly limit. The limit is read from its pool;
 * the tokens and cost come from hourly usage. A provider with no pool, or no reset time, has no rate.
 */
export function weeklyQuotaRates(
  pools: readonly LimitPool[],
  hourly: readonly HourlyTotals[],
): ReadonlyMap<UsageProviderKind, QuotaRate> {
  const rates = new Map<UsageProviderKind, QuotaRate>();
  for (const pool of pools) {
    const provider = providerForDriver(pool.driver);
    if (provider === null) continue;
    // Pools can hold several weekly windows (one per model group). For Antigravity, prefer
    // gemini-weekly over 3p-weekly when present; otherwise use the tightest (highest %) window.
    const weeklyWindows = pool.windows.filter((window) => window.kind === "weekly");
    const weekly =
      (provider === "antigravity"
        ? weeklyWindows.find((window) =>
            window.members.some((member) => member.window.id === "gemini-weekly"),
          )
        : undefined) ??
      weeklyWindows.toSorted((left, right) => right.usedPercent - left.usedPercent)[0];
    if (weekly === undefined) continue;
    const resetTimes = weekly.members
      .map((member) => (member.window.resetsAt ? Date.parse(member.window.resetsAt) : Number.NaN))
      .filter((time) => Number.isFinite(time));
    const rate = quotaRate(
      {
        kind: "weekly",
        usedPercent: weekly.usedPercent,
        resetsAtMs: resetTimes.length > 0 ? Math.min(...resetTimes) : null,
        durationMins: weekly.members[0]?.window.windowDurationMins,
      },
      provider,
      hourly,
    );
    if (rate !== null) rates.set(provider, rate);
  }
  return rates;
}

/**
 * Weekly reset timestamps (window start = last reset) for each provider's weekly limit windows,
 * keeping distinct model-group pools (e.g. Antigravity 3p-weekly vs gemini-weekly) separate.
 */
export function weeklyResetMarkers(pools: readonly LimitPool[]): readonly ChartResetMarker[] {
  const markers: ChartResetMarker[] = [];
  const seen = new Set<string>();
  for (const pool of pools) {
    const provider = providerForDriver(pool.driver);
    if (provider === null) continue;
    const weeklyWindows = pool.windows.filter((window) => window.kind === "weekly");
    const multiple = weeklyWindows.length > 1;
    for (const weekly of weeklyWindows) {
      const resetTimes = weekly.members
        .map((member) => (member.window.resetsAt ? Date.parse(member.window.resetsAt) : Number.NaN))
        .filter((time) => Number.isFinite(time));
      if (resetTimes.length === 0) continue;
      const resetsAtMs = Math.min(...resetTimes);
      const durationMins = weekly.members[0]?.window.windowDurationMins;
      const sinceMs = quotaWindowStartMs(resetsAtMs, "weekly", durationMins);
      const windowId = weekly.members[0]?.window.id ?? "weekly";
      const key = `${provider}:${windowId}:${sinceMs}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const providerName = PROVIDER_PRESENTATION[provider].label;
      const suffix = multiple ? ` (${windowId.replace(/-weekly$/, "")})` : "";
      markers.push({
        key,
        provider,
        label: `${providerName}${suffix} reset`,
        atMs: sinceMs,
        resetsAtMs,
      });
    }
  }
  return markers;
}

const HOUR_MS = 60 * 60_000;

/** Most recent reset timestamp per provider from a list of reset markers. */
export function resetStartByProvider(
  markers: readonly ChartResetMarker[],
): ReadonlyMap<UsageProviderKind, number> {
  const byProvider = new Map<UsageProviderKind, number>();
  for (const marker of markers) {
    const existing = byProvider.get(marker.provider);
    if (existing === undefined || marker.atMs > existing) {
      byProvider.set(marker.provider, marker.atMs);
    }
  }
  return byProvider;
}

/**
 * Filters a 7-day hourly `MergedUsage` so each provider only includes hours on or after its own
 * weekly reset boundary, and recomputes provider/overall totals from those post-reset hours.
 */
export function filterUsageSinceReset(
  merged: MergedUsage,
  resetStarts: ReadonlyMap<UsageProviderKind, number>,
): MergedUsage {
  const hourly: HourlyTotals[] = [];
  const providerAcc = new Map<
    UsageProviderKind,
    {
      totalTokens: number;
      inputTokens: number;
      outputTokens: number;
      cacheReadTokens: number;
      cacheWriteTokens: number;
      reasoningTokens: number;
      costUsd: number;
    }
  >();

  for (const hour of merged.hourly) {
    const startMs = Date.parse(hour.hourStart);
    if (!Number.isFinite(startMs)) continue;
    const byProvider = new Map<UsageProviderKind, { readonly totalTokens: number; readonly costUsd: number }>();
    let hourTokens = 0;
    let hourCost = 0;

    for (const [provider, entry] of hour.byProvider) {
      const resetMs = resetStarts.get(provider);
      if (resetMs !== undefined && startMs + HOUR_MS <= resetMs) continue;
      byProvider.set(provider, entry);
      hourTokens += entry.totalTokens;
      hourCost += entry.costUsd;

      const acc = providerAcc.get(provider) ?? {
        totalTokens: 0,
        inputTokens: 0,
        outputTokens: 0,
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        reasoningTokens: 0,
        costUsd: 0,
      };
      acc.totalTokens += entry.totalTokens;
      acc.costUsd += entry.costUsd;
      providerAcc.set(provider, acc);
    }

    if (byProvider.size > 0) {
      hourly.push({
        hourStart: hour.hourStart,
        totalTokens: hourTokens,
        costUsd: hourCost,
        byProvider,
      });
    }
  }

  const providerCostRatio = new Map<UsageProviderKind, number>();
  const providerTokRatio = new Map<UsageProviderKind, number>();

  const providers: ProviderTotals[] = merged.providers.map((existing) => {
    const acc = providerAcc.get(existing.provider);
    if (acc === undefined) {
      providerCostRatio.set(existing.provider, 0);
      providerTokRatio.set(existing.provider, 0);
      return {
        ...existing,
        totalTokens: 0,
        inputTokens: 0,
        outputTokens: 0,
        cacheReadTokens: 0,
        cacheWriteTokens: 0,
        reasoningTokens: 0,
        costUsd: 0,
      };
    }
    const ratio = existing.totalTokens > 0 ? acc.totalTokens / existing.totalTokens : 0;
    const costRatio = existing.costUsd > 0 ? acc.costUsd / existing.costUsd : ratio;
    providerTokRatio.set(existing.provider, ratio);
    providerCostRatio.set(existing.provider, costRatio);
    return {
      ...existing,
      totalTokens: acc.totalTokens,
      inputTokens: Math.round(existing.inputTokens * ratio),
      outputTokens: Math.round(existing.outputTokens * ratio),
      cacheReadTokens: Math.round(existing.cacheReadTokens * ratio),
      cacheWriteTokens: Math.round(existing.cacheWriteTokens * ratio),
      reasoningTokens: Math.round(existing.reasoningTokens * ratio),
      costUsd: acc.costUsd,
    };
  });

  const models: ModelTotals[] = merged.models
    .map((model) => {
      const tokRatio = providerTokRatio.get(model.provider) ?? 1;
      const costRatio = providerCostRatio.get(model.provider) ?? tokRatio;
      return {
        ...model,
        totalTokens: Math.round(model.totalTokens * tokRatio),
        inputTokens: Math.round(model.inputTokens * tokRatio),
        outputTokens: Math.round(model.outputTokens * tokRatio),
        cacheReadTokens: Math.round(model.cacheReadTokens * tokRatio),
        cacheWriteTokens: Math.round(model.cacheWriteTokens * tokRatio),
        reasoningTokens: Math.round(model.reasoningTokens * tokRatio),
        costUsd: model.costUsd * costRatio,
      };
    })
    .filter((model) => model.totalTokens > 0 || model.costUsd > 0);

  const totalTokens = providers.reduce((sum, p) => sum + p.totalTokens, 0);
  const totalCostUsd = providers.reduce((sum, p) => sum + p.costUsd, 0);
  const inputTokens = providers.reduce((sum, p) => sum + p.inputTokens, 0);
  const outputTokens = providers.reduce((sum, p) => sum + p.outputTokens, 0);
  const cacheReadTokens = providers.reduce((sum, p) => sum + p.cacheReadTokens, 0);
  const cacheWriteTokens = providers.reduce((sum, p) => sum + p.cacheWriteTokens, 0);
  const reasoningTokens = providers.reduce((sum, p) => sum + p.reasoningTokens, 0);

  return {
    ...merged,
    hourly,
    providers,
    models,
    totalTokens,
    totalCostUsd,
    inputTokens,
    outputTokens,
    cacheReadTokens,
    cacheWriteTokens,
    reasoningTokens,
  };
}

const THINKING_SUFFIX_RE = /-(?:none|minimal|low|medium|high|xhigh|max|thinking)$/i;

/** Strips a trailing thinking/effort suffix (e.g. `-low`, `-medium`, `-high`) from a model id. */
export function stripThinkingSuffix(model: string): string {
  return model.replace(THINKING_SUFFIX_RE, "");
}

/**
 * Merges `ModelTotals` rows that only differ by a trailing thinking/effort suffix so the user can
 * toggle between viewing one combined row per model vs. split by thinking level.
 */
export function mergeModelsByBaseName(models: readonly ModelTotals[]): readonly ModelTotals[] {
  const byKey = new Map<string, ModelTotals>();
  for (const entry of models) {
    const baseModel = stripThinkingSuffix(entry.model);
    const key = `${entry.provider}:${baseModel}`;
    const existing = byKey.get(key);
    if (existing === undefined) {
      byKey.set(key, baseModel === entry.model ? entry : { ...entry, model: baseModel });
      continue;
    }
    byKey.set(key, {
      ...existing,
      inputTokens: existing.inputTokens + entry.inputTokens,
      outputTokens: existing.outputTokens + entry.outputTokens,
      cacheReadTokens: existing.cacheReadTokens + entry.cacheReadTokens,
      cacheWriteTokens: existing.cacheWriteTokens + entry.cacheWriteTokens,
      reasoningTokens: existing.reasoningTokens + entry.reasoningTokens,
      totalTokens: existing.totalTokens + entry.totalTokens,
      costUsd: existing.costUsd + entry.costUsd,
      sessionCount: existing.sessionCount + entry.sessionCount,
    });
  }
  return [...byKey.values()];
}
