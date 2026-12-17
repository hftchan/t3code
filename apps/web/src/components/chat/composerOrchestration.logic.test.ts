import {
  NodeId,
  ProviderDriverKind,
  ProviderInstanceId,
  ThreadId,
  type OrchestrationV2Subagent,
  type ServerProvider,
  type UsageLimitSourceSnapshots,
} from "@t3tools/contracts";
import { describe, expect, it } from "vite-plus/test";

import {
  deriveOrchestrationStatus,
  listSubagentOptions,
  parseSubagentTarget,
} from "./composerOrchestration.logic";

const EMPTY_SOURCES: UsageLimitSourceSnapshots = [];

const AG_DRIVER = ProviderDriverKind.make("antigravity");
const CLAUDE_DRIVER = ProviderDriverKind.make("claudeAgent");

function makeProvider(
  instanceId: string,
  driver: ProviderDriverKind,
  usedWeeklyPercent?: number,
): ServerProvider {
  return {
    instanceId: ProviderInstanceId.make(instanceId),
    driver,
    displayName: driver === "antigravity" ? "Antigravity" : "Claude",
    enabled: true,
    installed: true,
    status: "ready",
    auth: { status: "authenticated" },
    models: [],
    ...(usedWeeklyPercent !== undefined
      ? {
          usageLimits: {
            status: "ok",
            windows: [
              {
                id: driver === "antigravity" ? "gemini-weekly" : "seven_day",
                kind: "weekly",
                label: "Weekly",
                usedPercent: usedWeeklyPercent,
                resetsAt: "2026-12-12T23:20:02.000Z",
                windowDurationMins: 10080,
              },
            ],
          },
        }
      : {}),
  } as unknown as ServerProvider;
}

function makeSubagent(overrides: Partial<OrchestrationV2Subagent>): OrchestrationV2Subagent {
  return {
    id: NodeId.make("node-sub-1"),
    threadId: ThreadId.make("thread-parent"),
    runId: null,
    parentNodeId: NodeId.make("node-root"),
    origin: "app_owned",
    createdBy: "agent",
    driver: CLAUDE_DRIVER,
    providerInstanceId: ProviderInstanceId.make("claudeAgent"),
    providerThreadId: null,
    childThreadId: ThreadId.make("thread-child-1"),
    nativeTaskRef: null,
    prompt: "Audit files",
    title: "Audit",
    model: "claude-sonnet-5-5",
    status: "running",
    result: null,
    startedAt: null,
    completedAt: null,
    ...overrides,
  } as OrchestrationV2Subagent;
}

