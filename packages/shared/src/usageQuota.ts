import type { UsageProviderKind } from "@t3tools/contracts";

import type { HourlyTotals } from "./usageMerge.ts";

/** Below this share of a limit used, a per-1% figure is too noisy to convert with. */
export const QUOTA_MIN_USED_PERCENT = 3;

const HOUR_MS = 60 * 60_000;
const DEFAULT_WINDOW_MS = {
  session: 5 * HOUR_MS,
  weekly: 7 * 24 * HOUR_MS,
} as const;

export type QuotaKind = "session" | "weekly";

/** Start of the limit window that ends at `resetsAtMs`, from its duration when the provider reports one. */
export function quotaWindowStartMs(
  resetsAtMs: number,
  kind: QuotaKind,
  durationMins?: number | null,
): number {
  const durationMs =
    durationMins !== undefined && durationMins !== null && durationMins > 0
      ? durationMins * 60_000
      : DEFAULT_WINDOW_MS[kind];
  return resetsAtMs - durationMs;
}

/** An amount used inside a limit window, per 1% of that limit. Null until enough of the limit is used. */
export function perPercent(amount: number, usedPercent: number): number | null {
  if (!(usedPercent >= QUOTA_MIN_USED_PERCENT) || !(amount > 0)) return null;
  return amount / usedPercent;
}

/** Percent of a limit that `tokens` would use at a window's tokens-per-1% rate. Null when there is no rate. */
export function percentOfLimit(tokens: number, tokensPerPct: number | null): number | null {
  if (tokensPerPct === null || !(tokensPerPct > 0)) return null;
  return tokens / tokensPerPct;
}

export interface ProviderUsage {
  readonly tokens: number;
  readonly costUsd: number;
}

/**
 * What a provider used since `sinceMs`, from hourly buckets. Hours are whole, so an hour that starts
 * before `sinceMs` and ends after it is counted in full.
 */
export function usageSince(
  hourly: readonly HourlyTotals[],
  provider: UsageProviderKind,
  sinceMs: number,
): ProviderUsage {
  let tokens = 0;
  let costUsd = 0;
  for (const hour of hourly) {
    const startMs = Date.parse(hour.hourStart);
    if (!Number.isFinite(startMs) || startMs + HOUR_MS <= sinceMs) continue;
    const entry = hour.byProvider.get(provider);
    if (entry === undefined) continue;
    tokens += entry.totalTokens;
    costUsd += entry.costUsd;
  }
  return { tokens, costUsd };
}

export interface QuotaWindowReading {
  readonly kind: QuotaKind;
  readonly usedPercent: number;
  readonly resetsAtMs: number | null;
  readonly durationMins?: number | null | undefined;
}

/**
 * Percent of a limit that `usage` represents, preferring API-dollar-weighted `costPerPct`
 * (which accounts for input/output/cache/model tier) and falling back to `tokensPerPct`.
 */
export function percentOfLimitFromUsage(
  usage: { readonly totalTokens: number; readonly costUsd: number },
  rate: QuotaRate | null | undefined,
): number | null {
  if (rate === null || rate === undefined) return null;
  if (rate.costPerPct !== null && rate.costPerPct > 0 && usage.costUsd > 0) {
    return usage.costUsd / rate.costPerPct;
  }
  return percentOfLimit(usage.totalTokens, rate.tokensPerPct);
}

export interface QuotaRate {
  /** Tokens used in this window per 1% of the limit. */
  readonly tokensPerPct: number | null;
  /** API-price dollars used in this window per 1% of the limit. */
  readonly costPerPct: number | null;
}

/** A provider's tokens and cost per 1% of one of its own limit windows, from the tokens in that window. */
export function quotaRate(
  reading: QuotaWindowReading,
  provider: UsageProviderKind,
  hourly: readonly HourlyTotals[],
): QuotaRate | null {
  if (reading.resetsAtMs === null) return null;
  const sinceMs = quotaWindowStartMs(reading.resetsAtMs, reading.kind, reading.durationMins);
  const used = usageSince(hourly, provider, sinceMs);
  return {
    tokensPerPct: perPercent(used.tokens, reading.usedPercent),
    costPerPct: perPercent(used.costUsd, reading.usedPercent),
  };
}

/** One reading of a limit window, as recorded in usage-limit-history.jsonl. */
export interface LimitSample {
  readonly atMs: number;
  readonly usedPercent: number;
  readonly resetsAtMs: number | null;
}

/** Samples of the window the newest sample belongs to (same reset time, within a minute of jitter). */
export function currentWindowSamples(samples: readonly LimitSample[]): readonly LimitSample[] {
  const sorted = samples.toSorted((a, b) => a.atMs - b.atMs);
  const last = sorted.at(-1);
  if (last === undefined) return [];
  return sorted.filter((sample) =>
    last.resetsAtMs === null || sample.resetsAtMs === null
      ? sample.resetsAtMs === last.resetsAtMs
      : Math.abs(sample.resetsAtMs - last.resetsAtMs) <= 60_000,
  );
}

