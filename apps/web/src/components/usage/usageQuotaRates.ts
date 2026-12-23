import type {
  CodexEfficiency,
  CodexEfficiencyGroup,
  CodexEfficiencyWindow,
  UsageLimitSample,
  UsageLimitSamples,
  UsageLimitSampleWindow,
  UsageProviderKind,
} from "@t3tools/contracts";
import type {
  HourlyTotals,
  MergedUsage,
  ModelTotals,
  ProviderTotals,
} from "@t3tools/shared/usageMerge";
import type { LimitPool } from "@t3tools/shared/usageLimits";
import {
  currentWindowSamples,
  quotaRate,
  quotaRateFromSamples,
  quotaWindowStartMs,
  sessionWeeklyConversion,
  type LimitSample,
  type QuotaRate,
  type SessionWeeklyConversion,
} from "@t3tools/shared/usageQuota";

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
    PROVIDER_ORDER.find(
      (provider) => String(PROVIDER_PRESENTATION[provider].driverKind) === driver,
    ) ?? null
  );
}

/**
 * How a rate was measured: `samples` from the movement of the limit between 5-minute readings,
 * `cumulative` from all usage since the window reset over the current percent, `observed` by the
 * server from its own pooled ticks.
 */
export type QuotaRateMethod = "samples" | "cumulative" | "observed";

export interface MeasuredQuotaRate extends QuotaRate {
  readonly method: QuotaRateMethod;
  /** Readings of the limit the rate was measured over; only for `samples`. */
  readonly sampleCount?: number;
  readonly spanMs?: number;
}

function toLimitSamples(series: UsageLimitSampleWindow): readonly LimitSample[] {
  return series.samples.map((sample) => ({
    atMs: sample.atMs,
    usedPercent: sample.usedPercent,
    resetsAtMs: sample.resetsAtMs,
  }));
}

/** The series of one driver's limit window with the newest reading (several instances can report it). */
function newestSeries(
  windows: readonly UsageLimitSampleWindow[],
  match: (series: UsageLimitSampleWindow) => boolean,
): UsageLimitSampleWindow | null {
  let best: UsageLimitSampleWindow | null = null;
  let bestAt = -Infinity;
  for (const series of windows) {
    if (!match(series)) continue;
    const at = series.samples.at(-1)?.atMs ?? -Infinity;
    if (best === null || at > bestAt) {
      best = series;
      bestAt = at;
    }
  }
  return best;
}

/**
 * Each provider's tokens and API cost per 1% of its own weekly limit. The limit is read from its pool;
 * the tokens and cost come from hourly usage. A provider with no pool, or no reset time, has no rate.
 * With recorded limit samples that moved by at least QUOTA_MIN_USED_PERCENT in the current window, the
 * rate is measured from that movement (`samples`); otherwise it falls back to usage since the reset over
 * the current percent (`cumulative`), which assumes this machine used all of the percent.
 */
export function weeklyQuotaRates(
  pools: readonly LimitPool[],
  hourly: readonly HourlyTotals[],
  limitSamples: readonly UsageLimitSampleWindow[] = [],
): ReadonlyMap<UsageProviderKind, MeasuredQuotaRate> {
  const rates = new Map<UsageProviderKind, MeasuredQuotaRate>();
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
    const windowId = weekly.members[0]?.window.id;
    const series = newestSeries(
      limitSamples,
      (candidate) =>
        candidate.kind === "weekly" &&
        candidate.driver === pool.driver &&
        (windowId === undefined || candidate.windowId === windowId),
    );
    if (series !== null) {
      const samples = toLimitSamples(series);
      const measured = quotaRateFromSamples(samples, provider, hourly);
      if (measured !== null && (measured.tokensPerPct !== null || measured.costPerPct !== null)) {
        const window = currentWindowSamples(samples);
        rates.set(provider, {
          ...measured,
          method: "samples",
          sampleCount: window.length,
          spanMs: (window.at(-1)?.atMs ?? 0) - (window.at(0)?.atMs ?? 0),
        });
        continue;
      }
    }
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
    if (rate !== null) rates.set(provider, { ...rate, method: "cumulative" });
  }
  return rates;
}