describe("deriveOrchestrationStatus", () => {
  const nowMs = Date.parse("2026-12-08T10:00:00.000Z");

  it("reports Ready when Neon Medium is selected and Claude worker pool is ready", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: {
        instanceId: ProviderInstanceId.make("antigravity"),
        model: "gemini-4-neon",
        options: [{ id: "thought_level", value: "medium" }],
      },
      subagents: [],
      childWorktreeByThreadId: new Map(),
      providers: [
        makeProvider("antigravity", AG_DRIVER, 40),
        makeProvider("claudeAgent", CLAUDE_DRIVER, 35),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
    });

    expect(summary).not.toBeNull();
    expect(summary?.health).toBe("ok");
    expect(summary?.badgeLabel).toBe("Ready");
    expect(summary?.orchestratorLabel).toBe("Neon · Med");
    expect(summary?.workersLabel).toBe("Direct (Claude standby)");
    expect(summary?.activeWorkerCount).toBe(0);
    expect(summary?.hasWorktreeWorker).toBe(false);
  });

  it("reports Routing OK with worktree badge when Claude Sonnet 5.5 worker is active in a worktree", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: {
        instanceId: ProviderInstanceId.make("antigravity"),
        model: "gemini-4-neon",
        options: [{ id: "thought_level", value: "medium" }],
      },
      subagents: [makeSubagent({ status: "running", executedModel: "claude-sonnet-5-5" })],
      childWorktreeByThreadId: new Map([["thread-child-1", "C:/worktrees/child-1"]]),
      providers: [
        makeProvider("antigravity", AG_DRIVER, 40),
        makeProvider("claudeAgent", CLAUDE_DRIVER, 35),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
    });

    expect(summary?.health).toBe("ok");
    expect(summary?.badgeLabel).toBe("Routing OK");
    expect(summary?.workersLabel).toBe("Claude Sonnet 5.5 (1 active)");
    expect(summary?.activeWorkerCount).toBe(1);
    expect(summary?.hasWorktreeWorker).toBe(true);
  });

  it("shows Neon high thinking and Haiku workers as advice, not warnings", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: {
        instanceId: ProviderInstanceId.make("antigravity"),
        model: "gemini-4-neon",
        options: [{ id: "thought_level", value: "high" }],
      },
      subagents: [makeSubagent({ status: "completed", model: "claude-haiku-5-5" })],
      childWorktreeByThreadId: new Map(),
      providers: [
        makeProvider("antigravity", AG_DRIVER, 40),
        makeProvider("claudeAgent", CLAUDE_DRIVER, 35),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
    });

    // Cost advice is informational: it must not turn a healthy setup into "Check routing".
    expect(summary?.health).toBe("ok");
    expect(summary?.badgeLabel).toBe("Routing OK");
    expect(summary?.orchestratorLabel).toBe("Neon · High");
    expect(summary?.checks.some((c) => c.status === "info" && c.label.includes("Haiku"))).toBe(
      true,
    );
  });

  it("flags error when either weekly quota pool is critically low (<= 10% left)", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: {
        instanceId: ProviderInstanceId.make("antigravity"),
        model: "gemini-4-neon",
        options: [{ id: "thought_level", value: "medium" }],
      },
      subagents: [],
      childWorktreeByThreadId: new Map(),
      providers: [
        makeProvider("antigravity", AG_DRIVER, 93),
        makeProvider("claudeAgent", CLAUDE_DRIVER, 35),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
    });

    expect(summary?.health).toBe("error");
    expect(summary?.badgeLabel).toBe("Quota / route issue");
  });

  it("shows Direct only when orchestratorEnabled is false", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: null,
      subagents: [],
      childWorktreeByThreadId: new Map(),
      providers: [makeProvider("antigravity", AG_DRIVER, 20)],
      sources: EMPTY_SOURCES,
      nowMs,
      orchestratorEnabled: false,
    });

    expect(summary?.workersLabel).toBe("Direct only (Orch OFF)");
    expect(summary?.checks.some((c) => c.label.includes("Orchestrator OFF"))).toBe(true);
  });

  it("shows chosen default sub-bot and parses/lists options", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorModel: "gemini-4-neon",
      orchestratorSelection: null,
      subagents: [],
      childWorktreeByThreadId: new Map(),
      providers: [
        makeProvider("antigravity", AG_DRIVER, 20),
        makeProvider("claude", CLAUDE_DRIVER, 20),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
      orchestratorEnabled: true,
      orchestratorSubagentTarget: "claude|claude-haiku-5-5",
    });

    expect(summary?.workersLabel).toBe("Sub-bot: Claude Haiku 5.5");
    expect(parseSubagentTarget("claude|claude-haiku-5-5")).toEqual({
      providerInstanceId: "claude",
      model: "claude-haiku-5-5",
      shortModel: "Claude Haiku 5.5",
    });
    expect(parseSubagentTarget("")).toBeNull();
    expect(listSubagentOptions([])).toEqual([]);
  });
  it("reads the Antigravity quota group that matches the model and ignores reset windows", () => {
    const antigravity = {
      ...makeProvider("antigravity", AG_DRIVER),
      usageLimits: {
        checkedAt: "2026-12-08T09:00:00.000Z",
        windows: [
          // Claude/GPT group nearly spent; must not be charged to a Gemini orchestrator.
          {
            id: "3p-weekly",
            kind: "weekly",
            label: "Claude and GPT models · Weekly",
            usedPercent: 97,
            resetsAt: "2026-12-10T00:00:00.000Z",
            windowDurationMins: 10080,
          },
          // Gemini window already reset: stale 100% must read as refilled.
          {
            id: "gemini-weekly",
            kind: "weekly",
            label: "Gemini Models · Weekly",
            usedPercent: 100,
            resetsAt: "2026-12-08T06:54:52.000Z",
            windowDurationMins: 10080,
          },
        ],
      },
    } as unknown as ServerProvider;
    const base = {
      orchestratorInstanceId: ProviderInstanceId.make("antigravity"),
      orchestratorProvider: AG_DRIVER,
      orchestratorSelection: null,
      subagents: [],
      childWorktreeByThreadId: new Map<string, string>(),
      providers: [antigravity, makeProvider("claudeAgent", CLAUDE_DRIVER, 35)],
      sources: EMPTY_SOURCES,
      nowMs,
    };

    const neon = deriveOrchestrationStatus({ ...base, orchestratorModel: "gemini-4-neon" });
    expect(neon?.health).toBe("ok");
    expect(neon?.checks.some((c) => c.label.includes("Neon 100% left"))).toBe(true);

    const opusViaAg = deriveOrchestrationStatus({ ...base, orchestratorModel: "claude-opus-5-5" });
    expect(opusViaAg?.health).toBe("error");
    expect(opusViaAg?.badgeLabel).toBe("Quota / route issue");
  });

  it("does not flag Opus orchestrators as a routing problem when pools are healthy", () => {
    const summary = deriveOrchestrationStatus({
      orchestratorInstanceId: ProviderInstanceId.make("claude"),
      orchestratorProvider: CLAUDE_DRIVER,
      orchestratorModel: "claude-opus-5-5",
      orchestratorSelection: null,
      subagents: [],
      childWorktreeByThreadId: new Map(),
      providers: [
        makeProvider("claude", CLAUDE_DRIVER, 39),
        makeProvider("claudeAgent", CLAUDE_DRIVER, 39),
      ],
      sources: EMPTY_SOURCES,
      nowMs,
      orchestratorSubagentTarget: "claude|claude-haiku-5-5",
    });
    expect(summary?.health).toBe("ok");
    expect(summary?.badgeLabel).toBe("Ready");
    expect(summary?.checks.filter((c) => c.label.includes("% left"))).toHaveLength(1);
    expect(summary?.checks.find((c) => c.label.includes("% left"))?.label).not.toContain(
      "· Claude",
    );
  });
});
