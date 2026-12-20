import { stripThinkingSuffix } from "./usageQuotaRates";
import type { CodexEfficiency, CodexEfficiencyGroup, UsageProviderKind } from "@t3tools/contracts";

export interface EfficiencyFigures {
  readonly requests: number;
  readonly avgTokensPerRequest: number;
  readonly avgCostPerRequest: number | null;
  readonly avgPctPerRequest: number | null;
  /** Weekly-limit percent per one million tokens. */
  readonly pctPerMillionTokens: number | null;
  /** API dollars that moved the weekly limit 1%. */
  readonly usdPerPct: number | null;
  readonly subsidyVsLowest: number | null;
  readonly confident: boolean;
}

/** Combines groups (e.g. every effort of one model) request-weighted. Null when nothing matches. */
export function aggregateEfficiency(
  groups: readonly CodexEfficiencyGroup[],
): EfficiencyFigures | null {
  const requests = groups.reduce((sum, g) => sum + g.requests, 0);
  if (requests === 0) return null;
  const tokens = groups.reduce(
    (sum, g) => sum + g.requests * (g.avgInputTokens + g.avgOutputTokens),
    0,
  );
  const priced = groups.filter((g) => g.avgCostUsd !== null);
  const pricedRequests = priced.reduce((sum, g) => sum + g.requests, 0);
  const fitted = groups.filter((g) => g.avgPctPerRequest !== null && g.avgCostUsd !== null);
  const fittedRequests = fitted.reduce((sum, g) => sum + g.requests, 0);
  const fittedPct = fitted.reduce((sum, g) => sum + g.requests * g.avgPctPerRequest!, 0);
  const fittedCost = fitted.reduce((sum, g) => sum + g.requests * g.avgCostUsd!, 0);
  const fittedTokens = fitted.reduce(
    (sum, g) => sum + g.requests * (g.avgInputTokens + g.avgOutputTokens),
    0,
  );
  const subsidies = groups.flatMap((g) => (g.subsidyVsLowest === null ? [] : [g.subsidyVsLowest]));
  return {
    requests,
    avgTokensPerRequest: tokens / requests,
    avgCostPerRequest:
      pricedRequests > 0
        ? priced.reduce((sum, g) => sum + g.requests * g.avgCostUsd!, 0) / pricedRequests
        : null,
    avgPctPerRequest: fittedRequests > 0 ? fittedPct / fittedRequests : null,
    pctPerMillionTokens:
      fittedTokens > 0 && fittedPct > 0 ? (fittedPct / fittedTokens) * 1e6 : null,
    usdPerPct: fittedPct > 0 && fittedCost > 0 ? fittedCost / fittedPct : null,
    subsidyVsLowest: subsidies.length > 0 ? Math.max(...subsidies) : null,
    confident: groups.every((g) => g.confident),
  };
}

/** Groups for one breakdown row; a merged ("One model") row also takes its effort-suffixed variants. */
export function groupsForModel(
  data: CodexEfficiency | null,
  provider: UsageProviderKind,
  model: string,
  merged: boolean,
): readonly CodexEfficiencyGroup[] {
  if (data === null) return [];
  return data.groups.filter(
    (g) =>
      g.provider === provider &&
      (merged
        ? stripThinkingSuffix(g.model) === model
        : provider === "claude" || provider === "codex"
          ? (g.effort === "unknown" ? g.model : `${g.model}-${g.effort}`) === model
          : g.model === model),
  );
}
