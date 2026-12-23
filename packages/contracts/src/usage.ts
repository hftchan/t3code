import * as Schema from "effect/Schema";

import {
  ForwardCompatibleArray,
  NonBlankString,
  NonNegativeInt,
  TrimmedNonEmptyString,
} from "./baseSchemas.ts";
import { ProviderDriverKind, ProviderInstanceId } from "./providerInstance.ts";

/** Bump for incompatible UsageSummary changes; skipped unknown array variants need no bump. */
export const USAGE_CONTRACT_VERSION = 6 as const;

export const USAGE_MERGE_COMPATIBLE_SINCE = 4 as const;

export const UsageProviderKind = Schema.Literals([
  "claude",
  "codex",
  "grok",
  "cursor",
  "opencode",
  "antigravity",
  "pi",
  "muse",
]);
export type UsageProviderKind = typeof UsageProviderKind.Type;

const USAGE_DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export const UsageDay = TrimmedNonEmptyString.check(Schema.isPattern(USAGE_DAY_PATTERN)).pipe(
  Schema.brand("UsageDay"),
);
export type UsageDay = typeof UsageDay.Type;

export const UsageResolution = Schema.Literals(["day", "hour"]);
export type UsageResolution = typeof UsageResolution.Type;

export const UsageCostSource = Schema.Literals(["providerReported", "modelPriced", "unpriced"]);
export type UsageCostSource = typeof UsageCostSource.Type;

/** Sum uncached input, cache reads, and cache writes for input totals; reasoning is already included in output. */
export const UsageTokenTotals = Schema.Struct({
  uncachedInputTokens: NonNegativeInt,
  cachedInputTokens: NonNegativeInt,
  cacheCreationTokens: NonNegativeInt,
  outputTokens: NonNegativeInt,
  reasoningTokens: NonNegativeInt,
});
export type UsageTokenTotals = typeof UsageTokenTotals.Type;

export const UsageCategoryCost = Schema.Struct({
  input: Schema.Number,
  cacheRead: Schema.Number,
  cacheWrite: Schema.Number,
  output: Schema.Number,
});
export type UsageCategoryCost = typeof UsageCategoryCost.Type;

export const UsageBucket = Schema.Struct({
  day: UsageDay,
  hourStart: Schema.optional(TrimmedNonEmptyString),
  provider: UsageProviderKind,
  model: TrimmedNonEmptyString,
  sourcePath: Schema.optional(NonBlankString),
  totals: UsageTokenTotals,
  costUsd: Schema.Number,
  cacheSavingsUsd: Schema.Number,
  categoryCostUsd: Schema.optional(UsageCategoryCost),
  fastCostUsd: Schema.optional(Schema.Number),
  ultrafastCostUsd: Schema.optional(Schema.Number),
  speedPremiumUsd: Schema.optional(Schema.Number),
  costSource: UsageCostSource,
  records: NonNegativeInt,
  unpricedRecords: NonNegativeInt,
  /** Absent from older servers; merges then estimate it from the unpriced record share. */
  unpricedTokens: Schema.optional(NonNegativeInt),
  sessions: NonNegativeInt,
});
export type UsageBucket = typeof UsageBucket.Type;

export const UsageSourceFingerprint = Schema.Struct({
  hostId: TrimmedNonEmptyString,
  provider: UsageProviderKind,
  resolvedHomePath: NonBlankString,
  /** Transcript directory device:inode distinguishes machines sharing a hostname and home path. */
  volumeId: Schema.String,
  /**
   * Opaque identity of a directory that the Windows server of a desktop install
   * reads natively and its managed WSL server reads through a drvfs mount. Path
   * and `volumeId` differ between the two sides, so clients treat sources with
   * an equal value as one directory in addition to the fields above.
   */
  physicalSourceId: Schema.optionalKey(TrimmedNonEmptyString),
});
export type UsageSourceFingerprint = typeof UsageSourceFingerprint.Type;

