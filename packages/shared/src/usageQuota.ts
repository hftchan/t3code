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
