import { describe, expect, it } from "vite-plus/test";
import type { Country } from "../countries";
import { COUNTRIES } from "../countries";
import { getDistanceToCountry, isSmallCountry, PACIFIC_MAP, WORLD_MAP } from "../worldGeography";

const findCountry = (code: string): Country => {
  const country = COUNTRIES.find((candidate) => candidate.code === code);
  if (!country) {
    throw new Error(`No country ${code}`);
  }
  return country;
};

describe("worldGeography", () => {
  it("doesn't count French Guiana as France, but does count Alaska as the United States", () => {
    const cayenne = { latitude: 4.9, longitude: -52.3 };
    const anchorage = { latitude: 61.2, longitude: -149.9 };

    expect(getDistanceToCountry(cayenne, findCountry("fr")).distanceKm).toBeGreaterThan(5000);
    expect(getDistanceToCountry(anchorage, findCountry("us")).distanceKm).toBe(0);
  });

  it("counts Crimea as Ukraine, not Russia", () => {
    const simferopol = { latitude: 44.95, longitude: 34.1 };

    expect(getDistanceToCountry(simferopol, findCountry("ua")).distanceKm).toBe(0);
    expect(getDistanceToCountry(simferopol, findCountry("ru")).distanceKm).toBeGreaterThan(0);
  });

  it("measures no distance for a point inside the country", () => {
    const brasilia = { latitude: -15.8, longitude: -47.9 };

    expect(getDistanceToCountry(brasilia, findCountry("br")).distanceKm).toBe(0);
  });

  it("measures to the country's nearest border, not its middle", () => {
    const lisbon = { latitude: 38.7, longitude: -9.1 };

    const { distanceKm } = getDistanceToCountry(lisbon, findCountry("es"));

    // Spain's border is about 150 km from Lisbon; its middle is about 500 km away.
    expect(distanceKm).toBeGreaterThan(50);
    expect(distanceKm).toBeLessThan(250);
  });

  it("measures to the location of a country too small for the map", () => {
    const malta = findCountry("mt");

    expect(getDistanceToCountry(malta.location, malta).distanceKm).toBe(0);
  });

  it("knows which countries are too small to see", () => {
    expect(isSmallCountry(findCountry("mt"))).toBe(true);
    expect(isSmallCountry(findCountry("br"))).toBe(false);
  });

  it("converts between the globe and the map", () => {
    const amsterdam = { latitude: 52.4, longitude: 4.9 };
    const mapPoint = WORLD_MAP.project(amsterdam);

    expect(mapPoint && WORLD_MAP.unproject(mapPoint)?.latitude).toBeCloseTo(amsterdam.latitude);
  });

  it("puts Samoa next to Fiji on the Pacific map, and far from it on the usual one", () => {
    const fiji = { latitude: -18, longitude: 175 };
    const samoa = { latitude: -13.6, longitude: -172.3 };
    const gap = (map: typeof WORLD_MAP): number => Math.abs((map.project(fiji)?.x ?? 0) - (map.project(samoa)?.x ?? 0));

    expect(gap(PACIFIC_MAP)).toBeLessThan(50);
    expect(gap(WORLD_MAP)).toBeGreaterThan(900);
  });
});
