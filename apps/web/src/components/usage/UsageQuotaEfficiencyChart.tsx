import type { UsageProviderKind } from "@t3tools/contracts";
import { formatDateTimeShort, formatUsd } from "@t3tools/shared/usageFormat";
import type { QuotaRate } from "@t3tools/shared/usageQuota";
import { useGT, useLocale } from "gt-react";
import { useEffect, useState } from "react";

import { PROVIDER_PRESENTATION } from "./usageProviders";

const STORAGE_KEY = "t3:usage:quota-rate-history:v2";
const MAX_POINTS_PER_PROVIDER = 12 * 24 * 7; // 7 days of 5-minute samples
const SAMPLE_BUCKET_MS = 5 * 60_000;

export interface QuotaEfficiencyPoint {
  readonly hourMs: number;
  readonly provider: UsageProviderKind;
  readonly costPerPct: number;
  readonly tokensPerPct: number;
}

function storageKeyFor(scopeKey: string): string {
  return `${STORAGE_KEY}:${scopeKey}`;
}

function readHistory(scopeKey: string): readonly QuotaEfficiencyPoint[] {
  try {
    const raw = window.sessionStorage.getItem(storageKeyFor(scopeKey));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as QuotaEfficiencyPoint[]) : [];
  } catch {
    return [];
  }
}

function writeHistory(scopeKey: string, points: readonly QuotaEfficiencyPoint[]): void {
  try {
    window.sessionStorage.setItem(storageKeyFor(scopeKey), JSON.stringify(points));
  } catch {
    // Ignore storage quota errors.
  }
}

