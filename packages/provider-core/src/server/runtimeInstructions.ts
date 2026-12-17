import type { AgentFeedbackMode } from "@t3tools/contracts";

import type { ProviderAdapterV2RuntimePolicy } from "./ProviderAdapter.ts";

/** None while agent feedback is off, so users who never opt in pay no context for it. */
export const AGENT_FEEDBACK_INSTRUCTIONS = {
  off: "",
  "on-request": "Use `t3_feedback` only when the user asks you to send T3 feedback.",
  auto: "`t3_feedback` reports are wanted and cheap. Send one, then continue, when a T3 tool or `t3` command fails or gives a wrong result, the user corrects how you use T3 Code, or a T3 capability you looked for is missing. Once per problem; also when the user asks. Only about T3 Code, never the user's code or other tools.",
} satisfies Record<AgentFeedbackMode, string>;

/** Session-invariant; harnesses with a native system-prompt append can carry it once per session. */
export const PULL_REQUEST_LINKING_INSTRUCTIONS = `<pull_request_linking>
Link each PR you create, take over, or push to: link_pull_request, or link_pull_requests for several, full URL, every stack layer, as your next call. Host tools don't link for you. If linking fails, say so. Skip PRs you only read or review and PRs named only as background. Call watch_pull_request when asked to monitor or babysit, or when work you were asked to do, such as a merge, still waits on checks or reviews, even after an earlier unwatch. Finish any needed branch update and push first, then watch and end your turn. Otherwise act now or hand back. Delegated children never watch, even if the brief says babysit. After PR work, a child's last line is: PR <full URL>, head <SHA>, checks and reviews <state>. Links and watches persist across pushes. For PR waits, no sleep, loops, gh --watch, Monitor or ScheduleWakeup. Before handback, call unwatch_pull_request on any PR you watch. When pull_request_* tools are listed, use them, not gh or cafe, to read, list, open, edit, review, reply on, close, or merge PRs, and ci_logs and ci_rerun for their checks. pull_request_create links for you.
If available, call link_issue for each issue you take on or file, even via CLI; skip issues you only read.
</pull_request_linking>`;

export interface OrchestratorTurnPolicy {
  readonly enabled: boolean;
  readonly subagentTarget?: string | undefined;
  readonly isDelegatedChild?: boolean | undefined;
}

export interface ParsedSubagentTarget {
  readonly providerInstanceId: string;
  readonly model: string;
}

export function parseOrchestratorSubagentTarget(
  raw: string | undefined,
): ParsedSubagentTarget | undefined {
  const trimmed = raw?.trim() ?? "";
  const sep = trimmed.indexOf("|");
  if (sep <= 0) return undefined;
  const providerInstanceId = trimmed.slice(0, sep).trim();
  const model = trimmed.slice(sep + 1).trim();
  if (!providerInstanceId || !model) return undefined;
  return { providerInstanceId, model };
}

function normalizeModelSlugForTierCompare(model: string | undefined): string {
  const trimmed = (model ?? "").trim().toLowerCase();
  if (!trimmed) return "";
  const slash = trimmed.lastIndexOf("/");
  const base = slash >= 0 ? trimmed.slice(slash + 1) : trimmed;
  return base.replace(/-(?:none|minimal|low|medium|high|xhigh|max)$/, "");
}

export function isSameModelTierAsTarget(
  parentModel: string | undefined,
  targetModel: string,
): boolean {
  const parent = normalizeModelSlugForTierCompare(parentModel);
  const target = normalizeModelSlugForTierCompare(targetModel);
  return parent.length > 0 && parent === target;
}

