import type { ServerProvider } from "@t3tools/contracts";
import * as NodeServices from "@effect/platform-node/NodeServices";
import { describe, expect, it } from "@effect/vitest";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Ref from "effect/Ref";

import { collectLimitReadings, sampleLimitHistory } from "./limitHistory.ts";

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
  it("keeps session and weekly windows, and drops monthly, fyb and unavailable readings", () => {
    const readings = collectLimitReadings([
      provider([
        { id: "five_hour", kind: "session", usedPercent: 12, resetsAt: "2026-12-06T14:00:00.000Z" },
        { id: "seven_day", kind: "weekly", usedPercent: 40, resetsAt: "2026-12-10T00:00:00.000Z" },
        { id: "monthly", kind: "monthly", usedPercent: 3 },
        { id: "fyb-weekly", kind: "weekly", usedPercent: 13 },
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
