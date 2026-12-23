import * as DateTime from "effect/DateTime";
import { expect, it } from "vite-plus/test";

import type { EfficiencyRequest } from "./codexEfficiency.ts";
import { classifyFollowUp, computeRequestOutcomes, type UserRun } from "./requestOutcomes.ts";

const at = (minute: number) => DateTime.formatIso(DateTime.makeUnsafe(minute * 60_000));
const run = (id: number, text: string, extra: Partial<UserRun> = {}): UserRun => ({
  runId: `run-${id}`,
  threadId: "thread",
  provider: "claudeAgent",
  model: "opus",
  effort: "medium",
  status: "completed",
  requestedAt: at(id * 10),
  completedAt: at(id * 10 + 5),
  sessionId: "session",
  text,
  ...extra,
});
const request = (minute: number, costUsd: number) =>
  ({ timeMs: minute * 60_000, model: "opus", sessionId: "session", costUsd }) as EfficiencyRequest;

it("judges a request by the next message and charges it only for its own time", () => {
  const out = computeRequestOutcomes({
    runs: [
      run(1, "fix the login bug"),
      run(2, "still not working"),
      run(3, "thanks, now add a button"),
      run(4, "continue"),
    ],
    requests: [request(11, 1), request(17, 50), request(22, 2), request(31, 3)],
    verdicts: { "run-3": "bad" },
  });
  expect(
    out.recent.map((entry) => [entry.runId, entry.purpose, entry.outcome, entry.costUsd]),
  ).toEqual([
    ["run-4", "build", "pending", null],
    ["run-3", "build", "reprompted", 3],
    ["run-2", "fix", "accepted", 2],
    ["run-1", "fix", "reprompted", 1],
  ]);
  expect(out.byModel).toMatchObject([
    {
      key: "opus · medium",
      requests: 4,
      judged: 3,
      succeeded: 1,
      costUsd: 6,
      costPerSuccessUsd: 6,
    },
  ]);
});

it.each([
  ["no, that is the wrong file", "correction"],
  ["no problem, ship it", "neutral"],
  ["yes please", "approval"],
  ["ok but it is still broken", "correction"],
  ["it dodesnt wor", "correction"],
  ["i cant press try anoter way", "correction"],
  ["Add a settings page", "neutral"],
])("reads %j as %s", (text, expected) => {
  expect(classifyFollowUp(text)).toBe(expected);
});
