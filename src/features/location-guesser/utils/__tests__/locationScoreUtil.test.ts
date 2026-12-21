import { describe, expect, it } from "vite-plus/test";
import { isLocationHit } from "../locationScoreUtil";

describe("locationScoreUtil", () => {
  it("counts a click just off the country as on it, and more so for tiny countries", () => {
    expect(isLocationHit(0, false)).toBe(true);
    expect(isLocationHit(10, false)).toBe(true);
    expect(isLocationHit(11, false)).toBe(false);
    expect(isLocationHit(80, true)).toBe(true);
    expect(isLocationHit(150, true)).toBe(false);
  });
});