export const UsageSourceStatus = Schema.Literals(["ok", "missing", "partial", "failed"]);
export type UsageSourceStatus = typeof UsageSourceStatus.Type;

export const UsageSource = Schema.Struct({
  fingerprint: UsageSourceFingerprint,
  status: UsageSourceStatus,
  scannedFiles: NonNegativeInt,
  skippedFiles: NonNegativeInt,
  malformedRecords: NonNegativeInt,
  /** Total this count; bucket counts double-count sessions spanning days or models. */
  distinctSessions: NonNegativeInt,
  message: Schema.NullOr(TrimmedNonEmptyString),
  /** Cached response during refresh; repeat with awaitRefresh for fresh data. */
  refreshing: Schema.optionalKey(Schema.Literal(true)),
});
export type UsageSource = typeof UsageSource.Type;

export const UsagePricingStatus = Schema.Literals(["fresh", "cached", "unavailable"]);
export type UsagePricingStatus = typeof UsagePricingStatus.Type;

export const UsagePricing = Schema.Struct({
  status: UsagePricingStatus,
  source: TrimmedNonEmptyString,
  fetchedAt: Schema.NullOr(Schema.String),
  knownModels: NonNegativeInt,
});
export type UsagePricing = typeof UsagePricing.Type;

/**
 * Matches a provider's original model ID, before usage model aliases apply. Omit provider to
 * match any; a string provider lets older clients carry selectors for providers they lack.
 */
export const UsageModelSelector = Schema.Struct({
  provider: Schema.optional(TrimmedNonEmptyString),
  model: TrimmedNonEmptyString,
});
export type UsageModelSelector = typeof UsageModelSelector.Type;

/** Keeps records matching `include` (all when omitted) and not matching `exclude`. */
export const UsageModelFilter = Schema.Struct({
  include: Schema.optional(Schema.Array(UsageModelSelector)),
  exclude: Schema.optional(Schema.Array(UsageModelSelector)),
});
export type UsageModelFilter = typeof UsageModelFilter.Type;

export const UsageSummaryInput = Schema.Struct({
  sinceDay: UsageDay,
  untilDay: UsageDay,
  /** IANA bucketing zone; offsets fail across DST boundaries. */
  timeZone: TrimmedNonEmptyString,
  resolution: Schema.optional(UsageResolution),
  sinceTime: Schema.optional(TrimmedNonEmptyString),
  untilTime: Schema.optional(TrimmedNonEmptyString),
  awaitRefresh: Schema.optional(Schema.Boolean),
  /** Accept an immediate answer from the last scan; its sources are marked refreshing. */
  provisional: Schema.optional(Schema.Boolean),
  /** Reuse a completed scan covering this window when it finished within this many milliseconds. */
  maxStaleMs: Schema.optional(NonNegativeInt),
  modelFilter: Schema.optional(UsageModelFilter),
  /** Revision from a previous summary; when matched, the server omits `buckets` and sets `notModified`. */
  ifRevision: Schema.optional(TrimmedNonEmptyString),
});
export type UsageSummaryInput = typeof UsageSummaryInput.Type;

/** An enabled provider whose usage files T3 has not been allowed to read yet. Nothing was read. */
export const UsageAccessRequest = Schema.Struct({
  instanceId: ProviderInstanceId,
  driver: ProviderDriverKind,
  provider: UsageProviderKind,
  /** Folders a grant would let T3 read; empty when finding them would itself read the provider. */
  paths: Schema.Array(TrimmedNonEmptyString),
});
export type UsageAccessRequest = typeof UsageAccessRequest.Type;

