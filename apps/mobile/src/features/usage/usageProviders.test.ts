import { expect, it, vi } from "vite-plus/test";

import { PROVIDER_LABEL, PROVIDER_ORDER, usageProviderKind } from "./usageProviders";

vi.mock("../settings/appearance/AppearancePreferencesProvider", () => ({
  useAppearancePreferences: () => ({ themeAppearance: "dark" }),
}));

it("lists Gemini Web on the usage page and maps its ACP driver to it", () => {
  expect(PROVIDER_ORDER).toContain("gemini");
  expect(PROVIDER_LABEL.gemini).toBe("Gemini Web");
  expect(usageProviderKind("acpRegistry")).toBe("gemini");
  expect(usageProviderKind("antigravity")).toBe("antigravity");
});
