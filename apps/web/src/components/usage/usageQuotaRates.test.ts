import type { LimitPool, LimitPoolWindow } from "@t3tools/shared/usageLimits";
import type { CodexEfficiency } from "@t3tools/contracts";
import type { HourlyTotals, ModelTotals } from "@t3tools/shared/usageMerge";
import { describe, expect, it } from "vite-plus/test";

import { groupsForModel } from "./usageEfficiencyColumns";
import type { UsageLimitSampleWindow } from "@t3tools/contracts";
import {
  codexObservedRate,
  driverSessionWeeklyConversion,
  mergeModelsByBaseName,
  weeklyQuotaRates,
} from "./usageQuotaRates";
import { sessionWeeklyLines } from "./SessionWeeklyConversionPanel";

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
    expect(rates.get("claude" as never)).toEqual({
      tokensPerPct: 100_000,
      costPerPct: 0.5,
      method: "cumulative",
    });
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
  } as unknown as CodexEfficiency;
  expect(groupsForModel(efficiency, "antigravity", models[0]!.model, true).map((g) => g.effort))
    .toEqual(["default", "medium"]);
});

function series(
  driver: string,
  windowId: string,
  kind: "session" | "weekly",
  points: ReadonlyArray<readonly [number, number]>,
  resetsAtMs: number | null,
): UsageLimitSampleWindow {
  return {
    instanceId: driver,
    driver,
    windowId,
    kind,
    windowDurationMins: kind === "weekly" ? 10080 : 300,
    samples: points.map(([atMs, usedPercent]) => ({ atMs, usedPercent, resetsAtMs })),
  };
}

describe("weeklyQuotaRates with limit samples", () => {
  const resetsAt = NOW + 3 * DAY_MS;
  const claudeWeekly = (id: string) => ({
    ...weekly(73, resetsAt),
    members: [
      {
        ...weekly(73, resetsAt).members[0]!,
        window: { ...weekly(73, resetsAt).members[0]!.window, id },
      },
    ],
  });

  it("measures from the movement of a window first seen at 73%, not from 73%", () => {
    // Seen at 70% -> 73% over two hours; 300k tokens / $3 used in those hours.
    const samples = [
      series(
        "claudeAgent",
        "seven_day",
        "weekly",
        [
          [NOW - 2 * HOUR_MS, 70],
          [NOW, 74],
        ],
        resetsAt,
      ),
    ];
    const rates = weeklyQuotaRates(
      [pool("claudeAgent", [claudeWeekly("seven_day")])],
      [
        hour(NOW - 2 * HOUR_MS, "claude", 200_000, 2),
        hour(NOW - HOUR_MS, "claude", 200_000, 2),
        hour(NOW - 5 * HOUR_MS, "claude", 9_000_000, 90),
      ],
      samples,
    );
    expect(rates.get("claude" as never)).toMatchObject({
      method: "samples",
      tokensPerPct: 100_000,
      costPerPct: 1,
      sampleCount: 2,
      spanMs: 2 * HOUR_MS,
    });
  });

  it("falls back to the cumulative rate when the samples barely moved or are for another window", () => {
    const hourly = [hour(NOW - HOUR_MS, "claude", 7_300_000, 73)];
    const barely = weeklyQuotaRates(
      [pool("claudeAgent", [claudeWeekly("seven_day")])],
      hourly,
      [series("claudeAgent", "seven_day", "weekly", [[NOW - HOUR_MS, 72], [NOW, 73]], resetsAt)],
    );
    expect(barely.get("claude" as never)).toMatchObject({ method: "cumulative", tokensPerPct: 100_000 });
    const other = weeklyQuotaRates(
      [pool("claudeAgent", [claudeWeekly("seven_day")])],
      hourly,
      [series("claudeAgent", "other", "weekly", [[NOW - HOUR_MS, 10], [NOW, 40]], resetsAt)],
    );
    expect(other.get("claude" as never)?.method).toBe("cumulative");
  });
});

describe("session to weekly conversion", () => {
  const T0 = NOW - 6 * HOUR_MS;
  const sessionPoints: Array<readonly [number, number]> = [
    [T0, 0],
    [T0 + HOUR_MS, 20],
    [T0 + 2 * HOUR_MS, 50],
  ];
  const weeklyPoints: Array<readonly [number, number]> = [
    [T0, 10],
    [T0 + HOUR_MS, 11],
    [T0 + 2 * HOUR_MS, 12.5],
  ];

  it("converts 1% of a session to a share of the weekly limit and reports samples and span", () => {
    const windows = [
      series("codex", "primary", "session", sessionPoints, null),
      series("codex", "secondary", "weekly", weeklyPoints, null),
    ];
    const conversion = driverSessionWeeklyConversion(windows, "codex");
    expect(conversion?.weeklyPerSession).toBeCloseTo(2.5 / 50);
    expect(conversion?.samples).toBe(3);
    expect(sessionWeeklyLines(windows)).toEqual([
      { label: "Codex", weeklyPerSession: expect.closeTo(0.05, 5), samples: 3, span: "2h 0m" },
    ]);
  });

  it("is hidden until the session has moved enough, and for other drivers", () => {
    const small = [
      series("claudeAgent", "five_hour", "session", [[T0, 0], [T0 + HOUR_MS, 5]], null),
      series("claudeAgent", "seven_day", "weekly", [[T0, 10], [T0 + HOUR_MS, 11]], null),
    ];
    expect(sessionWeeklyLines(small)).toEqual([]);
    expect(driverSessionWeeklyConversion(small, "antigravity")).toBeNull();
    expect(sessionWeeklyLines([])).toEqual([]);
  });
});
