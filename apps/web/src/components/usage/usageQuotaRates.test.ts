import type { LimitPool, LimitPoolWindow } from "@t3tools/shared/usageLimits";
import type { HourlyTotals } from "@t3tools/shared/usageMerge";
import { describe, expect, it } from "vite-plus/test";

import { weeklyQuotaRates } from "./usageQuotaRates";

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