export const UsageSummary = Schema.Struct({
  contractVersion: Schema.Number,
  readAt: Schema.String,
  timeZone: TrimmedNonEmptyString,
  sinceDay: UsageDay,
  untilDay: UsageDay,
  buckets: ForwardCompatibleArray(UsageBucket),
  sources: ForwardCompatibleArray(UsageSource),
  pricing: UsagePricing,
  scanDurationMs: NonNegativeInt,
  /** The filter the server applied; absent means unfiltered, including servers that predate filters. */
  modelFilter: Schema.optional(UsageModelFilter),
  /** Absent from servers that read every provider without asking. */
  accessRequests: Schema.optional(ForwardCompatibleArray(UsageAccessRequest)),
  /** Labels of linked machines that did not answer, so their usage is missing from this summary. */
  missingPeers: Schema.optional(Schema.Array(Schema.String)),
  /** Content digest of this summary's bucket payload for conditional `ifRevision` re-reads. */
  revision: Schema.optional(TrimmedNonEmptyString),
  /** True when `ifRevision` matched `revision`; `buckets` is empty and the caller reuses cached buckets. */
  notModified: Schema.optional(Schema.Literal(true)),
});
export type UsageSummary = typeof UsageSummary.Type;

export class UsageReadError extends Schema.TaggedError<UsageReadError>()("UsageReadError", {
  reason: Schema.Literals(["scanFailed", "invalidWindow"]),
  detail: TrimmedNonEmptyString,
  cause: Schema.optional(Schema.Defect()),
}) {
  override get message(): string {
    return `Usage read failed (${this.reason}): ${this.detail}`;
  }
}

/** One (provider, model, reasoning effort) row: request size, API cost, and how far a request moves its weekly limit. */
export const CodexEfficiencyGroup = Schema.Struct({
  provider: Schema.String,
  /** Id of the weekly limit window this row's usage draws from. */
  window: Schema.String,
  model: Schema.String,
  effort: Schema.String,
  requests: NonNegativeInt,
  avgInputTokens: NonNegativeInt,
  avgOutputTokens: NonNegativeInt,
  /** Parts of `avgInputTokens`; absent from older servers. */
  avgCachedInputTokens: Schema.optional(NonNegativeInt),
  avgCacheWriteTokens: Schema.optional(NonNegativeInt),
  avgCostUsd: Schema.NullOr(Schema.Number),
  pctPerUsd: Schema.NullOr(Schema.Number),
  usdPerPct: Schema.NullOr(Schema.Number),
  avgPctPerRequest: Schema.NullOr(Schema.Number),
  requestsLeft: Schema.NullOr(Schema.Number),
  /** API dollars one weekly percent buys, relative to the least-subsidised confident row in the same window (1 = baseline). */
  subsidyVsLowest: Schema.NullOr(Schema.Number),
  confident: Schema.Boolean,
});
export type CodexEfficiencyGroup = typeof CodexEfficiencyGroup.Type;

export const CodexEfficiencyWindow = Schema.Struct({
  id: Schema.String,
  label: Schema.String,
  usedPercent: Schema.Number,
  resetsAt: Schema.NullOr(Schema.String),
  hoursToReset: Schema.NullOr(Schema.Number),
  burnPercentPerHour: Schema.NullOr(Schema.Number),
  hoursToExhaust: Schema.NullOr(Schema.Number),
  pooledTicks: NonNegativeInt,
  /**
   * Share (0 to 1) of the percent rise seen while this server recorded no priced usage, so another
   * machine or app spent it. Rows are not confident when it is high. Absent from older servers.
   */
  unexplainedShare: Schema.optional(Schema.NullOr(Schema.Number)),
  /** Whole-window observed API dollars and tokens per 1% (over pooled ticks), all models together. */
  usdPerPct: Schema.NullOr(Schema.Number),
  tokensPerPct: Schema.NullOr(Schema.Number),
});
export type CodexEfficiencyWindow = typeof CodexEfficiencyWindow.Type;

export const CodexEfficiency = Schema.Struct({
  generatedAt: Schema.String,
  windows: Schema.Array(CodexEfficiencyWindow),
  groups: Schema.Array(CodexEfficiencyGroup),
  samples: Schema.Struct({
    weeklySamples: NonNegativeInt,
    unpricedRequests: NonNegativeInt,
  }),
});
export type CodexEfficiency = typeof CodexEfficiency.Type;

