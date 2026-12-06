import { describe, expect, it } from "@effect/vitest";

import {
  GEMINI_WEB_LEDGER_PROVIDER,
  geminiWebRateModel,
  parseGeminiWebLine,
} from "./geminiWebUsage.ts";

describe("geminiWebUsage", () => {
  it("parses web entries with explicit token counts and maps Neon to gemini-2.5-pro", () => {
    const line = JSON.stringify({
      ts: 1796393538.64,
      backend: "web",
      model: "Neon",
      effort: "default",
      seconds: 48.1,
      status: "ok",
      usage: {
        files: 0,
        reply_chars: 1669,
        input_tokens: 16525,
        output_tokens: 418,
        estimated: true,
      },
      prompt_chars: 66099,
    });

    const records = parseGeminiWebLine(line);
    expect(records).toHaveLength(1);
    expect(records[0]).toMatchObject({
      provider: GEMINI_WEB_LEDGER_PROVIDER,
      model: "gemini-web:Neon",
      rateModel: "gemini-2.5-pro",
      totals: {
        uncachedInputTokens: 16525,
        cachedInputTokens: 0,
        cacheCreationTokens: 0,
        outputTokens: 418,
        reasoningTokens: 0,
      },
      reportedCostUsd: null,
    });
  });

  it("estimates tokens from prompt_chars and reply_chars when token fields are absent", () => {
    const line = JSON.stringify({
      ts: 1796276012.07,
      backend: "web",
      model: "default",
      usage: { files: 0, reply_chars: 168 },
      prompt_chars: 3299,
    });

    const records = parseGeminiWebLine(line);
    expect(records).toHaveLength(1);
    expect(records[0]?.totals.uncachedInputTokens).toBe(825);
    expect(records[0]?.totals.outputTokens).toBe(42);
    expect(records[0]?.rateModel).toBe("gemini-2.5-flash");
  });

  it("skips non-web backend entries", () => {
    const line = JSON.stringify({
      ts: 1796390451.06,
      backend: "agy",
      model: "default",
      usage: { input_tokens: 9879, output_tokens: 21 },
    });

    expect(parseGeminiWebLine(line)).toEqual([]);
  });

  it("maps web modes to LiteLLM-priced Gemini models", () => {
    expect(geminiWebRateModel("gemini-web:Neon")).toBe("gemini-2.5-pro");
    expect(geminiWebRateModel("gemini-web:Carbon")).toBe("gemini-2.5-pro");
    expect(geminiWebRateModel("gemini-web:Auto")).toBe("gemini-2.5-flash");
    expect(geminiWebRateModel("gemini-web:Hydrogen")).toBe("gemini-2.5-flash");
  });
});
