import { describe, expect, it } from "vite-plus/test";
import {
  antigravityEffort,
  antigravityWindow,
  computeEfficiency,
  efficiencyGrants,
  type EfficiencyRequest,
} from "./codexEfficiency.ts";

const H = 3.6e6;
const req = (
  timeMs: number,
  effort: string,
  costUsd: number | null,
  window = "codex",
): EfficiencyRequest => ({
  timeMs,
  provider: window,
  window,
  model: "m",
  effort,
  count: 1,
  inputTokens: 1000,
  outputTokens: 10,
  costUsd,
});

describe("computeEfficiency", () => {
  it("attributes percent ticks to the costlier-per-percent group, per window", () => {
    const requests: EfficiencyRequest[] = [];
    const weekly = [{ timeMs: 0, usedPercent: 0, resetsAt: "r" }];
    for (let i = 1; i <= 48; i++) {
      requests.push(req(i * H - 10, i % 2 ? "high" : "low", i % 2 ? 1 : 4));
      weekly.push({ timeMs: i * H, usedPercent: i, resetsAt: "r" });
    }
    requests.push(req(5, "high", 1, "claude"));
    const out = computeEfficiency({ requests, weekly: { codex: weekly }, nowMs: 49 * H });
    const high = out.groups.find((g) => g.window === "codex" && g.effort === "high")!;
    const low = out.groups.find((g) => g.window === "codex" && g.effort === "low")!;
    expect(high.usdPerPct).toBeCloseTo(1, 1);
    expect(low.usdPerPct).toBeCloseTo(4, 1);
    expect(low.subsidyVsLowest).toBeCloseTo(4, 0);
    expect(out.windows.find((w) => w.id === "codex")?.usedPercent).toBe(48);
    expect(out.groups.find((g) => g.window === "claude")?.usdPerPct).toBeNull();
  });

  it("withholds confidence when the meter also rises without local usage", () => {
    const requests: EfficiencyRequest[] = [];
    const weekly = [{ timeMs: 0, usedPercent: 0, resetsAt: "r" }];
    for (let i = 1; i <= 60; i++) {
      if (i % 3 !== 0) requests.push(req(i * H - 10, "high", 1));
      weekly.push({ timeMs: i * H, usedPercent: i, resetsAt: "r" });
    }
    const out = computeEfficiency({ requests, weekly: { codex: weekly }, nowMs: 61 * H });
    expect(out.windows.find((w) => w.id === "codex")?.unexplainedShare).toBeCloseTo(1 / 3, 1);
    expect(out.groups[0]).toMatchObject({ confident: false, subsidyVsLowest: null });
  });

  it("leaves unpriced groups unfitted", () => {
    const out = computeEfficiency({
      requests: [req(1, "low", null)],
      weekly: {},
      nowMs: 10,
    });
    expect(out.groups[0]!.usdPerPct).toBeNull();
    expect(out.samples.unpricedRequests).toBe(1);
  });

  it("derives antigravity effort and window from the model id", () => {
    expect(antigravityEffort("gemini-3-pro-high")).toBe("high");
    expect(antigravityEffort("gemini-4-helium-xhigh")).toBe("xhigh");
    expect(antigravityEffort("gemini-4-neon-medium")).toBe("medium");
    expect(antigravityEffort("gemini-3-flash")).toBe("default");
    expect(antigravityWindow("claude-opus-5-5-thinking")).toBe("agy-3p");
    expect(antigravityWindow("gemini-3-pro-low")).toBe("agy-gemini");
  });
});

it("excludes unmatched movement and clears pending cost at resets", () => {
  const weekly = [0, 1, 2, 3, 4, 5].map((i) => ({
    timeMs: i * H,
    usedPercent: [0, 5, 5, 0, 1, 2][i]!,
    resetsAt: i < 3 ? "old" : "new",
  }));
  const requests = [req(1.5 * H, "low", 100), req(3.5 * H, "low", 2), req(4.5 * H, "low", 2)];
  const out = computeEfficiency({ requests, weekly: { codex: weekly }, nowMs: 6 * H });
  expect(out.windows[0]?.usdPerPct).toBe(2);
  expect(out.windows[0]?.pooledTicks).toBe(2);
});

it("does not infer separate rates from inseparable effort levels", () => {
  const weekly = [0, 1, 2].map((i) => ({
    timeMs: i * H,
    usedPercent: i,
    resetsAt: new Date(10 * H + i * 1000).toISOString(),
  }));
  const requests = [1, 2].flatMap((i) => [req(i * H, "low", 1), req(i * H, "high", 2)]);
  const out = computeEfficiency({ requests, weekly: { codex: weekly }, nowMs: 3 * H });
  expect(out.windows[0]?.usdPerPct).toBe(3);
  expect(out.groups.every((g) => g.usdPerPct === null)).toBe(true);
});

it("counts an instance without an enabled value as on", () => {
  expect(
    efficiencyGrants({
      claudeAgent: { driver: "claudeAgent", usageAccess: "allowed" },
      codex: { driver: "codex", enabled: false, usageAccess: "allowed" },
      antigravity: { driver: "antigravity", enabled: true },
    }),
  ).toEqual(["claudeAgent"]);
});
