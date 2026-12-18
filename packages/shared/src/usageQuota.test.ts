// oxlint-disable effecttsgo/global-date -- Fixed instants keep the hourly-bucket and window-start assertions deterministic.
import type { UsageProviderKind } from "@t3tools/contracts";
import { describe, expect, it } from "vite-plus/test";

import type { HourlyTotals } from "./usageMerge.ts";
import {
  percentGained,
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
const CODEX = "codex" as UsageProviderKind;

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
    hour(T0 - 2 * HOUR_MS, { claude: { tokens: 100, costUsd: 1 }, codex: { tokens: 1 } }),
    hour(T0 - HOUR_MS, { claude: { tokens: 200, costUsd: 2 } }),
    hour(T0, { claude: { tokens: 400, costUsd: 4 }, codex: { tokens: 8, costUsd: 0.5 } }),
  ];

  it("sums one provider's tokens and cost from the window start", () => {
    expect(usageSince(hourly, CLAUDE, T0 - 2 * HOUR_MS)).toEqual({ tokens: 700, costUsd: 7 });
    expect(usageSince(hourly, CODEX, T0 - 2 * HOUR_MS)).toEqual({ tokens: 9, costUsd: 0.5 });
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
      quotaRate({ kind: "session", usedPercent: 20, resetsAtMs: T0 + 2 * HOUR_MS }, CLAUDE, hourly),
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

import {
  quotaRateFromSamples,
  usageBetween,
  weeklyPercentPerSessionPercent,
  type LimitSample,
} from "./usageQuota.ts";

describe("delta-based quota calibration", () => {
  const hourStart = (h: number) => new Date(Date.UTC(2026, 11, 18, h)).toISOString();
  const hourly = [10, 11, 12, 13].map((h) => ({
    day: "2026-12-18",
    hourStart: hourStart(h),
    totalTokens: 1000,
    costUsd: 1,
    byProvider: new Map([["claudeAgent", { totalTokens: 1000, costUsd: 1 }]]),
  })) as never;
  const at = (h: number) => Date.UTC(2026, 11, 18, h);
  const reset = Date.UTC(2026, 11, 23);

  it("prorates the hours at the edges", () => {
    const used = usageBetween(hourly, "claudeAgent" as never, at(10) + 30 * 60_000, at(12));
    expect(used.costUsd).toBeCloseTo(1.5);
  });

  it("uses only the movement seen, not the level it started at", () => {
    const samples: LimitSample[] = [
      { atMs: at(10), usedPercent: 71, resetsAtMs: reset },
      { atMs: at(13), usedPercent: 75, resetsAtMs: reset },
    ];
    const rate = quotaRateFromSamples(samples, "claudeAgent" as never, hourly);
    expect(rate?.costPerPct).toBeCloseTo(3 / 4);
  });

  it("gives no rate for movement under the noise floor", () => {
    const samples: LimitSample[] = [
      { atMs: at(10), usedPercent: 73, resetsAtMs: reset },
      { atMs: at(13), usedPercent: 75, resetsAtMs: reset },
    ];
    expect(quotaRateFromSamples(samples, "claudeAgent" as never, hourly)).toBeNull();
  });

  it("converts 1% of the session into weekly percent, ignoring session resets", () => {
    const s = (h: number, p: number): LimitSample => ({ atMs: at(h), usedPercent: p, resetsAtMs: null });
    const session = [s(0, 0), s(1, 50), s(2, 100), s(3, 0), s(4, 40), s(5, 60)];
    const weekly = [s(0, 10), s(2, 20), s(5, 26)];
    expect(weeklyPercentPerSessionPercent(session, weekly)).toBeCloseTo(16 / 160);
  });

  it("counts the first reading after a real window reset, but not a drop within one window", () => {
    const r1 = Date.parse("2026-12-05T05:00:00.000Z");
    const r2 = r1 + 5 * HOUR_MS;
    const s = (h: number, p: number, resetsAtMs: number): LimitSample => ({
      atMs: at(h),
      usedPercent: p,
      resetsAtMs,
    });
    // 0 -> 90, reset (new window already at 8), 8 -> 20: 90 + 8 + 12 gained.
    expect(percentGained([s(0, 0, r1), s(1, 90, r1), s(2, 8, r2), s(3, 20, r2)])).toBe(110);
    // A correction 90 -> 88 inside one window adds nothing and jitter in resetsAt is not a reset.
    expect(percentGained([s(0, 0, r1), s(1, 90, r1), s(2, 88, r1 + 400)])).toBe(90);
  });
});