export function buildOrchestratorPolicyInstructions(input: {
  readonly orchestratorPolicy?: OrchestratorTurnPolicy | undefined;
  readonly model?: string | undefined;
}): string {
  const policy = input.orchestratorPolicy;
  if (policy === undefined) return "";
  if (policy.isDelegatedChild === true) {
    return [
      "<t3_orchestrator_mode>",
      "You are a delegated worker executing an orchestrator's blueprint. Follow the exact specification, parameters, file paths, and acceptance checks faithfully without altering design decisions, omitting steps, hedging, or spawning subagents unless explicitly instructed. Return concise verification results and exact modified paths.",
      "</t3_orchestrator_mode>",
    ].join("\n");
  }
  if (!policy.enabled) {
    return [
      "<t3_orchestrator_mode>",
      "Orchestrator mode is OFF in the T3 chat bar. Do all work directly yourself without calling `delegate_task` or spawning subagents.",
      "</t3_orchestrator_mode>",
    ].join("\n");
  }
  const target = parseOrchestratorSubagentTarget(policy.subagentTarget);
  if (target === undefined) return "";
  const targetLabel = `${target.providerInstanceId}|${target.model}`;
  if (isSameModelTierAsTarget(input.model, target.model)) {
    return [
      "<t3_orchestrator_mode>",
      `Orchestrator mode is ON (sub-bot: ${targetLabel}, same model tier as you). Do single sequential tasks directly to avoid child startup overhead. Use \`delegate_task\` (\`mode: "async"\`, omit \`target\`) only to fan out 2-4 independent workstreams in parallel or isolate risky changes in \`isolation: "worktree"\`. Never poll \`task_status\`.`,
      "</t3_orchestrator_mode>",
    ].join("\n");
  }
  return [
    "<t3_orchestrator_mode>",
    `Orchestrator mode is ON. Configured sub-bot: ${targetLabel} (routed automatically when you omit \`target\` on \`delegate_task\` - no \`orchestrator_capabilities\` call needed first).`,
    "",
    "Role split (higher quality + lower cost):",
    "- YOU own 100% of ideas, architecture, research methodology, ML/LLM design, hyperparameters, root-cause diagnosis, strategy, and final verification. Never outsource open-ended ideation, research framing, or LLM/model design decisions to the sub-bot.",
    '- DELEGATE AGGRESSIVELY by default (without waiting for the user to ask) for all self-contained mechanical execution once you have decided the exact spec: writing/editing >=40 lines or any whole file/script/doc/test; multi-file edits (>=2 files); heavy shell/build/test/search/log loops (>=3 commands or bulky reads that bloat your context); external-path shell commands blocked by your own sandbox; and any 2-4 independent workstreams in parallel in one turn (`mode: "async"`). Never poll `task_status`.',
    "- KEEP DIRECTLY (break-even guard): pure Q&A, ideas/architecture/planning, tiny single-file edits (<30 lines), 1-2 quick read/check commands, and verifying/fixing small defects (<25 lines) in child output.",
    "",
    "Blueprint & anti-sabotage verification:",
    '- Always use T3 `delegate_task` (omit `target`, `mode: "async"`) - NOT native subagent/swarm tools, which burn parent-tier quota.',
    "- Every `task` brief MUST carry your complete concrete blueprint: exact file paths, exact formulas/flags/parameters/logic you chose, explicit instruction to execute faithfully without altering design choices or hedging, an acceptance check command, and what to return.",
    "- After a child completes, inspect its modified files/output to verify faithful execution with no omissions, watered-down logic, or refusals. Fix small defects directly; re-delegate only large rework.",
    "</t3_orchestrator_mode>",
  ].join("\n");
}

/** Tiny per-turn recency nudge on long cross-tier threads so orchestration policy never decays. */
export function buildOrchestratorTurnReminder(input: {
  readonly orchestratorPolicy?: OrchestratorTurnPolicy | undefined;
  readonly model?: string | undefined;
}): string {
  const policy = input.orchestratorPolicy;
  if (policy === undefined || !policy.enabled || policy.isDelegatedChild === true) return "";
  const target = parseOrchestratorSubagentTarget(policy.subagentTarget);
  if (target === undefined || isSameModelTierAsTarget(input.model, target.model)) return "";
  return `<t3_orch_reminder>Orch ON (sub-bot: ${target.providerInstanceId}|${target.model}). Keep all ideas, architecture & verification yourself; aggressively delegate mechanical writes (>=40 lines), multi-file edits, heavy shell loops, sandbox-blocked external commands, or parallel slices via delegate_task (omit target, mode:"async").</t3_orch_reminder>`;
}

