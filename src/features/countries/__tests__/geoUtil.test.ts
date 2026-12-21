import { describe, expect, it } from "vite-plus/test";
import { getCompassDirection, getDistanceKm } from "../geoUtil";

const AMSTERDAM = { latitude: 52.37, longitude: 4.9 };
const PARIS = { latitude: 48.86, longitude: 2.35 };
const BERLIN = { latitude: 52.52, longitude: 13.4 };
const TOKYO = { latitude: 35.68, longitude: 139.69 };
const ALASKA = { latitude: 64, longitude: -150 };
const KAMCHATKA = { latitude: 56, longitude: 160 };

describe("geoUtil", () => {
  it("measures the distance over the earth", () => {
    expect(getDistanceKm(AMSTERDAM, PARIS)).toBeCloseTo(430, -1);
    expect(getDistanceKm(AMSTERDAM, AMSTERDAM)).toBe(0);
  });

  it("gives the direction to head in", () => {
    expect(getCompassDirection(PARIS, AMSTERDAM)).toBe("northEast");
    expect(getCompassDirection(AMSTERDAM, PARIS)).toBe("southWest");
    expect(getCompassDirection(AMSTERDAM, BERLIN)).toBe("east");
    // As it looks on the map, though the shortest route there heads north-east.
    expect(getCompassDirection(AMSTERDAM, TOKYO)).toBe("east");
    expect(getCompassDirection(ALASKA, KAMCHATKA)).toBe("west");
  });
});
