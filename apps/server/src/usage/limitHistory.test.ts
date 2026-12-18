import type { ServerProvider } from "@t3tools/contracts";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Ref from "effect/Ref";

import { buildLimitSampleWindows, collectLimitReadings, sampleLimitHistory } from "./limitHistory.ts";

function provider(
  windows: ReadonlyArray<{ id: string; kind: string; usedPercent: number; resetsAt?: string }>,
  unavailable?: true,
): ServerProvider {
  return {
    instanceId: "claude-main",
    driver: "claudeAgent",
    usageLimits: {
      checkedAt: "2026-12-06T10:00:00.000Z",
      windows,
      ...(unavailable ? { unavailable: { reason: "probeFailed" } } : {}),
    },
  } as unknown as ServerProvider;
}

describe("collectLimitReadings", () => {
  it("keeps session and weekly windows, and drops monthly and unavailable readings", () => {
    const readings = collectLimitReadings([
      provider([
        { id: "five_hour", kind: "session", usedPercent: 12, resetsAt: "2026-12-06T14:00:00.000Z" },
        { id: "seven_day", kind: "weekly", usedPercent: 40, resetsAt: "2026-12-10T00:00:00.000Z" },
        { id: "monthly", kind: "monthly", usedPercent: 3 },
      ]),
      provider([{ id: "seven_day", kind: "weekly", usedPercent: 99 }], true),
    ]);

    expect(readings.map((reading) => [reading.windowId, reading.usedPercent])).toEqual([
      ["five_hour", 12],
      ["seven_day", 40],
    ]);
    expect(readings[1]).toMatchObject({
      at: "2026-12-06T10:00:00.000Z",
      instanceId: "claude-main",
      driver: "claudeAgent",
      kind: "weekly",
      resetsAt: "2026-12-10T00:00:00.000Z",
    });
  });
});

it.layer(NodeServices.layer)("sampleLimitHistory", (it) => {
  it.effect("refreshes, then appends every tracked window on each sample", () =>
    Effect.gen(function* () {
      const fileSystem = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const directory = yield* fileSystem.makeTempDirectoryScoped({ prefix: "limit-history-" });
      const file = path.join(directory, "usage-limit-history.jsonl");
      const refreshes = yield* Ref.make(0);
      const providers = [
        provider([
          { id: "five_hour", kind: "session", usedPercent: 10 },
          { id: "seven_day", kind: "weekly", usedPercent: 40 },
        ]),
      ];
      const sample = () =>
        sampleLimitHistory({
          file,
          refresh: Ref.update(refreshes, (count) => count + 1),
          getProviders: Effect.succeed(providers),
        });

      yield* sample();
      yield* sample();

      expect(yield* Ref.get(refreshes)).toBe(2);
      const lines = (yield* fileSystem.readFileString(file)).trim().split("\n");
      expect(lines.map((line) => JSON.parse(line).windowId)).toEqual([
        "five_hour",
        "seven_day",
        "five_hour",
        "seven_day",
      ]);
    }),
  );
});

describe("buildLimitSampleWindows", () => {
  const NOW = Date.parse("2026-12-18T12:00:00.000Z");
  const row = (minutesAgo: number, usedPercent: number, resetsAt: string | null, windowId = "seven_day") =>
    JSON.stringify({
      at: new Date(NOW - minutesAgo * 60_000).toISOString(),
      instanceId: "claudeAgent",
      driver: "claudeAgent",
      windowId,
      modelIds: [],
      kind: windowId === "five_hour" ? "session" : "weekly",
      usedPercent,
      resetsAt,
      windowDurationMins: windowId === "five_hour" ? 300 : 10080,
    });

  it("downsamples flat runs, keeps changes and the last row, and tolerates resetsAt jitter", () => {
    const lines = [
      row(300, 10, "2026-12-23T21:00:00.000Z"),
      row(295, 10, "2026-12-23T21:00:00.123Z"),
      row(290, 10, "2026-12-23T20:59:59.900Z"),
      row(285, 12, "2026-12-23T21:00:00.000Z"),
      row(280, 12, "2026-12-23T21:00:00.000Z"),
      row(5, 12, "2026-12-23T21:00:00.000Z"),
      row(0, 12, "2026-12-23T21:00:00.000Z"),
    ];
    const [series] = buildLimitSampleWindows(lines.join("\n"), NOW);
    expect(series?.samples.map((s) => (NOW - s.atMs) / 60_000)).toEqual([300, 285, 5, 0]);
    expect(series?.samples.map((s) => s.usedPercent)).toEqual([10, 12, 12, 12]);
  });

  it("separates windows, drops rows older than 8 days, torn lines and monthly rows", () => {
    const lines = [
      row(9 * 24 * 60, 1, null),
      "{not json",
      row(60, 5, null, "five_hour"),
      row(60, 20, "2026-12-23T21:00:00.000Z"),
      JSON.stringify({ ...JSON.parse(row(30, 3, null)), kind: "monthly" }),
    ];
    const windows = buildLimitSampleWindows(lines.join("\n"), NOW);
    expect(windows.map((w) => [w.windowId, w.kind, w.samples.length])).toEqual([
      ["five_hour", "session", 1],
      ["seven_day", "weekly", 1],
    ]);
    expect(windows[0]?.samples[0]?.resetsAtMs).toBeNull();
    expect(windows[1]?.windowDurationMins).toBe(10080);
  });

  it("returns nothing for an empty file", () => {
    expect(buildLimitSampleWindows("", NOW)).toEqual([]);
  });
});
