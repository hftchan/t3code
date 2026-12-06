// @effect-diagnostics globalDate:off -- Fixed instants keep the hourly-bucket and window-start assertions deterministic.
import type { UsageProviderKind } from "@t3tools/contracts";
import { describe, expect, it } from "vite-plus/test";

import type { HourlyTotals } from "./usageMerge.ts";
import {
  percentOfLimit,
  perPercent,
  quotaRate,
  quotaWindowStartMs,
  usageSince,
} from "./usageQuota.ts";

const HOUR_MS = 60 * 60_000;
const DAY_MS = 24 * HOUR_MS;
const T0 = Date.parse("2026-12-05T00:00:00.000Z");
const CLAUDE = "claude" as UsageProviderKind;
const GEMINI = "gemini" as UsageProviderKind;

function hour(
  startMs: number,
  byProvider: Record<string, { tokens: number; costUsd?: number }>,
): HourlyTotals {
  const entries = Object.entries(byProvider);
  return {
    day: "2026-12-05",
    hourStart: new Date(startMs).toISOString(),
    costUsd: entries.reduce((sum, [, value]) => sum + (value.costUsd ?? 0), 0),
    totalTokens: entries.reduce((sum, [, value]) => sum + value.tokens, 0),
    byProvider: new Map(
      entries.map(([provider, value]) => [
        provider as UsageProviderKind,
        { costUsd: value.costUsd ?? 0, totalTokens: value.tokens },
      ]),
    ),
  };
}

describe("quotaWindowStartMs", () => {
  it("uses the reported duration when present", () => {
    expect(quotaWindowStartMs(T0 + DAY_MS, "weekly", 2 * 24 * 60)).toBe(T0 - DAY_MS);
  });

  it("falls back to 5 hours for the session and 7 days for the weekly window", () => {
    expect(quotaWindowStartMs(T0, "session")).toBe(T0 - 5 * HOUR_MS);
    expect(quotaWindowStartMs(T0, "weekly", null)).toBe(T0 - 7 * DAY_MS);
    expect(quotaWindowStartMs(T0, "weekly", 0)).toBe(T0 - 7 * DAY_MS);
  });
});

describe("perPercent", () => {
  it("divides an amount by the percent used", () => {
    expect(perPercent(1_000_000, 10)).toBe(100_000);
  });

  it("returns null below the minimum share used, or with nothing used", () => {
    expect(perPercent(1_000_000, 2)).toBeNull();
    expect(perPercent(1_000_000, 0)).toBeNull();
    expect(perPercent(0, 50)).toBeNull();
  });
});

describe("percentOfLimit", () => {
  it("converts tokens to a percent of the limit", () => {
    expect(percentOfLimit(250_000, 100_000)).toBe(2.5);
  });

  it("has no answer without a rate", () => {
    expect(percentOfLimit(250_000, null)).toBeNull();
    expect(percentOfLimit(250_000, 0)).toBeNull();
  });
});

describe("usageSince", () => {
  const hourly = [
    hour(T0 - 2 * HOUR_MS, { claude: { tokens: 100, costUsd: 1 }, gemini: { tokens: 1 } }),
    hour(T0 - HOUR_MS, { claude: { tokens: 200, costUsd: 2 } }),
    hour(T0, { claude: { tokens: 400, costUsd: 4 }, gemini: { tokens: 8, costUsd: 0.5 } }),
  ];

  it("sums one provider's tokens and cost from the window start", () => {
    expect(usageSince(hourly, CLAUDE, T0 - 2 * HOUR_MS)).toEqual({ tokens: 700, costUsd: 7 });
    expect(usageSince(hourly, GEMINI, T0 - 2 * HOUR_MS)).toEqual({ tokens: 9, costUsd: 0.5 });
  });

  it("counts a partly covered hour in full", () => {
    expect(usageSince(hourly, CLAUDE, T0 - HOUR_MS / 2).tokens).toBe(600);
  });

  it("ignores hours that ended before the window start", () => {
    expect(usageSince(hourly, CLAUDE, T0 - HOUR_MS).tokens).toBe(600);
  });
});

describe("quotaRate", () => {
  it("returns tokens and cost per 1% of the window's own limit", () => {
    const hourly = [
      hour(T0 - 3 * HOUR_MS, { claude: { tokens: 5_000, costUsd: 1 } }),
      hour(T0 - HOUR_MS, { claude: { tokens: 5_000, costUsd: 3 } }),
    ];
    expect(
      quotaRate(
        { kind: "session", usedPercent: 20, resetsAtMs: T0 + 2 * HOUR_MS },
        CLAUDE,
        hourly,
      ),
    ).toEqual({ tokensPerPct: 10_000 / 20, costPerPct: 4 / 20 });
  });

  it("has no rate without a reset time", () => {
    expect(
      quotaRate({ kind: "weekly", usedPercent: 50, resetsAtMs: null }, CLAUDE, [
        hour(T0, { claude: { tokens: 1_000 } }),
      ]),
    ).toBeNull();
  });
});
