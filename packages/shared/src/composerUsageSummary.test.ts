import { describe, expect, it } from "vite-plus/test";

import { composerUsageSummary } from "./usageLimitsCopy.ts";

describe("composerUsageSummary", () => {
  it("shows the tightest session and weekly room across groups", () => {
    expect(
      composerUsageSummary(
        [
          { kind: "session", label: "Gemini · 5-hour", remaining: 85 },
          { kind: "session", label: "Claude and GPT · 5-hour", remaining: 100 },
          { kind: "weekly", label: "Gemini · Weekly", remaining: 65 },
          { kind: "weekly", label: "Claude and GPT · Weekly", remaining: 50 },
        ],
        null,
      ),
    ).toEqual({
      notice: null,
      session: { label: "Gemini · 5-hour", remaining: 85 },
      weekly: { label: "Claude and GPT · Weekly", remaining: 50 },
    });
  });

  it("returns the notice when there are no windows", () => {
    expect(composerUsageSummary([], "Sign in with Google to see Antigravity limits.")).toEqual({
      notice: "Sign in with Google to see Antigravity limits.",
      session: null,
      weekly: null,
    });
  });
});
