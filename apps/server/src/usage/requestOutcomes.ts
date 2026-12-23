import {
  type RequestOutcome,
  type RequestOutcomeEntry,
  type RequestOutcomeGroup,
  type RequestOutcomes,
  type RequestPurpose,
  RequestVerdict,
} from "@t3tools/contracts";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Path from "effect/Path";
import * as Schema from "effect/Schema";
import * as Semaphore from "effect/Semaphore";
import * as SqlClient from "effect/sql/SqlClient";

import type { EfficiencyRequest } from "./codexEfficiency.ts";

/**
 * What each message the user sent was for and whether it worked. Purpose and outcome are inferred
 * from wording: the next message in the thread shows whether the user accepted the answer or had to
 * ask again. A rating the user gives replaces the inferred outcome.
 */

const OUTCOME_DAYS = 30;
const RECENT_LIMIT = 40;
const EXCERPT_LENGTH = 140;

export interface UserRun {
  readonly runId: string;
  readonly threadId: string;
  readonly provider: string;
  readonly model: string;
  /** Null when the thread used the model's default. */
  readonly effort: string | null;
  readonly status: string;
  readonly requestedAt: string;
  readonly completedAt: string | null;
  readonly sessionId: string | null;
  readonly text: string;
}

const PURPOSES: ReadonlyArray<readonly [RequestPurpose, RegExp]> = [
  ["review", /\b(audit|review|verify|check|inspect|test|compare|see if|make sure|double.?check)\b/],
  [
    "fix",
    /\b(fix|bug|broken|error|fail(s|ed|ing)?|crash\w*|issue|wrong|not working|(doesn|don|isn|won|can)'?t (work|load|open|show|connect|start))\b/,
  ],
  [
    "operate",
    /\b(deploy|restart|install|uninstall|update|upgrade|set ?up|configure|run|start|stop|enable|disable|delete|remove|move|copy|download|connect|log ?in|sign ?in)\b/,
  ],
  [
    "build",
    /\b(add|build|create|implement|make|write|design|change|refactor|improve|generate|convert|integrate)\b/,
  ],
  [
    "research",
    /\b(what|why|how|when|where|who|which|find|search|research|explain|tell me|look up|is there|are there|can you see|should i)\b/,
  ],
];

/** Null when the wording carries no purpose of its own, as in "continue". */
export function classifyPurpose(text: string): RequestPurpose | null {
  const lower = text.toLowerCase();
  let best: { readonly purpose: RequestPurpose; readonly at: number } | null = null;
  // The first instruction usually names the task, later ones its details.
  for (const [purpose, pattern] of PURPOSES) {
    const at = lower.search(pattern);
    if (at !== -1 && (best === null || at < best.at)) best = { purpose, at };
  }
  return best?.purpose ?? null;
}

const CORRECTION =
  /^\s*(\?+|no\b(?! (problem|worries))|nope\b|wrong\b|what do you mean|i (meant|said|asked|told you)|that'?s (not|wrong)|not what|you (didn'?t|did not|forgot|missed|broke|ignored))|\b(try (it |that |this )?again|do it again|keep trying|redo|still (not|isn'?t|doesn'?t|does not|broken|fail\w*|wrong|the same)|(do\w{0,2}sn|didn|isn|won)'?t wor?\w*|can'?t (press|open|see|load|click|connect|find|use) (it|this|that|anything|try)|again and again|try an?\w* (other )?way|does not work|not working|same (error|issue|problem)|verify (it |this )?properly)\b/;
const APPROVAL =
  /^\s*(yes|yep|yeah|yup|sure|ok(ay)?|thanks?|thank you|ty|perfect|great|nice|good|awesome|cool|excellent|amazing|love it|looks good|lgtm|go ahead|please do|do it|sounds good)\b(?! ?(but|however)\b)|\b(it works|works (now|great|well)|pretty good|well done|good job)\b/;

export function classifyFollowUp(text: string): "correction" | "approval" | "neutral" {
  const lower = text.toLowerCase().replaceAll("’", "'");
  // Only the opening reacts to the last answer; the rest of a long message is a new brief.
  const opening = lower.slice(0, 200);
  if (CORRECTION.test(opening)) return "correction";
  return APPROVAL.test(opening) ? "approval" : "neutral";
}

