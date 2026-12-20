import type { LimitPool, LimitPoolWindow } from "@t3tools/shared/usageLimits";
import type { CodexEfficiency } from "@t3tools/contracts";
import type { HourlyTotals, ModelTotals } from "@t3tools/shared/usageMerge";
import { describe, expect, it } from "vite-plus/test";

import { groupsForModel } from "./usageEfficiencyColumns";
import type { UsageLimitSampleWindow } from "@t3tools/contracts";
import {
  codexObservedRate,
  driverSessionWeeklyConversion,
  mergeCodexEfficiency,
  mergeLimitSampleWindows,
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
  const variants = ["extra-low", "minimal", "none", "low", "medium", "high", "xhigh"].map((level) =>
    usage("gemini-4-helium-" + level, 10, 2),
  );
  const combined = mergeModelsByBaseName(variants);
  expect(combined).toHaveLength(1);
  expect(combined[0]).toMatchObject({
    model: "gemini-4-helium",
    records: 7,
    totalTokens: 70,
    costUsd: 14,
  });
  const calibration = { groups: variants } as unknown as CodexEfficiency;
  expect(groupsForModel(calibration, "antigravity", "gemini-4-helium", true)).toHaveLength(7);
  expect(groupsForModel(calibration, "antigravity", "gemini-4-helium", false)).toHaveLength(0);
  const models = mergeModelsByBaseName([
    usage("gemini-4-neon", 1000, 2),
    usage("gemini-4-neon-medium", 2000, 1),
  ]);
  expect(models).toHaveLength(1);
  expect(models[0]).toMatchObject({
    model: "gemini-4-neon",
    totalTokens: 3000,
    costUsd: 3,
    records: 2,
  });

  const efficiency = {
    groups: [
      { provider: "antigravity", model: "gemini-4-neon", effort: "default" },
      { provider: "antigravity", model: "gemini-4-neon-medium", effort: "medium" },
      { provider: "antigravity", model: "gemini-4-neon-preview", effort: "default" },
    ],
  } as unknown as CodexEfficiency;
  expect(
    groupsForModel(efficiency, "antigravity", models[0]!.model, true).map((g) => g.effort),
  ).toEqual(["default", "medium"]);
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
    const barely = weeklyQuotaRates([pool("claudeAgent", [claudeWeekly("seven_day")])], hourly, [
      series(
        "claudeAgent",
        "seven_day",
        "weekly",
        [
          [NOW - HOUR_MS, 72],
          [NOW, 73],
        ],
        resetsAt,
      ),
    ]);
    expect(barely.get("claude" as never)).toMatchObject({
      method: "cumulative",
      tokensPerPct: 100_000,
    });
    const other = weeklyQuotaRates([pool("claudeAgent", [claudeWeekly("seven_day")])], hourly, [
      series(
        "claudeAgent",
        "other",
        "weekly",
        [
          [NOW - HOUR_MS, 10],
          [NOW, 40],
        ],
        resetsAt,
      ),
    ]);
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
      series(
        "claudeAgent",
        "five_hour",
        "session",
        [
          [T0, 0],
          [T0 + HOUR_MS, 5],
        ],
        null,
      ),
      series(
        "claudeAgent",
        "seven_day",
        "weekly",
        [
          [T0, 10],
          [T0 + HOUR_MS, 11],
        ],
        null,
      ),
    ];
    expect(sessionWeeklyLines(small)).toEqual([]);
    expect(driverSessionWeeklyConversion(small, "antigravity")).toBeNull();
    expect(sessionWeeklyLines([])).toEqual([]);
  });
});