export function UsageQuotaEfficiencyChart({
  providers,
  quotaRates,
  timeZone,
  hour12,
  scopeKey = "all",
}: {
  readonly providers: readonly UsageProviderKind[];
  readonly quotaRates: ReadonlyMap<UsageProviderKind, QuotaRate>;
  readonly timeZone: string;
  readonly hour12: boolean;
  readonly scopeKey?: string;
}) {
  const gt = useGT();
  const locale = useLocale();
  const [history, setHistory] = useState<readonly QuotaEfficiencyPoint[]>(() =>
    readHistory(scopeKey),
  );
  const [loadedScope, setLoadedScope] = useState(scopeKey);
  if (loadedScope !== scopeKey) {
    setLoadedScope(scopeKey);
    setHistory(readHistory(scopeKey));
  }

  // Record at most one sample per provider per 5-minute bucket whenever valid quotaRates are observed.
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- persists 5-minute $/1% observations to localStorage
  useEffect(() => {
    const hourMs = Math.floor(Date.now() / SAMPLE_BUCKET_MS) * SAMPLE_BUCKET_MS;
    // oxlint-disable-next-line react/set-state-in-effect -- appends a sample only when quotaRates change; bounded, no cascade
    setHistory((prev) => {
      let changed = false;
      const next = [...prev];
      for (const [provider, rate] of quotaRates) {
        if (
          rate.costPerPct === null ||
          !(rate.costPerPct > 0) ||
          rate.tokensPerPct === null ||
          !(rate.tokensPerPct > 0)
        ) {
          continue;
        }
        const idx = next.findIndex((p) => p.provider === provider && p.hourMs === hourMs);
        const point: QuotaEfficiencyPoint = {
          hourMs,
          provider,
          costPerPct: rate.costPerPct,
          tokensPerPct: rate.tokensPerPct,
        };
        if (idx === -1) {
          next.push(point);
          changed = true;
        } else {
          const existing = next[idx];
          if (existing !== undefined && Math.abs(existing.costPerPct - point.costPerPct) > 0.005) {
            next[idx] = point;
            changed = true;
          }
        }
      }
      if (!changed) return prev;
      // Keep the most recent MAX_POINTS_PER_PROVIDER per provider.
      const counts = new Map<UsageProviderKind, number>();
      const trimmed: QuotaEfficiencyPoint[] = [];
      for (let i = next.length - 1; i >= 0; i -= 1) {
        const p = next[i];
        if (p === undefined) continue;
        const c = counts.get(p.provider) ?? 0;
        if (c < MAX_POINTS_PER_PROVIDER) {
          counts.set(p.provider, c + 1);
          trimmed.push(p);
        }
      }
      trimmed.reverse();
      writeHistory(scopeKey, trimmed);
      return trimmed;
    });
  }, [quotaRates, scopeKey]);

  const activeSet = new Set(providers);
  const series = providers
    .filter((provider) => activeSet.has(provider))
    .map((provider) => {
      const points = history
        .filter((p) => p.provider === provider)
        .toSorted((a, b) => a.hourMs - b.hourMs);
      const current = quotaRates.get(provider)?.costPerPct ?? null;
      const avg =
        points.length > 0
          ? points.reduce((sum, p) => sum + p.costPerPct, 0) / points.length
          : current;
      const pctPerDollar = current !== null && current > 0 ? 1 / current : null;
      return { provider, points, current, avg, pctPerDollar };
    })
    .filter((entry) => entry.current !== null || entry.points.length > 0);

  if (series.length === 0) return null;

  const allPoints = series.flatMap((s) => s.points);
  const minTime = allPoints.reduce((m, p) => Math.min(m, p.hourMs), Number.POSITIVE_INFINITY);
  const maxTime = allPoints.reduce((m, p) => Math.max(m, p.hourMs), Number.NEGATIVE_INFINITY);
  const maxCostPerPct = allPoints.reduce((m, p) => Math.max(m, p.costPerPct), 0);
  const width = 960;
  const height = 120;
  const padY = 10;

  const toX = (hourMs: number) =>
    maxTime <= minTime ? width / 2 : ((hourMs - minTime) / (maxTime - minTime)) * width;
  const toY = (val: number) =>
    maxCostPerPct <= 0
      ? height - padY
      : height - padY - (val / maxCostPerPct) * (height - padY * 2);

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border/60 bg-muted/20 p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-sm font-medium text-foreground">
          {gt`API value per 1% of weekly limit ($/1%) over time`}
        </h3>
        <span className="text-xs text-muted-foreground">
          {gt`Codex uses server-recorded observations. Estimates exclude unpriced requests.`}
        </span>
      </div>

      <div className="flex flex-wrap gap-4 text-xs">
        {series.map(({ provider, current, avg, pctPerDollar, points }) => {
          const deltaPct =
            current !== null && avg !== null && avg > 0 ? ((current - avg) / avg) * 100 : null;
          return (
            <div key={provider} className="flex items-center gap-2">
              <span
                className="inline-block size-2 rounded-full"
                style={{ backgroundColor: PROVIDER_PRESENTATION[provider].color }}
              />
              <span className="font-medium text-foreground">
                {PROVIDER_PRESENTATION[provider].label}
              </span>
              <span className="tabular-nums text-foreground">
                {current === null ? "-" : `${formatUsd(current, locale)}/1%`}
              </span>
              {pctPerDollar !== null ? (
                <span className="tabular-nums text-muted-foreground">
                  ({pctPerDollar.toFixed(2)}%/$1)
                </span>
              ) : null}
              {avg !== null && points.length > 1 ? (
                <span className="tabular-nums text-muted-foreground">
                  · {gt`avg`} {formatUsd(avg, locale)}/1%
                  {deltaPct !== null && Math.abs(deltaPct) >= 1
                    ? ` (${deltaPct > 0 ? "+" : ""}${deltaPct.toFixed(0)}%)`
                    : ""}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {allPoints.length >= 1 ? (
        <div className="flex flex-col gap-1">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="h-28 w-full overflow-visible"
            preserveAspectRatio="none"
          >
            <line
              x1={0}
              x2={width}
              y1={height - padY}
              y2={height - padY}
              stroke="currentColor"
              className="text-border"
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
            />
            {series.map(({ provider, points }) => {
              if (points.length === 0) return null;
              if (points.length === 1) {
                const p = points[0];
                if (p === undefined) return null;
                const y = toY(p.costPerPct);
                return (
                  <g key={provider}>
                    <line
                      x1={0}
                      x2={width}
                      y1={y}
                      y2={y}
                      stroke={PROVIDER_PRESENTATION[provider].color}
                      strokeOpacity={0.5}
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                      vectorEffect="non-scaling-stroke"
                    />
                    <circle
                      cx={width / 2}
                      cy={y}
                      r={4}
                      fill={PROVIDER_PRESENTATION[provider].color}
                    />
                  </g>
                );
              }
              const d = points
                .map((p, i) => `${i === 0 ? "M" : "L"}${toX(p.hourMs)},${toY(p.costPerPct)}`)
                .join(" ");
              return (
                <path
                  key={provider}
                  d={d}
                  fill="none"
                  stroke={PROVIDER_PRESENTATION[provider].color}
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                />
              );
            })}
          </svg>
          <div className="flex justify-between text-3xs text-muted-foreground">
            <span>
              {formatDateTimeShort(new Date(minTime).toISOString(), timeZone, hour12, locale)}
            </span>
            <span>
              {formatDateTimeShort(new Date(maxTime).toISOString(), timeZone, hour12, locale)}
            </span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