/** Session-to-weekly conversion for one driver, from its session and weekly limit series. Null until enough data. */
export function driverSessionWeeklyConversion(
  limitSamples: readonly UsageLimitSampleWindow[],
  driver: string,
): SessionWeeklyConversion | null {
  let best: SessionWeeklyConversion | null = null;
  for (const weekly of limitSamples) {
    if (weekly.driver !== driver || weekly.kind !== "weekly") continue;
    const session = newestSeries(
      limitSamples,
      (candidate) =>
        candidate.kind === "session" &&
        candidate.driver === driver &&
        candidate.instanceId === weekly.instanceId,
    );
    if (session === null) continue;
    const conversion = sessionWeeklyConversion(toLimitSamples(session), toLimitSamples(weekly));
    if (conversion !== null && (best === null || conversion.samples > best.samples)) {
      best = conversion;
    }
  }
  return best;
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
  const providerAcc = new Map<UsageProviderKind, { totalTokens: number; costUsd: number }>();

  for (const hour of merged.hourly) {
    const startMs = Date.parse(hour.hourStart);
    if (!Number.isFinite(startMs)) continue;
    const byProvider = new Map<UsageProviderKind, { costUsd: number; totalTokens: number }>();
    let hourTokens = 0;
    let hourCost = 0;
    for (const [provider, entry] of hour.byProvider) {
      const resetMs = resetStarts.get(provider);
      if (resetMs !== undefined && startMs + HOUR_MS <= resetMs) continue;
      byProvider.set(provider, entry);
      hourTokens += entry.totalTokens;
      hourCost += entry.costUsd;
      const acc = providerAcc.get(provider) ?? { totalTokens: 0, costUsd: 0 };
      acc.totalTokens += entry.totalTokens;
      acc.costUsd += entry.costUsd;
      providerAcc.set(provider, acc);
    }
    if (byProvider.size > 0) {
      hourly.push({
        day: hour.day,
        hourStart: hour.hourStart,
        totalTokens: hourTokens,
        costUsd: hourCost,
        byProvider,
      });
    }
  }

  // Per-provider ratios of what survives the reset cut; models and token splits scale by them,
  // since the hourly buckets carry only totals.
  const tokRatio = new Map<UsageProviderKind, number>();
  const costRatio = new Map<UsageProviderKind, number>();
  for (const existing of merged.providers) {
    const acc = providerAcc.get(existing.provider);
    const t = acc && existing.totalTokens > 0 ? acc.totalTokens / existing.totalTokens : 0;
    tokRatio.set(existing.provider, t);
    costRatio.set(
      existing.provider,
      acc && existing.costUsd > 0 ? acc.costUsd / existing.costUsd : t,
    );
  }

  const providersRaw = merged.providers.map((existing) => {
    const acc = providerAcc.get(existing.provider);
    const t = tokRatio.get(existing.provider) ?? 0;
    return {
      ...existing,
      totalTokens: acc?.totalTokens ?? 0,
      costUsd: acc?.costUsd ?? 0,
      records: Math.round(existing.records * t),
      sessions: Math.round(existing.sessions * t),
    };
  });
  const totalTokens = providersRaw.reduce((sum, p) => sum + p.totalTokens, 0);
  const costUsd = providersRaw.reduce((sum, p) => sum + p.costUsd, 0);
  const share = (part: number, whole: number) => (whole > 0 ? part / whole : 0);
  const providers: ProviderTotals[] = providersRaw.map((p) => ({
    ...p,
    tokenShare: share(p.totalTokens, totalTokens),
    costShare: share(p.costUsd, costUsd),
  }));

  const scaleTokens = (tokens: ModelTotals["tokens"], r: number): ModelTotals["tokens"] => ({
    uncachedInputTokens: Math.round(tokens.uncachedInputTokens * r),
    cachedInputTokens: Math.round(tokens.cachedInputTokens * r),
    cacheCreationTokens: Math.round(tokens.cacheCreationTokens * r),
    outputTokens: Math.round(tokens.outputTokens * r),
    reasoningTokens: Math.round(tokens.reasoningTokens * r),
  });
  const models: ModelTotals[] = merged.models
    .map((model) => {
      const t = tokRatio.get(model.provider) ?? 1;
      const c = costRatio.get(model.provider) ?? t;
      const modelTokens = Math.round(model.totalTokens * t);
      const modelCost = model.costUsd * c;
      return {
        ...model,
        totalTokens: modelTokens,
        costUsd: modelCost,
        tokens: scaleTokens(model.tokens, t),
        records: Math.round(model.records * t),
        unpricedRecords: Math.round(model.unpricedRecords * t),
        unpricedTokens: Math.round(model.unpricedTokens * t),
        tokenShare: share(modelTokens, totalTokens),
        costShare: share(modelCost, costUsd),
      };
    })
    .filter((model) => model.totalTokens > 0 || model.costUsd > 0);

  const overall = merged.totalTokens > 0 ? totalTokens / merged.totalTokens : 0;
  return {
    ...merged,
    hourly,
    providers,
    models,
    totalTokens,
    costUsd,
    uncachedInputTokens: Math.round(merged.uncachedInputTokens * overall),
    cachedInputTokens: Math.round(merged.cachedInputTokens * overall),
    cacheCreationTokens: Math.round(merged.cacheCreationTokens * overall),
    outputTokens: Math.round(merged.outputTokens * overall),
    reasoningTokens: Math.round(merged.reasoningTokens * overall),
  };
}