export const RequestPurpose = Schema.Literals([
  "fix",
  "build",
  "review",
  "operate",
  "research",
  "other",
]);
export type RequestPurpose = typeof RequestPurpose.Type;

/**
 * `accepted`: rated good, or the next message approved it. `movedOn`: the next message asked for
 * something else. `reprompted`: rated bad, or the next message corrected or repeated the request.
 * `pending`: no later message yet.
 */
export const RequestOutcome = Schema.Literals([
  "accepted",
  "movedOn",
  "reprompted",
  "failed",
  "interrupted",
  "pending",
]);
export type RequestOutcome = typeof RequestOutcome.Type;

export const RequestVerdict = Schema.Literals(["good", "bad"]);
export type RequestVerdict = typeof RequestVerdict.Type;

/** One message the user sent and what became of it. */
export const RequestOutcomeEntry = Schema.Struct({
  runId: TrimmedNonEmptyString,
  threadId: TrimmedNonEmptyString,
  requestedAt: Schema.String,
  /** Start of the user's message. */
  excerpt: Schema.String,
  provider: Schema.String,
  model: Schema.String,
  effort: Schema.String,
  purpose: RequestPurpose,
  outcome: RequestOutcome,
  /** The user's own rating; it replaces the inferred outcome. */
  verdict: Schema.NullOr(RequestVerdict),
  /** Null when no usage record could be matched to the run. */
  costUsd: Schema.NullOr(Schema.Number),
});
export type RequestOutcomeEntry = typeof RequestOutcomeEntry.Type;

export const RequestOutcomeGroup = Schema.Struct({
  key: Schema.String,
  requests: NonNegativeInt,
  /** Requests with a known result; interrupted and pending ones are left out. */
  judged: NonNegativeInt,
  succeeded: NonNegativeInt,
  /** Requests whose cost is known, and that cost. */
  costedRequests: NonNegativeInt,
  costUsd: Schema.Number,
  /** Cost of every judged request with a known cost, divided by how many of those succeeded. */
  costPerSuccessUsd: Schema.NullOr(Schema.Number),
});
export type RequestOutcomeGroup = typeof RequestOutcomeGroup.Type;

export const RequestOutcomes = Schema.Struct({
  sinceDays: NonNegativeInt,
  byModel: Schema.Array(RequestOutcomeGroup),
  byPurpose: Schema.Array(RequestOutcomeGroup),
  /** Newest first, capped. */
  recent: ForwardCompatibleArray(RequestOutcomeEntry),
});
export type RequestOutcomes = typeof RequestOutcomes.Type;

export const RequestVerdictInput = Schema.Struct({
  runId: TrimmedNonEmptyString,
  /** Null clears the rating. */
  verdict: Schema.NullOr(RequestVerdict),
});
export type RequestVerdictInput = typeof RequestVerdictInput.Type;

/** One reading of a limit window, trimmed for transport: epoch milliseconds, percent used, reset time. */
export const UsageLimitSample = Schema.Struct({
  atMs: Schema.Number,
  usedPercent: Schema.Number,
  resetsAtMs: Schema.NullOr(Schema.Number),
});
export type UsageLimitSample = typeof UsageLimitSample.Type;

/** The recent samples of one provider limit window (one `usage-limit-history.jsonl` series). */
export const UsageLimitSampleWindow = Schema.Struct({
  instanceId: Schema.String,
  driver: Schema.String,
  windowId: Schema.String,
  kind: Schema.Literals(["session", "weekly"]),
  windowDurationMins: Schema.NullOr(Schema.Number),
  /** Oldest first, downsampled: value changes, reset changes, and at least one row per half hour. */
  samples: Schema.Array(UsageLimitSample),
});
export type UsageLimitSampleWindow = typeof UsageLimitSampleWindow.Type;

export const UsageLimitSamples = Schema.Struct({
  generatedAt: Schema.String,
  windows: Schema.Array(UsageLimitSampleWindow),
});
export type UsageLimitSamples = typeof UsageLimitSamples.Type;