/** Omit model and effort when the harness manages them dynamically. */
export function buildRuntimeInstructions(runtime: {
  readonly harness: string;
  readonly agentFeedback?: AgentFeedbackMode;
  readonly model?: string | undefined;
  readonly modelName?: string | undefined;
  readonly reasoningEffort?: string | undefined;
  /** False when the session's system prompt already carries the linking instructions. */
  readonly pullRequestLinking?: boolean;
  /** Adds the folder list of a multi-folder thread. */
  readonly runtimePolicy?: Pick<ProviderAdapterV2RuntimePolicy, "cwd" | "workspace"> | undefined;
  readonly orchestratorPolicy?: OrchestratorTurnPolicy | undefined;
  /** Parent model slug for tier comparison when `model` is omitted from `<runtime_info>`. */
  readonly orchestratorParentModel?: string | undefined;
}): string {
  const harness = toSingleLine(runtime.harness);
  const model = toSingleLine(runtime.model ?? "");
  const modelName = toSingleLine(runtime.modelName ?? "");
  const effort = toSingleLine(runtime.reasoningEffort ?? "");
  const modelLabel =
    modelName && modelName !== model ? `${modelName} (model slug: ${model})` : model;
  const modelInfo = model && model !== "auto" && model !== "default" ? `, as ${modelLabel}` : "";
  const effortInfo = effort ? ` with ${effort} reasoning effort` : "";
  const runtimeInfo = `<runtime_info>In case you're asked: you are running in T3 Code through the ${harness} harness${modelInfo}${effortInfo}. No need to mention this otherwise. You can embed images, video, and audio using Markdown image syntax with absolute file paths. Link every other file you cite or produce by its absolute path, as in [http.ts:42](/abs/path/http.ts:42), so the user can open it in T3 Code's files viewer.</runtime_info>`;
  const feedbackLine = AGENT_FEEDBACK_INSTRUCTIONS[runtime.agentFeedback ?? "off"];
  const feedback = feedbackLine ? `\n${feedbackLine}` : "";
  const workspace =
    runtime.runtimePolicy === undefined ? "" : buildWorkspaceInstructions(runtime.runtimePolicy);
  const orchestrator = buildOrchestratorPolicyInstructions({
    orchestratorPolicy: runtime.orchestratorPolicy,
    model: runtime.orchestratorParentModel ?? runtime.model,
  });
  const linked =
    runtime.pullRequestLinking === false
      ? runtimeInfo
      : `${runtimeInfo}\n\n${PULL_REQUEST_LINKING_INSTRUCTIONS}`;
  return [
    linked + feedback,
    ...(workspace === "" ? [] : [workspace]),
    ...(orchestrator === "" ? [] : [orchestrator]),
  ].join("\n\n");
}

function toSingleLine(value: string): string {
  return value.replaceAll(/\s+/g, " ").trim();
}

// Codex truncates context entries over 4,000 bytes, and this block is sent as its own entry.
const WORKSPACE_INSTRUCTIONS_MAX_BYTES = 3_600;
const FOLDER_NAME_MAX_LENGTH = 64;
// Control characters and Unicode line separators would let a name or path add lines.
const LINE_BREAKING = /[\p{Cc}\p{Zl}\p{Zp}]/gu;
const textEncoder = new TextEncoder();

const byteLength = (value: string) => textEncoder.encode(value).length;

/** Names come from users and disk; keep each one a short label that cannot close the block. */
function folderLabel(name: string): string {
  const label = Array.from(
    name.replaceAll(LINE_BREAKING, " ").replaceAll(/[<>`]/g, " ").replaceAll(/\s+/g, " ").trim(),
  );
  if (label.length === 0) return "folder";
  return label.length > FOLDER_NAME_MAX_LENGTH
    ? `${label.slice(0, FOLDER_NAME_MAX_LENGTH - 1).join("")}…`
    : label.join("");
}

const folderPath = (value: string) =>
  value.replaceAll(LINE_BREAKING, "?").replaceAll("<", "‹").replaceAll(">", "›");

/** Lists a multi-folder thread's folders. Empty for single-folder threads, so their text is unchanged. */
export function buildWorkspaceInstructions(
  runtimePolicy: Pick<ProviderAdapterV2RuntimePolicy, "cwd" | "workspace">,
): string {
  const workspace = runtimePolicy.workspace;
  if (workspace === undefined || workspace.folders.length === 0) return "";
  const head = [
    "<workspace_folders>",
    "This project spans several folders. Each Git repository has its own history and branches: run Git commands inside the repository you change, and commit each one separately.",
    ...(runtimePolicy.cwd === null
      ? []
      : [`- Your working directory: ${folderPath(runtimePolicy.cwd)}`]),
  ];
  const tail = ["</workspace_folders>"];
  const entries = workspace.folders.map(
    (folder) =>
      `- ${folderLabel(folder.name)} (${folder.isGitRepository ? "Git repository" : "folder"}): ${folderPath(folder.path)}`,
  );
  // Reserve room for the line that counts folders left out.
  let budget = WORKSPACE_INSTRUCTIONS_MAX_BYTES - byteLength([...head, ...tail].join("\n")) - 32;
  const shown: Array<string> = [];
  for (const entry of entries) {
    budget -= byteLength(entry) + 1;
    if (budget < 0) break;
    shown.push(entry);
  }
  const hidden = entries.length - shown.length;
  return [...head, ...shown, ...(hidden > 0 ? [`- Not listed: ${hidden} more`] : []), ...tail].join(
    "\n",
  );
}
