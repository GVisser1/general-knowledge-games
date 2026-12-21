import { describe, expect, it } from "vite-plus/test";
import { COUNTRIES } from "../../countries/countries";
import {
  CONTINENT_FILTERS,
  filterCountries,
  getBestScoreKey,
  getContinentFilter,
  toContinentSearch,
  validateGameSearch,
} from "../gameSettings";

describe("gameSettings", () => {
  it("has countries for every continent", () => {
    for (const continent of CONTINENT_FILTERS) {
      expect(filterCountries(COUNTRIES, continent).length).toBeGreaterThan(0);
    }
  });

  it("ignores an unknown continent in the address bar and leaves the default out of it", () => {
    expect(getContinentFilter(validateGameSearch({ continent: "atlantis" }))).toBe("all");
    expect(toContinentSearch("all")).toEqual({ continent: undefined });
    expect(toContinentSearch("europe")).toEqual({ continent: "europe" });
  });

  it("keeps the old best score key for the default settings", () => {
    expect(getBestScoreKey("flag-guesser", "all")).toBe("best-score:flag-guesser");
    expect(getBestScoreKey("flag-guesser", "asia")).toBe("best-score:flag-guesser:asia");
    expect(getBestScoreKey("flag-guesser", "asia", "hard")).toBe("best-score:flag-guesser:hard:asia");
  });
});