const THINKING_SUFFIX_RE = /-(?:extra-low|none|minimal|low|medium|high|xhigh|max|thinking)$/i;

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
      totalTokens: existing.totalTokens + entry.totalTokens,
      costUsd: existing.costUsd + entry.costUsd,
      tokens: {
        uncachedInputTokens: existing.tokens.uncachedInputTokens + entry.tokens.uncachedInputTokens,
        cachedInputTokens: existing.tokens.cachedInputTokens + entry.tokens.cachedInputTokens,
        cacheCreationTokens: existing.tokens.cacheCreationTokens + entry.tokens.cacheCreationTokens,
        outputTokens: existing.tokens.outputTokens + entry.tokens.outputTokens,
        reasoningTokens: existing.tokens.reasoningTokens + entry.tokens.reasoningTokens,
      },
      records: existing.records + entry.records,
      unpricedRecords: existing.unpricedRecords + entry.unpricedRecords,
      unpricedTokens: existing.unpricedTokens + entry.unpricedTokens,
      costShare: existing.costShare + entry.costShare,
      tokenShare: existing.tokenShare + entry.tokenShare,
    });
  }
  return [...byKey.values()];
}

export interface CodexObservation {
  readonly scope: string;
  readonly percent: number;
  readonly cost: number;
  readonly tokens: number;
}

/** A local transcript can start well into the subscription week. Compare changes over the same period. */
export function codexObservedRate(
  base: CodexObservation | null,
  current: CodexObservation | null,
): QuotaRate | "start" | null {
  if (!current) return null;
  if (
    !base ||
    current.scope !== base.scope ||
    ![base.percent, base.cost, base.tokens].every(Number.isFinite) ||
    current.percent < base.percent ||
    current.cost < base.cost ||
    current.tokens < base.tokens
  ) {
    return "start";
  }
  const points = current.percent - base.percent;
  if (points < 3 || current.tokens === base.tokens) return null;
  return {
    tokensPerPct: (current.tokens - base.tokens) / points,
    costPerPct: current.cost > base.cost ? (current.cost - base.cost) / points : null,
  };
}

const SAMPLE_DEDUPE_BUCKET_MS = 60_000;

/**
 * Merges `UsageLimitSamples` from one or more environments into a single canonical view.
 * Readings for the same `(driver, windowId, kind)` are unioned and deduplicated within
 * 1-minute buckets (keeping the highest `usedPercent` when two machines observed the same tick),
 * so multi-environment views never drop or double-count shared account limits.
 */