describe("multi-environment calibration merges", () => {
  const T0 = NOW - 6 * HOUR_MS;

  it("unions and deduplicates limit samples across environments within 1-minute buckets", () => {
    const g14 = {
      generatedAt: "2026-12-20T09:00:00.000Z",
      windows: [
        series(
          "codex",
          "weekly",
          "weekly",
          [
            [T0, 10],
            [T0 + HOUR_MS, 15],
          ],
          NOW + DAY_MS,
        ),
      ],
    };
    const minipc = {
      generatedAt: "2026-12-20T09:05:00.000Z",
      windows: [
        // Same minute bucket as G14's second point, slightly higher usedPercent wins.
        series(
          "codex",
          "weekly",
          "weekly",
          [
            [T0 + HOUR_MS + 10_000, 16],
            [T0 + 2 * HOUR_MS, 20],
          ],
          NOW + DAY_MS,
        ),
      ],
    };

    const merged = mergeLimitSampleWindows([g14, minipc]);
    expect(merged?.generatedAt).toBe("2026-12-20T09:05:00.000Z");
    expect(merged?.windows).toHaveLength(1);
    expect(merged?.windows[0]?.samples.map((s) => s.usedPercent)).toEqual([10, 16, 20]);
  });

  it("returns null when all limit sample inputs are null", () => {
    expect(mergeLimitSampleWindows([null, null])).toBeNull();
  });

  it("merges codex efficiency with pooledTicks-weighted window rates and request-weighted groups", () => {
    const g14: CodexEfficiency = {
      generatedAt: "2026-12-20T09:00:00.000Z",
      windows: [
        {
          id: "codex",
          label: "Codex weekly",
          usedPercent: 40,
          resetsAt: "2026-12-27T03:00:00.000Z",
          hoursToReset: 100,
          burnPercentPerHour: 1,
          hoursToExhaust: 60,
          pooledTicks: 10,
          usdPerPct: 0.8,
          tokensPerPct: 1_000_000,
        },
      ],
      groups: [
        {
          provider: "codex",
          window: "codex",
          model: "gpt-5",
          effort: "high",
          requests: 10,
          avgInputTokens: 1000,
          avgOutputTokens: 100,
          avgCostUsd: 0.1,
          pctPerUsd: 1,
          usdPerPct: 1,
          avgPctPerRequest: 0.1,
          requestsLeft: 600,
          subsidyVsLowest: 1,
          confident: true,
        },
      ],
      samples: { weeklySamples: 475, unpricedRequests: 2 },
    };
    const minipc: CodexEfficiency = {
      generatedAt: "2026-12-20T09:05:00.000Z",
      windows: [
        {
          id: "codex",
          label: "Codex weekly",
          usedPercent: 42,
          resetsAt: "2026-12-27T03:00:00.000Z",
          hoursToReset: 99,
          burnPercentPerHour: 2,
          hoursToExhaust: 29,
          pooledTicks: 30,
          usdPerPct: 1.2,
          tokensPerPct: 2_000_000,
        },
      ],
      groups: [
        {
          provider: "codex",
          window: "codex",
          model: "gpt-5",
          effort: "high",
          requests: 30,
          avgInputTokens: 2000,
          avgOutputTokens: 300,
          avgCostUsd: 0.3,
          pctPerUsd: 2,
          usdPerPct: 0.5,
          avgPctPerRequest: 0.6,
          requestsLeft: 96,
          subsidyVsLowest: 1,
          confident: false,
        },
      ],
      samples: { weeklySamples: 451, unpricedRequests: 3 },
    };

    const merged = mergeCodexEfficiency([g14, minipc]);
    expect(merged).not.toBeNull();
    const codex = merged!.windows.find((w) => w.id === "codex")!;
    expect(codex.usedPercent).toBe(42);
    expect(codex.pooledTicks).toBe(30);
    // (0.8 * 10 + 1.2 * 30) / 40 = 1.1
    expect(codex.usdPerPct).toBeCloseTo(1.1, 6);
    // (1M * 10 + 2M * 30) / 40 = 1.75M
    expect(codex.tokensPerPct).toBeCloseTo(1_750_000, 0);
    expect(merged!.samples.weeklySamples).toBe(475);
    expect(merged!.samples.unpricedRequests).toBe(5);
    expect(merged!.groups[0]?.requests).toBe(40);
    expect(merged!.groups[0]?.avgInputTokens).toBe(1750);
    expect(merged!.groups[0]?.confident).toBe(true);
  });
});