/**
 * What a provider used between two instants. Hourly buckets are prorated by overlap, so a bucket
 * that straddles an edge counts only its share instead of in full.
 */
export function usageBetween(
  hourly: readonly HourlyTotals[],
  provider: UsageProviderKind,
  fromMs: number,
  toMs: number,
): ProviderUsage {
  let tokens = 0;
  let costUsd = 0;
  for (const hour of hourly) {
    const startMs = Date.parse(hour.hourStart);
    if (!Number.isFinite(startMs)) continue;
    const overlap = Math.min(startMs + HOUR_MS, toMs) - Math.max(startMs, fromMs);
    if (!(overlap > 0)) continue;
    const entry = hour.byProvider.get(provider);
    if (entry === undefined) continue;
    const share = overlap / HOUR_MS;
    tokens += entry.totalTokens * share;
    costUsd += entry.costUsd * share;
  }
  return { tokens, costUsd };
}

/**
 * Tokens and cost per 1% from how far the limit moved while it was being watched: usage between the
 * first and last sample of the current window, over the percent gained between them. A window first
 * seen at 73% and now at 71% remaining is 2 points of movement, not 29 or 71. Usage from before the
 * first sample is ignored, so a window joined late does not skew the rate.
 */
export function quotaRateFromSamples(
  samples: readonly LimitSample[],
  provider: UsageProviderKind,
  hourly: readonly HourlyTotals[],
): QuotaRate | null {
  const window = currentWindowSamples(samples);
  const first = window.at(0);
  const last = window.at(-1);
  if (first === undefined || last === undefined) return null;
  const gained = last.usedPercent - first.usedPercent;
  if (!(gained >= QUOTA_MIN_USED_PERCENT)) return null;
  const used = usageBetween(hourly, provider, first.atMs, last.atMs);
  return {
    tokensPerPct: used.tokens > 0 ? used.tokens / gained : null,
    costPerPct: used.costUsd > 0 ? used.costUsd / gained : null,
  };
}

/**
 * Total percent gained by a series. A rise counts as gained. A drop with a changed reset time is a
 * window reset: the new window started at 0, so its first reading counts as gained too (otherwise
 * every 5-hour session reset loses the use made before its first sample). A drop without a new reset
 * time is provider noise or a correction and counts as nothing.
 */
export function percentGained(samples: readonly LimitSample[]): number {
  const sorted = samples.toSorted((a, b) => a.atMs - b.atMs);
  let gained = 0;
  for (let index = 1; index < sorted.length; index += 1) {
    const previous = sorted[index - 1]!;
    const current = sorted[index]!;
    const rise = current.usedPercent - previous.usedPercent;
    if (rise > 0) gained += rise;
    else if (
      rise < 0 &&
      previous.resetsAtMs !== null &&
      current.resetsAtMs !== null &&
      Math.abs(current.resetsAtMs - previous.resetsAtMs) > 60_000
    ) {
      gained += current.usedPercent;
    }
  }
  return gained;
}

export interface SessionWeeklyConversion {
  /** Percent of the weekly limit that 1% of the session limit costs. */
  readonly weeklyPerSession: number;
  readonly sessionGain: number;
  readonly weeklyGain: number;
  /** Session readings inside the compared span. */
  readonly samples: number;
  readonly fromMs: number;
  readonly toMs: number;
}

/**
 * How many percent of the weekly limit 1% of the session limit costs, from both series over the same
 * span. Null until the session series has gained enough for the ratio to mean anything.
 */
export function sessionWeeklyConversion(
  session: readonly LimitSample[],
  weekly: readonly LimitSample[],
  minSessionGain = 10,
): SessionWeeklyConversion | null {
  if (session.length === 0 || weekly.length === 0) return null;
  const fromMs = Math.max(
    Math.min(...session.map((sample) => sample.atMs)),
    Math.min(...weekly.map((sample) => sample.atMs)),
  );
  const toMs = Math.min(
    Math.max(...session.map((sample) => sample.atMs)),
    Math.max(...weekly.map((sample) => sample.atMs)),
  );
  const within = (samples: readonly LimitSample[]) =>
    samples.filter((sample) => sample.atMs >= fromMs && sample.atMs <= toMs);
  const sessionWithin = within(session);
  const sessionGain = percentGained(sessionWithin);
  if (!(sessionGain >= minSessionGain)) return null;
  const weeklyGain = percentGained(within(weekly));
  return {
    weeklyPerSession: weeklyGain / sessionGain,
    sessionGain,
    weeklyGain,
    samples: sessionWithin.length,
    fromMs,
    toMs,
  };
}

/** The weekly percent one session percent costs; see {@link sessionWeeklyConversion}. */
export function weeklyPercentPerSessionPercent(
  session: readonly LimitSample[],
  weekly: readonly LimitSample[],
  minSessionGain = 10,
): number | null {
  return sessionWeeklyConversion(session, weekly, minSessionGain)?.weeklyPerSession ?? null;
}
