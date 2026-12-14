import { describe, expect, it } from "vite-plus/test";
import { getLocationPoints, isGoodLocationGuess } from "../locationScoreUtil";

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
});
