import { describe, expect, it } from "vite-plus/test";
import type { Country } from "../countries";
import { COUNTRIES } from "../countries";
import {
  findCapitalName,
  findCountryName,
  formatCapitals,
  getCapitalOptions,
  getCountryOptions,
  getFlagUrl,
  isCapitalOf,
} from "../countryUtil";

const NETHERLANDS: Country = {
  code: "nl",
  numericCode: "528",
  location: { latitude: 52.5, longitude: 5.75 },
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
  continent: "europe",
  neighbours: ["be", "de"],
};
const SOUTH_AFRICA: Country = {
  code: "za",
  numericCode: "710",
  location: { latitude: -29, longitude: 24 },
  names: { en: "South Africa", nl: "Zuid-Afrika" },
  capitals: [
    { en: "Pretoria", nl: "Pretoria" },
    { en: "Bloemfontein", nl: "Bloemfontein" },
    { en: "Cape Town", nl: "Kaapstad" },
  ],
  continent: "africa",
  neighbours: ["bw", "ls", "mz", "na", "sz", "zw"],
};
const AUSTRIA: Country = {
  code: "at",
  numericCode: "040",
  location: { latitude: 47.33, longitude: 13.33 },
  names: { en: "Austria", nl: "Oostenrijk" },
  capitals: [{ en: "Vienna", nl: "Wenen" }],
  continent: "europe",
  neighbours: ["de", "cz", "sk", "hu", "si", "it", "ch", "li"],
};

describe("countryUtil", () => {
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

  it("accepts any capital of a country with several", () => {
    expect(isCapitalOf(SOUTH_AFRICA, "Cape Town")).toBe(true);
    expect(isCapitalOf(SOUTH_AFRICA, "Amsterdam")).toBe(false);
  });

  it("lists several capitals as alternatives in the chosen language", () => {
    expect(formatCapitals(NETHERLANDS.capitals, "en")).toBe("Amsterdam");
    expect(formatCapitals(SOUTH_AFRICA.capitals, "en")).toBe("Pretoria, Bloemfontein, or Cape Town");
    expect(formatCapitals(SOUTH_AFRICA.capitals, "nl")).toBe("Pretoria, Bloemfontein of Kaapstad");
  });
});