export function mergeLimitSampleWindows(
  responses: readonly (UsageLimitSamples | null)[],
): UsageLimitSamples | null {
  const valid = responses.filter((entry): entry is UsageLimitSamples => entry !== null);
  if (valid.length === 0) return null;
  if (valid.length === 1) return valid[0]!;

  let latestGeneratedAt = valid[0]!.generatedAt;
  let latestGeneratedMs = Date.parse(latestGeneratedAt) || 0;
  const byKey = new Map<
    string,
    {
      head: Omit<UsageLimitSampleWindow, "samples">;
      samplesByBucket: Map<string, UsageLimitSample>;
    }
  >();

  for (const response of valid) {
    const genMs = Date.parse(response.generatedAt) || 0;
    if (genMs > latestGeneratedMs) {
      latestGeneratedMs = genMs;
      latestGeneratedAt = response.generatedAt;
    }
    for (const window of response.windows) {
      const key = `${window.driver}\u0000${window.windowId}\u0000${window.kind}`;
      let entry = byKey.get(key);
      if (entry === undefined) {
        entry = {
          head: {
            instanceId: window.instanceId,
            driver: window.driver,
            windowId: window.windowId,
            kind: window.kind,
            windowDurationMins: window.windowDurationMins,
          },
          samplesByBucket: new Map(),
        };
        byKey.set(key, entry);
      } else if (entry.head.windowDurationMins === null && window.windowDurationMins !== null) {
        entry.head = { ...entry.head, windowDurationMins: window.windowDurationMins };
      }
      for (const sample of window.samples) {
        const atBucket = Math.floor(sample.atMs / SAMPLE_DEDUPE_BUCKET_MS);
        const resetBucket =
          sample.resetsAtMs === null ? "" : Math.floor(sample.resetsAtMs / SAMPLE_DEDUPE_BUCKET_MS);
        const bucketKey = `${atBucket}:${resetBucket}`;
        const existing = entry.samplesByBucket.get(bucketKey);
        if (
          existing === undefined ||
          sample.usedPercent > existing.usedPercent ||
          (sample.usedPercent === existing.usedPercent && sample.atMs > existing.atMs)
        ) {
          entry.samplesByBucket.set(bucketKey, sample);
        }
      }
    }
  }

  return {
    generatedAt: latestGeneratedAt,
    windows: [...byKey.values()].map((entry) => ({
      ...entry.head,
      samples: [...entry.samplesByBucket.values()].toSorted((a, b) => a.atMs - b.atMs),
    })),
  };
}

function weightedAverage(
  pairs: readonly (readonly [value: number | null, weight: number])[],
): number | null {
  let num = 0;
  let den = 0;
  for (const [value, weight] of pairs) {
    if (value === null || !Number.isFinite(value) || !(weight > 0)) continue;
    num += value * weight;
    den += weight;
  }
  return den > 0 ? num / den : null;
}

/**
 * Merges `CodexEfficiency` snapshots from one or more environments.
 * - Windows use `pooledTicks`-weighted rates so overlapping account ticks are not double-counted,
 *   while current status (`usedPercent`, `resetsAt`) comes from the highest/latest observation.
 * - Groups sum local `requests` and compute request-weighted averages.
 */
