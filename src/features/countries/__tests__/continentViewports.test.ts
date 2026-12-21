import { describe, expect, it } from "vite-plus/test";
import { getContinentViewport, isInContinentBox } from "../continentViewports";
import { COUNTRIES } from "../countries";
import { FULL_VIEWPORT, getZoom } from "../mapViewport";

/** Russia's middle is in Siberia, and Samoa and Tonga are past the date line; their capitals are in view or off it. */
const OUTSIDE_THEIR_BOX = new Set(["ru", "ws", "to"]);

describe("continentViewports", () => {
  it("shows the whole map for the whole world", () => {
    expect(getContinentViewport("all")).toEqual(FULL_VIEWPORT);
  });

  it("zooms in on each continent", () => {
    expect(getZoom(getContinentViewport("europe"))).toBeGreaterThan(1.5);
    expect(getZoom(getContinentViewport("southAmerica"))).toBeGreaterThan(1.5);
  });

  it("has nearly every country inside its continent's view", () => {
    const outside = COUNTRIES.filter((country) => !isInContinentBox(country.location, country.continent)).map(
      (country) => country.code,
    );

    expect(new Set(outside)).toEqual(OUTSIDE_THEIR_BOX);
  });
});
