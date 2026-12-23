import { describe, expect, it } from "vite-plus/test";
import { getCompassDirection, getDistanceKm, getMapDirection } from "../geoUtil";

const AMSTERDAM = { latitude: 52.37, longitude: 4.9 };
const PARIS = { latitude: 48.86, longitude: 2.35 };
const BERLIN = { latitude: 52.52, longitude: 13.4 };
const TOKYO = { latitude: 35.68, longitude: 139.69 };
const ALASKA = { latitude: 64, longitude: -150 };
const SYDNEY = { latitude: -33.87, longitude: 151.21 };
const NASSAU = { latitude: 25.05, longitude: -77.35 };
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

  it("never points past the edge of the map", () => {
    expect(getMapDirection(SYDNEY, NASSAU, 0)).toEqual({ direction: "west", isOverEdge: true });
    expect(getMapDirection(ALASKA, KAMCHATKA, 0)).toEqual({ direction: "east", isOverEdge: true });
    expect(getMapDirection(AMSTERDAM, TOKYO, 0)).toEqual({ direction: "east", isOverEdge: false });
    // With the Pacific in the middle, nothing is in the way.
    expect(getMapDirection(ALASKA, KAMCHATKA, 150)).toEqual({ direction: "west", isOverEdge: false });
  });
});