export function mergeCodexEfficiency(
  responses: readonly (CodexEfficiency | null)[],
): CodexEfficiency | null {
  const valid = responses.filter((entry): entry is CodexEfficiency => entry !== null);
  if (valid.length === 0) return null;
  if (valid.length === 1) return valid[0]!;

  let latestGeneratedAt = valid[0]!.generatedAt;
  let latestGeneratedMs = Date.parse(latestGeneratedAt) || 0;
  let weeklySamples = 0;
  let unpricedRequests = 0;

  const windowsById = new Map<string, CodexEfficiencyWindow[]>();
  const groupsByKey = new Map<string, CodexEfficiencyGroup[]>();

  for (const response of valid) {
    const genMs = Date.parse(response.generatedAt) || 0;
    if (genMs > latestGeneratedMs) {
      latestGeneratedMs = genMs;
      latestGeneratedAt = response.generatedAt;
    }
    weeklySamples = Math.max(weeklySamples, response.samples.weeklySamples);
    unpricedRequests += response.samples.unpricedRequests;
    for (const window of response.windows) {
      const list = windowsById.get(window.id) ?? [];
      list.push(window);
      windowsById.set(window.id, list);
    }
    for (const group of response.groups) {
      const key = `${group.provider}\u0000${group.window}\u0000${group.model}\u0000${group.effort}`;
      const list = groupsByKey.get(key) ?? [];
      list.push(group);
      groupsByKey.set(key, list);
    }
  }

  const windows: CodexEfficiencyWindow[] = [...windowsById.values()].map((list) => {
    const freshest = list.toSorted(
      (a, b) =>
        (Date.parse(b.resetsAt ?? "") || 0) - (Date.parse(a.resetsAt ?? "") || 0) ||
        b.usedPercent - a.usedPercent ||
        b.pooledTicks - a.pooledTicks,
    )[0]!;
    const usdPerPct = weightedAverage(
      list.map((w) => [w.usdPerPct, Math.max(1, w.pooledTicks)] as const),
    );
    const tokensPerPct = weightedAverage(
      list.map((w) => [w.tokensPerPct, Math.max(1, w.pooledTicks)] as const),
    );
    const burnPercentPerHour = weightedAverage(
      list.map((w) => [w.burnPercentPerHour, Math.max(1, w.pooledTicks)] as const),
    );
    const remaining = Math.max(0, 100 - freshest.usedPercent);
    // Warn if any machine saw a rise it could not explain, not only the freshest one.
    const unexplainedShares = list.flatMap((w) =>
      typeof w.unexplainedShare === "number" ? [w.unexplainedShare] : [],
    );
    return {
      ...freshest,
      ...(unexplainedShares.length > 0 ? { unexplainedShare: Math.max(...unexplainedShares) } : {}),
      pooledTicks: Math.max(...list.map((w) => w.pooledTicks)),
      usdPerPct,
      tokensPerPct,
      burnPercentPerHour,
      hoursToExhaust:
        burnPercentPerHour !== null && burnPercentPerHour > 0
          ? remaining / burnPercentPerHour
          : null,
    };
  });

  const remainingByWindow = new Map(windows.map((w) => [w.id, Math.max(0, 100 - w.usedPercent)]));
  const draftGroups: CodexEfficiencyGroup[] = [...groupsByKey.values()].map((list) => {
    const first = list[0]!;
    const totalRequests = list.reduce((sum, g) => sum + g.requests, 0);
    const avgInputTokens = Math.round(
      weightedAverage(list.map((g) => [g.avgInputTokens, g.requests] as const)) ?? 0,
    );
    const avgOutputTokens = Math.round(
      weightedAverage(list.map((g) => [g.avgOutputTokens, g.requests] as const)) ?? 0,
    );
    const avgCostUsd = weightedAverage(list.map((g) => [g.avgCostUsd, g.requests] as const));
    // One machine's untrusted fit must not dilute another's trusted one.
    const trusted = list.filter((g) => g.confident);
    const pctPerUsd = weightedAverage(
      (trusted.length > 0 ? trusted : list).map((g) => [g.pctPerUsd, g.requests] as const),
    );
    const split = list.flatMap((g) =>
      g.avgCachedInputTokens === undefined || g.avgCacheWriteTokens === undefined
        ? []
        : [{ cached: g.avgCachedInputTokens, written: g.avgCacheWriteTokens, n: g.requests }],
    );
    const usdPerPct = pctPerUsd !== null && pctPerUsd > 0 ? 1 / pctPerUsd : null;
    const avgPctPerRequest =
      pctPerUsd !== null && avgCostUsd !== null ? pctPerUsd * avgCostUsd : null;
    const remaining = remainingByWindow.get(first.window);
    return {
      provider: first.provider,
      window: first.window,
      model: first.model,
      effort: first.effort,
      requests: totalRequests,
      avgInputTokens,
      avgOutputTokens,
      ...(split.length > 0
        ? {
            avgCachedInputTokens: Math.round(
              weightedAverage(split.map((g) => [g.cached, g.n] as const)) ?? 0,
            ),
            avgCacheWriteTokens: Math.round(
              weightedAverage(split.map((g) => [g.written, g.n] as const)) ?? 0,
            ),
          }
        : {}),
      avgCostUsd,
      pctPerUsd,
      usdPerPct,
      avgPctPerRequest,
      requestsLeft:
        avgPctPerRequest !== null && avgPctPerRequest > 0 && remaining !== undefined
          ? Math.floor(remaining / avgPctPerRequest)
          : null,
      subsidyVsLowest: null,
      confident: trusted.length > 0,
    };
  });

  const baselineByWindow = new Map<string, number>();
  for (const g of draftGroups) {
    if (!g.confident || g.usdPerPct === null || !(g.usdPerPct > 0)) continue;
    const prev = baselineByWindow.get(g.window);
    if (prev === undefined || g.usdPerPct < prev) baselineByWindow.set(g.window, g.usdPerPct);
  }
  const groups = draftGroups
    .map((g) => {
      const baseline = baselineByWindow.get(g.window);
      return {
        ...g,
        subsidyVsLowest:
          g.confident && g.usdPerPct !== null && baseline !== undefined
            ? g.usdPerPct / baseline
            : null,
      };
    })
    .toSorted((a, b) => b.requests - a.requests);

  return {
    generatedAt: latestGeneratedAt,
    windows,
    groups,
    samples: {
      weeklySamples,
      unpricedRequests,
    },
  };
}
