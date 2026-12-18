import type {
  ServerProvider,
  UsageLimitSample,
  UsageLimitSampleWindow,
  UsageLimitSamples,
} from "@t3tools/contracts";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";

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
      if (window.kind !== "session" && window.kind !== "weekly") return [];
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
  yield* fileSystem
    .writeFileString(input.file, lines, { flag: "a" })
    .pipe(
      Effect.catch((error) =>
        Effect.logWarning("usage limit history append failed", { error }).pipe(
          Effect.annotateLogs({ scope: "usage-limit-history" }),
        ),
      ),
    );
});

/** Samples every LIMIT_HISTORY_INTERVAL, starting one interval after boot (no boot sample). */
export const runLimitHistory = (input: {
  readonly file: string;
  readonly refresh: Effect.Effect<void>;
  readonly getProviders: Effect.Effect<ReadonlyArray<ServerProvider>>;
}) =>
  Effect.sleep(LIMIT_HISTORY_INTERVAL).pipe(
    Effect.andThen(sampleLimitHistory(input)),
    Effect.forever,
  );

export const LIMIT_SAMPLES_LOOKBACK_MS = 8 * 24 * 60 * 60_000;
/** Unchanged readings closer together than this are dropped from what is sent to clients. */
export const LIMIT_SAMPLES_MIN_GAP_MS = 30 * 60_000;

/**
 * The last 8 days of session and weekly samples from the history file text, one series per
 * instance+window. Within a series a row is kept when the percent or reset time changed, or when
 * 30 minutes passed since the last kept row; the first and last rows are always kept. Torn or
 * foreign lines are skipped.
 */
export function buildLimitSampleWindows(
  text: string,
  nowMs: number,
): UsageLimitSamples["windows"] {
  const sinceMs = nowMs - LIMIT_SAMPLES_LOOKBACK_MS;
  interface Series {
    readonly head: Omit<UsageLimitSampleWindow, "samples">;
    readonly rows: UsageLimitSample[];
  }
  const byKey = new Map<string, Series>();
  for (const line of text.split("\n")) {
    if (line.length === 0) continue;
    let row: Partial<LimitHistoryRecord>;
    try {
      row = JSON.parse(line) as Partial<LimitHistoryRecord>;
    } catch {
      continue;
    }
    if (
      (row.kind !== "session" && row.kind !== "weekly") ||
      typeof row.usedPercent !== "number" ||
      typeof row.at !== "string" ||
      typeof row.driver !== "string" ||
      typeof row.windowId !== "string"
    ) {
      continue;
    }
    const atMs = Date.parse(row.at);
    if (!Number.isFinite(atMs) || atMs < sinceMs || atMs > nowMs + 60_000) continue;
    const resetsAtMs = typeof row.resetsAt === "string" ? Date.parse(row.resetsAt) : Number.NaN;
    const instanceId = typeof row.instanceId === "string" ? row.instanceId : row.driver;
    const key = `${instanceId}\u0000${row.driver}\u0000${row.windowId}\u0000${row.kind}`;
    let series = byKey.get(key);
    if (series === undefined) {
      series = {
        head: {
          instanceId,
          driver: row.driver,
          windowId: row.windowId,
          kind: row.kind,
          windowDurationMins:
            typeof row.windowDurationMins === "number" ? row.windowDurationMins : null,
        },
        rows: [],
      };
      byKey.set(key, series);
    }
    series.rows.push({
      atMs,
      usedPercent: row.usedPercent,
      resetsAtMs: Number.isFinite(resetsAtMs) ? resetsAtMs : null,
    });
  }
  return [...byKey.values()].map((series) => {
    const sorted = series.rows.toSorted((a, b) => a.atMs - b.atMs);
    const kept: UsageLimitSample[] = [];
    let lastKept: UsageLimitSample | undefined;
    sorted.forEach((sample, index) => {
      const changed =
        lastKept === undefined ||
        sample.usedPercent !== lastKept.usedPercent ||
        // resetsAt jitters by milliseconds inside one window; a minute is a real change.
        (sample.resetsAtMs === null) !== (lastKept.resetsAtMs === null) ||
        (sample.resetsAtMs !== null &&
          lastKept.resetsAtMs !== null &&
          Math.abs(sample.resetsAtMs - lastKept.resetsAtMs) > 60_000) ||
        sample.atMs - lastKept.atMs >= LIMIT_SAMPLES_MIN_GAP_MS;
      if (changed || index === sorted.length - 1) {
        kept.push(sample);
        lastKept = sample;
      }
    });
    return { ...series.head, samples: kept };
  });
}

/** Reads the history file and returns its recent samples; a missing file is an empty answer. */
export const readLimitSamples = Effect.fn("usage.limitHistory.readSamples")(function* (
  file: string,
) {
  const fileSystem = yield* FileSystem.FileSystem;
  const text = yield* fileSystem.readFileString(file).pipe(Effect.orElseSucceed(() => ""));
  const nowMs = Date.now();
  return {
    generatedAt: new Date(nowMs).toISOString(),
    windows: buildLimitSampleWindows(text, nowMs),
  } satisfies UsageLimitSamples;
});
