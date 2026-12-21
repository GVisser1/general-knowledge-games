import { describe, expect, it } from "vite-plus/test";
import { MESSAGES } from "../../../i18n/messages";
import { COUNTRIES } from "../countries";

describe("COUNTRIES", () => {
  it("has a continent with a name in every language for each country", () => {
    for (const messages of Object.values(MESSAGES)) {
      const countriesWithoutContinentName = COUNTRIES.filter(
        (country) => !messages.flagGuesser.continents[country.continent],
      );

      expect(countriesWithoutContinentName).toEqual([]);
    }
  });

  it("only lists neighbours that are in the game", () => {
    const codes = new Set(COUNTRIES.map((country) => country.code));

    expect(COUNTRIES.flatMap((country) => country.neighbours).filter((code) => !codes.has(code))).toEqual([]);
  });
});