function inferOutcome(run: UserRun, next: UserRun | undefined): RequestOutcome {
  if (run.status === "failed") return "failed";
  if (run.status === "interrupted" || run.status === "cancelled") return "interrupted";
  if (run.status !== "completed" || next === undefined) return "pending";
  const reply = classifyFollowUp(next.text);
  if (reply === "correction") return "reprompted";
  return reply === "approval" ? "accepted" : "movedOn";
}

const succeeded = (outcome: RequestOutcome) => outcome === "accepted" || outcome === "movedOn";
const judged = (outcome: RequestOutcome) =>
  succeeded(outcome) || outcome === "reprompted" || outcome === "failed";

function groupBy(
  entries: ReadonlyArray<RequestOutcomeEntry>,
  keyOf: (entry: RequestOutcomeEntry) => string,
): RequestOutcomeGroup[] {
  const groups = new Map<string, RequestOutcomeEntry[]>();
  for (const entry of entries) {
    const key = keyOf(entry);
    const list = groups.get(key);
    if (list === undefined) groups.set(key, [entry]);
    else list.push(entry);
  }
  return [...groups]
    .map(([key, list]) => {
      const costed = list.filter((entry) => entry.costUsd !== null);
      const costedJudged = costed.filter((entry) => judged(entry.outcome));
      const wins = costedJudged.filter((entry) => succeeded(entry.outcome)).length;
      const sum = (rows: ReadonlyArray<RequestOutcomeEntry>) =>
        rows.reduce((total, entry) => total + (entry.costUsd ?? 0), 0);
      return {
        key,
        requests: list.length,
        judged: list.filter((entry) => judged(entry.outcome)).length,
        succeeded: list.filter((entry) => succeeded(entry.outcome)).length,
        costedRequests: costed.length,
        costUsd: sum(costed),
        costPerSuccessUsd: wins > 0 ? sum(costedJudged) / wins : null,
      };
    })
    .toSorted((a, b) => b.requests - a.requests);
}

export function computeRequestOutcomes(input: {
  /** Runs started by a message the user wrote, in any order. */
  readonly runs: ReadonlyArray<UserRun>;
  readonly requests: ReadonlyArray<EfficiencyRequest>;
  readonly verdicts: Readonly<Record<string, RequestVerdict>>;
}): RequestOutcomes {
  const bySession = new Map<string, EfficiencyRequest[]>();
  for (const request of input.requests) {
    if (request.sessionId === undefined || request.sessionId === null) continue;
    const list = bySession.get(request.sessionId);
    if (list === undefined) bySession.set(request.sessionId, [request]);
    else list.push(request);
  }

  const threads = new Map<string, UserRun[]>();
  for (const run of input.runs) {
    const list = threads.get(run.threadId);
    if (list === undefined) threads.set(run.threadId, [run]);
    else list.push(run);
  }

  const entries: RequestOutcomeEntry[] = [];
  for (const unsorted of threads.values()) {
    const runs = unsorted.toSorted((a, b) => Date.parse(a.requestedAt) - Date.parse(b.requestedAt));
    let purpose: RequestPurpose = "other";
    for (const [index, run] of runs.entries()) {
      const next = runs[index + 1];
      purpose = classifyPurpose(run.text) ?? purpose;
      const from = Date.parse(run.requestedAt);
      const to = run.completedAt === null ? Number.POSITIVE_INFINITY : Date.parse(run.completedAt);
      const used = (run.sessionId === null ? [] : (bySession.get(run.sessionId) ?? [])).filter(
        (request) => request.timeMs >= from && request.timeMs <= to,
      );
      const priced = used.filter((request) => request.costUsd !== null);
      // Subagents may use other models; the run's own model names the row.
      const own = used.find((request) => request.model === run.model) ?? used[0];
      const verdict = input.verdicts[run.runId] ?? null;
      entries.push({
        runId: run.runId,
        threadId: run.threadId,
        requestedAt: run.requestedAt,
        excerpt: run.text.replace(/\s+/g, " ").trim().slice(0, EXCERPT_LENGTH),
        provider: run.provider,
        model: run.model,
        effort: run.effort ?? own?.effort ?? "default",
        purpose,
        outcome:
          verdict === "good"
            ? "accepted"
            : verdict === "bad"
              ? "reprompted"
              : inferOutcome(run, next),
        verdict,
        costUsd:
          priced.length === 0
            ? null
            : priced.reduce((total, request) => total + (request.costUsd ?? 0), 0),
      });
    }
  }
  entries.sort((a, b) => Date.parse(b.requestedAt) - Date.parse(a.requestedAt));
  return {
    sinceDays: OUTCOME_DAYS,
    byModel: groupBy(entries, (entry) => `${entry.model} · ${entry.effort}`),
    byPurpose: groupBy(entries, (entry) => entry.purpose),
    recent: entries.slice(0, RECENT_LIMIT),
  };
}

