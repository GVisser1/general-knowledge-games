import { describe, expect, it } from "vite-plus/test";
import type { Country } from "../../countries";
import { COUNTRIES } from "../../countries";
import {
  findCapitalName,
  findCountryName,
  formatCapitals,
  getCapitalOptions,
  getCountryOptions,
  getFlagUrl,
  isCapitalGuessCorrect,
  isCountryGuessCorrect,
} from "../quizUtil";

const NETHERLANDS: Country = {
  code: "nl",
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
};
const SOUTH_AFRICA: Country = {
  code: "za",
  names: { en: "South Africa", nl: "Zuid-Afrika" },
  capitals: [
    { en: "Pretoria", nl: "Pretoria" },
    { en: "Bloemfontein", nl: "Bloemfontein" },
    { en: "Cape Town", nl: "Kaapstad" },
  ],
};
const AUSTRIA: Country = {
  code: "at",
  names: { en: "Austria", nl: "Oostenrijk" },
  capitals: [{ en: "Vienna", nl: "Wenen" }],
};

describe("quizUtil", () => {
  it("has a flag for every country", () => {
    const countriesWithoutFlag = COUNTRIES.filter((country) => getFlagUrl(country) === undefined);

    expect(countriesWithoutFlag).toEqual([]);
  });

  it("sorts the countries by their name in the chosen language", () => {
    const countries = [SOUTH_AFRICA, NETHERLANDS, AUSTRIA];

    expect(getCountryOptions(countries, "en").map((option) => option.label)).toEqual([
      "Austria",
      "Netherlands",
      "South Africa",
    ]);
    expect(getCountryOptions(countries, "nl")).toEqual([
      { value: "nl", label: "Nederland" },
      { value: "at", label: "Oostenrijk" },
      { value: "za", label: "Zuid-Afrika" },
    ]);
  });

  it("lists every capital once by its English name, labelled in the chosen language", () => {
    expect(getCapitalOptions([SOUTH_AFRICA, AUSTRIA, AUSTRIA], "nl")).toEqual([
      { value: "Bloemfontein", label: "Bloemfontein" },
      { value: "Cape Town", label: "Kaapstad" },
      { value: "Pretoria", label: "Pretoria" },
      { value: "Vienna", label: "Wenen" },
    ]);
  });

  it("finds the name of a guess in the chosen language", () => {
    expect(findCountryName([AUSTRIA], "at", "nl")).toBe("Oostenrijk");
    expect(findCapitalName([AUSTRIA], "Vienna", "nl")).toBe("Wenen");
  });

  it("checks a country guess by its code", () => {
    expect(isCountryGuessCorrect(NETHERLANDS, "nl")).toBe(true);
    expect(isCountryGuessCorrect(NETHERLANDS, "za")).toBe(false);
  });

  it("accepts any capital of a country with several", () => {
    expect(isCapitalGuessCorrect(SOUTH_AFRICA, "Cape Town")).toBe(true);
    expect(isCapitalGuessCorrect(SOUTH_AFRICA, "Amsterdam")).toBe(false);
  });

  it("lists several capitals as alternatives in the chosen language", () => {
    expect(formatCapitals(NETHERLANDS.capitals, "en")).toBe("Amsterdam");
    expect(formatCapitals(SOUTH_AFRICA.capitals, "en")).toBe("Pretoria, Bloemfontein, or Cape Town");
    expect(formatCapitals(SOUTH_AFRICA.capitals, "nl")).toBe("Pretoria, Bloemfontein of Kaapstad");
  });
});
