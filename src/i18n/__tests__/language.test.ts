import { afterEach, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { detectLanguage, saveLanguage } from "../language";

const mockBrowserLanguages = (languages: string[]): void => {
  vi.spyOn(navigator, "languages", "get").mockReturnValue(languages);
};

describe("language", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("uses the first supported browser language", () => {
    mockBrowserLanguages(["de-DE", "nl-BE", "en-US"]);

    expect(detectLanguage()).toBe("nl");
  });

  it("falls back to English", () => {
    mockBrowserLanguages(["fr-FR"]);

    expect(detectLanguage()).toBe("en");
  });

  it("prefers the language the visitor chose", () => {
    mockBrowserLanguages(["nl-NL"]);
    saveLanguage("en");

    expect(detectLanguage()).toBe("en");
  });
});
