// @effect-diagnostics globalDate:off
import type { UsageProviderKind, UsageTokenTotals } from "@t3tools/contracts";

import {
  tokenCount,
  totalTokens,
  type TranscriptUsageFormat,
  type UsageRecord,
} from "@t3tools/provider-core/server/usage";

// Local override: Gemini Web usage is reported under this provider in the usage ledger
// (the phone build only knows the older provider list). Change back to "gemini" to undo.
export const GEMINI_WEB_LEDGER_PROVIDER: UsageProviderKind = "cursor";

function estimateTokensFromChars(chars: unknown): number {
  if (typeof chars !== "number" || !Number.isFinite(chars) || chars <= 0) return 0;
  return Math.ceil(chars / 4);
}

/** Map Gemini Web mode names to LiteLLM-priced Gemini API models for estimated USD cost. */
export function geminiWebRateModel(model: string): string {
  const raw = model.replace(/^gemini-web:/i, "").trim().toLowerCase();
  if (raw.includes("neon") || raw.includes("carbon") || raw.includes("pro")) {
    return "gemini-2.5-pro";
  }
  return "gemini-2.5-flash";
}

function parseGeminiWebRecord(parsed: unknown): readonly UsageRecord[] {
  if (typeof parsed !== "object" || parsed === null) return [];
  const record = parsed as Record<string, unknown>;
  if (record["backend"] !== "web") return [];

  const ts = record["ts"];
  if (typeof ts !== "number" || !Number.isFinite(ts) || ts <= 0) return [];
  const timestampMs = ts > 1e12 ? Math.round(ts) : Math.round(ts * 1000);

  const rawModel =
    typeof record["model"] === "string" && record["model"].trim().length > 0
      ? record["model"].trim()
      : "default";
  const model = `gemini-web:${rawModel}`;

  const usage =
    typeof record["usage"] === "object" && record["usage"] !== null
      ? (record["usage"] as Record<string, unknown>)
      : {};

  let inputTokens = tokenCount(usage["input_tokens"] ?? usage["inputTokens"]);
  if (inputTokens === 0) {
    inputTokens = estimateTokensFromChars(record["prompt_chars"]);
  }
  let outputTokens = tokenCount(usage["output_tokens"] ?? usage["outputTokens"]);
  if (outputTokens === 0) {
    outputTokens = estimateTokensFromChars(usage["reply_chars"]);
  }

  const totals: UsageTokenTotals = {
    uncachedInputTokens: inputTokens,
    cachedInputTokens: 0,
    cacheCreationTokens: 0,
    outputTokens,
    reasoningTokens: 0,
  };
  if (totalTokens(totals) === 0) return [];

  const dayKey = new Date(timestampMs).toISOString().slice(0, 10);
  return [
    {
      provider: GEMINI_WEB_LEDGER_PROVIDER,
      timestampMs,
      model,
      rateModel: geminiWebRateModel(model),
      sessionId: `fyb-web-${dayKey}`,
      totals,
      reportedCostUsd: null,
      speed: "standard",
      dedupeKey: `fyb-web:${timestampMs}:${model}`,
    },
  ];
}

export function parseGeminiWebLine(line: string): readonly UsageRecord[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(line);
  } catch {
    return [];
  }
  return parseGeminiWebRecord(parsed);
}

export const geminiWebUsageFormat: TranscriptUsageFormat<void> = {
  selectFields: {
    ts: true,
    backend: true,
    model: true,
    prompt_chars: true,
    usage: true,
  },
  usageMarkers: ['"web"'],
  parseLine: (line) => parseGeminiWebLine(line),
  parseProjected: (projected) => parseGeminiWebRecord(projected),
};