const EFFORT_OPTIONS = new Set(["effort", "reasoningEffort", "thinking", "thought_level"]);

function effortOf(selection: string | null): string | null {
  if (selection === null) return null;
  const options = (JSON.parse(selection) as { options?: unknown }).options;
  if (!Array.isArray(options)) return null;
  for (const option of options as ReadonlyArray<{ id?: unknown; value?: unknown }>) {
    if (typeof option.id === "string" && EFFORT_OPTIONS.has(option.id)) {
      return typeof option.value === "string" ? option.value : null;
    }
  }
  return null;
}

export const readUserRuns = Effect.fn("requestOutcomes.readUserRuns")(function* () {
  const sql = yield* SqlClient.SqlClient;
  const since = DateTime.formatIso(DateTime.subtract(yield* DateTime.now, { days: OUTCOME_DAYS }));
  const rows = yield* sql<{
    readonly runId: string;
    readonly threadId: string;
    readonly provider: string;
    readonly status: string;
    readonly requestedAt: string;
    readonly completedAt: string | null;
    readonly model: string | null;
    readonly selection: string | null;
    readonly sessionId: string | null;
    readonly text: string | null;
  }>`
    SELECT r.run_id AS "runId", r.thread_id AS "threadId", r.provider AS "provider",
      r.status AS "status", r.requested_at AS "requestedAt", r.completed_at AS "completedAt",
      json_extract(r.payload_json, '$.modelSelection.model') AS "model",
      json_extract(r.payload_json, '$.modelSelection') AS "selection",
      json_extract(p.payload_json, '$.nativeThreadRef.nativeId') AS "sessionId",
      json_extract(m.payload_json, '$.text') AS "text"
    FROM orchestration_v2_projection_runs r
    JOIN orchestration_v2_projection_messages m
      ON m.message_id = json_extract(r.payload_json, '$.userMessageId')
    LEFT JOIN orchestration_v2_projection_provider_threads p
      ON p.provider_thread_id = r.provider_thread_id
    WHERE r.requested_at >= ${since}
      AND m.role = 'user'
      AND json_extract(m.payload_json, '$.createdBy') = 'user'
  `;
  return rows.map(({ selection, model, text, ...row }): UserRun => ({
    ...row,
    model: model ?? "unknown",
    effort: effortOf(selection),
    text: text ?? "",
  }));
});

const Verdicts = Schema.fromJsonString(Schema.Record(Schema.String, RequestVerdict));
const decodeVerdicts = Schema.decodeUnknownEffect(Verdicts);
const encodeVerdicts = Schema.encodeEffect(Verdicts);
const verdictLock = Semaphore.makeUnsafe(1);

const verdictFile = Effect.fn("requestOutcomes.verdictFile")(function* (stateDir: string) {
  return (yield* Path.Path).join(stateDir, "request-verdicts.json");
});

export const readVerdicts = Effect.fn("requestOutcomes.readVerdicts")(function* (stateDir: string) {
  const fs = yield* FileSystem.FileSystem;
  const file = yield* verdictFile(stateDir);
  if (!(yield* fs.exists(file))) return {};
  return yield* decodeVerdicts(yield* fs.readFileString(file));
});

/** Locked so two quick ratings cannot drop each other. */
export const writeVerdict = Effect.fn("requestOutcomes.writeVerdict")(function* (
  stateDir: string,
  runId: string,
  verdict: RequestVerdict | null,
) {
  const fs = yield* FileSystem.FileSystem;
  const file = yield* verdictFile(stateDir);
  const { [runId]: _previous, ...others } = yield* readVerdicts(stateDir);
  const next = verdict === null ? others : { ...others, [runId]: verdict };
  yield* fs.writeFileString(`${file}.tmp`, yield* encodeVerdicts(next), { mode: 0o600 });
  yield* fs.rename(`${file}.tmp`, file);
}, verdictLock.withPermits(1));
