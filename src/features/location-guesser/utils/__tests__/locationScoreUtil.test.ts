import { describe, expect, it } from "vite-plus/test";
import { getLocationPoints, isGoodLocationGuess, isLocationHit } from "../locationScoreUtil";

describe("locationScoreUtil", () => {
  it("gives full points for a click inside the country, fewer the further away", () => {
    expect(getLocationPoints(0)).toBe(100);
    expect(getLocationPoints(500)).toBe(72);
    expect(getLocationPoints(2000)).toBe(26);
    expect(getLocationPoints(20000)).toBe(0);
  });

  it("counts half the points or more as a good guess", () => {
    expect(isGoodLocationGuess(50)).toBe(true);
    expect(isGoodLocationGuess(49)).toBe(false);
  });

  it("counts a click just off the country as on it, and more so for tiny countries", () => {
    expect(isLocationHit(0, false)).toBe(true);
    expect(isLocationHit(10, false)).toBe(true);
    expect(isLocationHit(11, false)).toBe(false);
    expect(isLocationHit(80, true)).toBe(true);
    expect(isLocationHit(150, true)).toBe(false);
  });
});
