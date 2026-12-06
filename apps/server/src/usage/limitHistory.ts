import type { ServerProvider } from "@t3tools/contracts";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Schedule from "effect/Schedule";

/** One session or weekly limit window, as the provider reported it at one sample. */
export interface LimitHistoryRecord {
  readonly at: string;
  readonly instanceId: string;
  readonly driver: string;
  readonly windowId: string;
  readonly modelIds: ReadonlyArray<string>;
  readonly kind: "session" | "weekly";
  readonly usedPercent: number;
  readonly resetsAt: string | null;
  readonly windowDurationMins: number | null;
}

export const LIMIT_HISTORY_INTERVAL = Duration.minutes(5);

/** The session and weekly windows currently reported, deduplicated per driver+window+reading. */
export function collectLimitReadings(
  providers: ReadonlyArray<ServerProvider>,
): ReadonlyArray<LimitHistoryRecord> {
  const seen = new Set<string>();
  return providers.flatMap((provider) => {
    const limits = provider.usageLimits;
    if (limits === undefined || limits.unavailable !== undefined) return [];
    return limits.windows.flatMap((window) => {
      // Gemini Web's fyb bridge windows are not tracked; the bridge is deprecated.
      if ((window.kind !== "session" && window.kind !== "weekly") || window.id.startsWith("fyb-")) {
        return [];
      }
      const resetsAt = window.resetsAt ?? null;
      const dedupeKey = `${provider.driver}:${window.id}:${window.usedPercent}:${resetsAt ?? ""}`;
      if (seen.has(dedupeKey)) return [];
      seen.add(dedupeKey);
      return [
        {
          at: limits.checkedAt,
          instanceId: provider.instanceId,
          driver: provider.driver,
          windowId: window.id,
          modelIds: window.modelIds ?? [],
          kind: window.kind,
          usedPercent: window.usedPercent,
          resetsAt,
          windowDurationMins: window.windowDurationMins ?? null,
        },
      ];
    });
  });
}

/** Refreshes the limits, then appends one row per tracked window to `file`. */
export const sampleLimitHistory = Effect.fn("usage.limitHistory.sample")(function* (input: {
  readonly file: string;
  readonly refresh: Effect.Effect<void>;
  readonly getProviders: Effect.Effect<ReadonlyArray<ServerProvider>>;
}) {
  yield* input.refresh;
  const readings = collectLimitReadings(yield* input.getProviders);
  if (readings.length === 0) return;
  const fileSystem = yield* FileSystem.FileSystem;
  const lines = readings.map((record) => `${JSON.stringify(record)}\n`).join("");
  yield* fileSystem.writeFileString(input.file, lines, { flag: "a" }).pipe(
    Effect.catch((error) =>
      Effect.logWarning("usage limit history append failed", { error }).pipe(
        Effect.annotateLogs({ scope: "usage-limit-history" }),
      ),
    ),
  );
});

/** Samples now, then every LIMIT_HISTORY_INTERVAL, for as long as the server runs. */
export const runLimitHistory = (input: {
  readonly file: string;
  readonly refresh: Effect.Effect<void>;
  readonly getProviders: Effect.Effect<ReadonlyArray<ServerProvider>>;
}) => sampleLimitHistory(input).pipe(Effect.repeat(Schedule.spaced(LIMIT_HISTORY_INTERVAL)));
