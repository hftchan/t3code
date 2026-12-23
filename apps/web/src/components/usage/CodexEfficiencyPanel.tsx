import { stripThinkingSuffix } from "./usageQuotaRates";
import type { CodexEfficiency } from "@t3tools/contracts";
import { formatUsd } from "@t3tools/shared/usageFormat";

import { useGT, useLocale } from "gt-react";

function hoursLabel(hours: number | null): string {
  if (hours === null || !Number.isFinite(hours)) return "-";
  if (hours < 1) return `${Math.round(hours * 60)}m`;
  if (hours < 48) return `${hours.toFixed(1)}h`;
  return `${(hours / 24).toFixed(1)}d`;
}

function num(value: number | null, digits: number): string {
  return value === null || !Number.isFinite(value) ? "-" : value.toFixed(digits);
}

export function CodexEfficiencyPanel({ data }: { readonly data: CodexEfficiency | null }) {
  const gt = useGT();
  const locale = useLocale();
  if (data === null || data.groups.length === 0) return null;
  return (
    <details className="space-y-2">
      <summary className="cursor-pointer text-sm font-medium text-foreground">
        {gt`Efficiency by model and reasoning level`}
      </summary>
      <p className="text-xs text-muted-foreground">
        Weekly readings come from provider limits. Estimates use up to 21 days of local requests
        (about 7 days for Antigravity). API dollars estimate equivalent work. Requests left assumes
        the same model and effort.
      </p>
      {data.windows.map((w) => {
        const willRunOut =
          w.hoursToExhaust !== null && w.hoursToReset !== null && w.hoursToExhaust < w.hoursToReset;
        return (
          <p key={w.id} className="text-xs text-muted-foreground">
            <span className="text-foreground">{w.label}</span> {Number(w.usedPercent.toFixed(2))}%{" "}
            {gt`used`} · {gt`resets in`} {hoursLabel(w.hoursToReset)} · {gt`burn`}{" "}
            {num(w.burnPercentPerHour, 2)}
            %/h (24h) · {gt`at this pace, runs out in`} {hoursLabel(w.hoursToExhaust)}
            {willRunOut ? ` — ${gt`before reset`}` : ""}
            {w.unexplainedShare !== undefined &&
            w.unexplainedShare !== null &&
            w.unexplainedShare >= 0.2
              ? ` · ${gt`${{ percent: Math.round(w.unexplainedShare * 100) }}% of the rise came from usage this machine did not record, so its per-model rates are not reliable`}`
              : ""}
          </p>
        );
      })}
      <div className="overflow-x-auto">
        <table className="w-full text-xs tabular-nums">
          <thead className="text-left text-muted-foreground">
            <tr>
              <th className="py-1 pr-3 font-normal">{gt`Model · effort`}</th>
              <th className="pr-3 font-normal">{gt`Reqs`}</th>
              <th className="pr-3 font-normal">{gt`Avg in/out tok`}</th>
              <th className="pr-3 font-normal">{gt`Cache read/write`}</th>
              <th className="pr-3 font-normal">{gt`API $/req`}</th>
              <th className="pr-3 font-normal">{gt`% per req`}</th>
              <th className="pr-3 font-normal">{gt`API $ per 1%`}</th>
              <th className="pr-3 font-normal">{gt`Relative API value`}</th>
              <th className="font-normal">{gt`Reqs left`}</th>
            </tr>
          </thead>
          <tbody>
            {data.groups.map((g) => (
              <tr
                key={`${g.window}@${g.model}@${g.effort}`}
                className={g.confident ? "" : "opacity-60"}
              >
                <td className="py-1 pr-3">
                  <span className="text-muted-foreground">{g.provider}</span>{" "}
                  {stripThinkingSuffix(g.model)} ·{" "}
                  {g.effort === "default" && g.provider === "antigravity"
                    ? g.model.includes("orchestrator")
                      ? gt`Orchestrator`
                      : gt`Unspecified`
                    : g.effort}
                </td>
                <td className="pr-3">{g.requests}</td>
                <td className="pr-3">
                  {g.avgInputTokens.toLocaleString(locale)} /{" "}
                  {g.avgOutputTokens.toLocaleString(locale)}
                </td>
                <td className="pr-3">
                  {g.avgCachedInputTokens === undefined || g.avgCacheWriteTokens === undefined
                    ? "-"
                    : `${g.avgCachedInputTokens.toLocaleString(locale)} / ${g.avgCacheWriteTokens.toLocaleString(locale)}`}
                </td>
                <td className="pr-3">
                  {g.avgCostUsd === null ? gt`unpriced` : formatUsd(g.avgCostUsd, locale)}
                </td>
                <td className="pr-3">
                  {g.avgPctPerRequest === null ? "-" : num(g.avgPctPerRequest, 3) + "%"}
                </td>
                <td className="pr-3">
                  {g.usdPerPct === null ? "-" : formatUsd(g.usdPerPct, locale)}
                </td>
                <td className="pr-3">
                  {!g.confident || g.subsidyVsLowest === null
                    ? "-"
                    : `${g.subsidyVsLowest.toFixed(1)}×`}
                </td>
                <td>
                  {!g.confident || g.requestsLeft === null
                    ? "-"
                    : g.requestsLeft.toLocaleString(locale)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        {gt`Fitted per weekly window from`} {data.windows.reduce((s, w) => s + w.pooledTicks, 0)}{" "}
        {gt`percent ticks over`} {data.samples.weeklySamples}{" "}
        {gt`samples. Dimmed rows are not reliable enough to compare. Relative value compares API dollars per quota point within one window.`}{" "}
        {data.samples.unpricedRequests > 0
          ? `${data.samples.unpricedRequests} ${gt`requests have no API price and are excluded.`}`
          : ""}
      </p>
    </details>
  );
}
