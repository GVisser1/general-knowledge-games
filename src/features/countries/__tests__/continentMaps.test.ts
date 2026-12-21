import { describe, expect, it } from "vite-plus/test";
import { getContinentMap, isInContinentBox } from "../continentMaps";
import { COUNTRIES } from "../countries";
import { FULL_VIEWPORT, getZoom } from "../mapViewport";
import { PACIFIC_MAP, WORLD_MAP } from "../worldGeography";

/** Russia's middle is in Siberia, outside Europe's view, though Moscow is in it. */
const OUTSIDE_THEIR_BOX = new Set(["ru"]);

describe("continentMaps", () => {
  it("shows the whole map for the whole world", () => {
    expect(getContinentMap("all")).toEqual({ projection: WORLD_MAP, viewport: FULL_VIEWPORT });
  });

  it("zooms in on each continent", () => {
    expect(getZoom(getContinentMap("europe").viewport)).toBeGreaterThan(1.5);
    expect(getZoom(getContinentMap("southAmerica").viewport)).toBeGreaterThan(1.5);
  });

  it("shows Oceania on the map with the Pacific in the middle", () => {
    expect(getContinentMap("oceania").projection).toBe(PACIFIC_MAP);
  });

  it("has nearly every country inside its continent's view", () => {
    const outside = COUNTRIES.filter((country) => !isInContinentBox(country.location, country.continent)).map(
      (country) => country.code,
    );

    expect(new Set(outside)).toEqual(OUTSIDE_THEIR_BOX);
  });
});
