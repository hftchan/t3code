import {
  DEFAULT_CLAUDE_MODEL_LIMITS,
  type ClaudeEffortCap,
  type ClaudeModelLimit,
  type ClaudeModelLimits,
  type ModelSelection,
} from "@t3tools/contracts";
import {
  getModelSelectionBooleanOptionValue,
  getModelSelectionStringOptionValue,
  getProviderOptionDescriptors,
  resolvePromptInjectedEffort,
} from "@t3tools/shared/model";

import {
  BUNDLED_CLAUDE_MODEL_CATALOG,
  getClaudeCatalogModelCapabilities,
  normalizeClaudeCatalogEffort,
  resolveClaudeCatalogApiModelId,
  resolveClaudeCatalogEffort,
  resolveClaudeCatalogModel,
  resolveClaudeModelSlug,
  type ClaudeModelCatalog,
} from "./provider/ClaudeModelCatalog.ts";

const CLAUDE_CODE_MODEL_ALIASES = new Set(["opus", "sonnet", "haiku", "fable"]);

const CLAUDE_EFFORT_ORDER: ReadonlyArray<ClaudeEffortCap> = [
  "low",
  "medium",
  "high",
  "xhigh",
  "max",
];

// Set from the server settings before each turn; one server runs one settings file.
let activeClaudeModelLimits: ClaudeModelLimits = DEFAULT_CLAUDE_MODEL_LIMITS;

export function setClaudeModelLimits(limits: ClaudeModelLimits): void {
  activeClaudeModelLimits = limits;
}

function limitFor(model: string, apiModelId: string): ClaudeModelLimit | undefined {
  return activeClaudeModelLimits[model] ?? activeClaudeModelLimits[apiModelId];
}

function clampEffort(effort: string | undefined, cap: ClaudeEffortCap): string {
  const rank = (value: string) => CLAUDE_EFFORT_ORDER.indexOf(value as ClaudeEffortCap);
  if (effort === undefined || rank(effort) < 0 || rank(effort) > rank(cap)) return cap;
  return effort;
}

export interface CompiledClaudeModelSelection {
  readonly apiModelId: string;
  readonly effort: string | undefined;
  readonly promptEffort: string | undefined;
  readonly settings: Readonly<Record<string, boolean>>;
  /** The alias of a custom model named like one, which Claude Code would otherwise expand. */
  readonly pinnedAlias: string | undefined;
  readonly queryIdentity: string;
}

export function compileClaudeModelSelection(
  selection: ModelSelection,
  catalog: ClaudeModelCatalog = BUNDLED_CLAUDE_MODEL_CATALOG,
): CompiledClaudeModelSelection {
  const capabilities = getClaudeCatalogModelCapabilities(catalog, selection.model);
  const descriptors = getProviderOptionDescriptors({
    caps: capabilities,
    selections: selection.options,
  });
  const supportsBoolean = (id: string) =>
    descriptors.some((descriptor) => descriptor.type === "boolean" && descriptor.id === id);
  const apiModelId = resolveClaudeCatalogApiModelId(catalog, selection);
  const limit = limitFor(selection.model, apiModelId);
  const rawEffort = getModelSelectionStringOptionValue(selection, "effort");
  const resolvedEffort = resolveClaudeCatalogEffort(catalog, selection.model, rawEffort);
  const normalizedEffort = normalizeClaudeCatalogEffort(catalog, resolvedEffort, selection.model);
  // The cap applies to every path that compiles a selection (turns, text generation, resumes),
  // so nothing runs above it whatever the thread or composer asked for.
  const hasEffort = descriptors.some((descriptor) => descriptor.id === "effort");
  const effort =
    limit?.maxEffort && hasEffort
      ? clampEffort(normalizedEffort, limit.maxEffort)
      : normalizedEffort;
  const fastModeRequested = getModelSelectionBooleanOptionValue(selection, "fastMode") ?? false;
  const fastMode = supportsBoolean("fastMode")
    ? limit && !limit.allowFastMode
      ? false
      : fastModeRequested
    : undefined;
  const inCatalog = resolveClaudeCatalogModel(catalog, selection.model) !== undefined;
  const thinking =
    !inCatalog || supportsBoolean("thinking")
      ? getModelSelectionBooleanOptionValue(selection, "thinking")
      : undefined;
  const ultracodeValue = descriptors.find(
    (descriptor) => descriptor.id === "ultracode",
  )?.currentValue;
  const ultracode =
    limit && !limit.allowUltracode && ultracodeValue === true ? false : ultracodeValue;
  const settings = {
    ...(typeof thinking === "boolean" ? { alwaysThinkingEnabled: thinking } : {}),
    ...(typeof fastMode === "boolean" ? { fastMode } : {}),
    ...(typeof ultracode === "boolean" ? { ultracode } : {}),
  };
  const promptEffort =
    resolvePromptInjectedEffort(capabilities, effort !== normalizedEffort ? effort : rawEffort) ??
    undefined;
  // An alias the catalog routes a built-in model to is Claude Code's own and is not pinned.
  const pinnedAlias =
    CLAUDE_CODE_MODEL_ALIASES.has(apiModelId) &&
    resolveClaudeModelSlug(catalog, selection.model) === apiModelId
      ? apiModelId
      : undefined;
  return {
    apiModelId,
    effort,
    promptEffort,
    settings,
    pinnedAlias,
    queryIdentity: JSON.stringify({
      apiModelId,
      effort: effort ?? null,
      settings,
      pinnedAlias: pinnedAlias ?? null,
    }),
  };
}
