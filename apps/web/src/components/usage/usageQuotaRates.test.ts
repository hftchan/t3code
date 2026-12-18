import type { LimitPool, LimitPoolWindow } from "@t3tools/shared/usageLimits";
import type { CodexEfficiency } from "@t3tools/contracts";
import type { HourlyTotals, ModelTotals } from "@t3tools/shared/usageMerge";
import { describe, expect, it } from "vite-plus/test";

import { groupsForModel } from "./usageEfficiencyColumns";
import { codexObservedRate, mergeModelsByBaseName, weeklyQuotaRates } from "./usageQuotaRates";

const HOUR_MS = 60 * 60_000;
const DAY_MS = 24 * HOUR_MS;
const NOW = Date.parse("2026-12-05T12:00:00.000Z");

function hour(startMs: number, provider: string, tokens: number, costUsd: number): HourlyTotals {
  return {
    day: "2026-12-05",
    hourStart: new Date(startMs).toISOString(),
    costUsd,
    totalTokens: tokens,
    byProvider: new Map([
      [provider, { costUsd, totalTokens: tokens }],
    ]) as HourlyTotals["byProvider"],
  };
}

function weekly(usedPercent: number, resetsAtMs: number): LimitPoolWindow {
  const member = {
    account: {},
    refillPercent: 0,
    window: {
      id: "weekly",
      kind: "weekly",
      label: "Weekly",
      usedPercent,
      resetsAt: new Date(resetsAtMs).toISOString(),
    },
  };
  return {
    id: "weekly",
    kind: "weekly",
    label: "Weekly",
    members: [member],
    usedPercent,
  } as unknown as LimitPoolWindow;
}

function pool(driver: string, windows: LimitPoolWindow[]): LimitPool {
  return { driver, accounts: [], windows } as unknown as LimitPool;
}

describe("weeklyQuotaRates", () => {
  it("reads a provider's tokens and cost per 1% of its weekly limit", () => {
    const rates = weeklyQuotaRates(
      [pool("claudeAgent", [weekly(10, NOW + 3 * DAY_MS)])],
      [hour(NOW - HOUR_MS, "claude", 1_000_000, 5)],
    );
    expect(rates.get("claude" as never)).toEqual({ tokensPerPct: 100_000, costPerPct: 0.5 });
  });

  it("uses the tightest weekly window of a pool", () => {
    const rates = weeklyQuotaRates(
      [pool("claudeAgent", [weekly(10, NOW + 3 * DAY_MS), weekly(40, NOW + 3 * DAY_MS)])],
      [hour(NOW - HOUR_MS, "claude", 4_000_000, 8)],
    );
    expect(rates.get("claude" as never)?.tokensPerPct).toBe(100_000);
  });

  it("maps antigravity's pool to antigravity usage", () => {
    const rates = weeklyQuotaRates(
      [pool("antigravity", [weekly(20, NOW + 2 * DAY_MS)])],
      [hour(NOW - HOUR_MS, "antigravity", 2_000_000, 1)],
    );
    expect(rates.get("antigravity" as never)?.tokensPerPct).toBe(100_000);
  });

  it("gives no rate to a provider without a limit pool", () => {
    const rates = weeklyQuotaRates(
      [pool("claudeAgent", [weekly(10, NOW + 3 * DAY_MS)])],
      [hour(NOW - HOUR_MS, "gemini", 1_000_000, 1)],
    );
    expect(rates.has("gemini" as never)).toBe(false);
  });

  it("gives no rate when the limit has no reset time, or too little of it is used", () => {
    const noReset = weeklyQuotaRates(
      [pool("claudeAgent", [{ ...weekly(10, NOW), members: [] } as unknown as LimitPoolWindow])],
      [hour(NOW - HOUR_MS, "claude", 1_000_000, 1)],
    );
    expect(noReset.has("claude" as never)).toBe(false);

    const barelyUsed = weeklyQuotaRates(
      [pool("claudeAgent", [weekly(1, NOW + 3 * DAY_MS)])],
      [hour(NOW - HOUR_MS, "claude", 1_000_000, 1)],
    );
    expect(barelyUsed.get("claude" as never)?.tokensPerPct ?? null).toBeNull();
  });
});

it("compares only observed Codex spend and quota changes in the same window", () => {
  const base = { scope: "a", percent: 20, cost: 5, tokens: 100 };
  const current = { scope: "a", percent: 24, cost: 7, tokens: 500 };
  expect(codexObservedRate(base, current)).toEqual({ costPerPct: 0.5, tokensPerPct: 100 });
  expect(codexObservedRate(base, { ...current, percent: 22 })).toBeNull();
  expect(codexObservedRate(base, { ...current, scope: "b" })).toBe("start");
  expect(codexObservedRate(base, { ...current, cost: 2 })).toBe("start");
});

it("combines Neon totals and exposes default and medium as separate effort rows", () => {
  const usage = (model: string, totalTokens: number, costUsd: number): ModelTotals => ({
    model,
    provider: "antigravity",
    totalTokens,
    costUsd,
    tokens: {
      uncachedInputTokens: totalTokens,
      cachedInputTokens: 0,
      cacheCreationTokens: 0,
      outputTokens: 0,
      reasoningTokens: 0,
    },
    records: 1,
    unpricedRecords: 0,
    unpricedTokens: 0,
    tokenShare: 0,
    costShare: 0,
  });
  const models = mergeModelsByBaseName([
    usage("gemini-4-neon", 1000, 2),
    usage("gemini-4-neon-medium", 2000, 1),
  ]);
  expect(models).toHaveLength(1);
  expect(models[0]).toMatchObject({ model: "gemini-4-neon", totalTokens: 3000, costUsd: 3, records: 2 });

  const efficiency = {
    groups: [
      { provider: "antigravity", model: "gemini-4-neon", effort: "default" },
      { provider: "antigravity", model: "gemini-4-neon-medium", effort: "medium" },
      { provider: "antigravity", model: "gemini-4-neon-preview", effort: "default" },
    ],
  } as CodexEfficiency;
  expect(groupsForModel(efficiency, "antigravity", models[0]!.model, true).map((g) => g.effort))
    .toEqual(["default", "medium"]);
});
