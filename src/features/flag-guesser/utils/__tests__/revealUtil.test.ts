import { describe, expect, it } from "vite-plus/test";
import { getFlagRoundPoints, getNextRevealCost, getRevealRadius, isFlagFullyRevealed } from "../revealUtil";

describe("revealUtil", () => {
  it("makes every reveal bigger than the one before", () => {
    const radii = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(getRevealRadius);

    expect(radii.toSorted((first, second) => first - second)).toEqual(radii);
    expect(new Set(radii).size).toBe(radii.length);
  });

  it("uncovers the whole flag on the ninth reveal", () => {
    expect(isFlagFullyRevealed(8)).toBe(false);
    expect(isFlagFullyRevealed(9)).toBe(true);
    expect(getRevealRadius(8)).toBeGreaterThanOrEqual(500);
  });

  it("only charges for reveals after the first", () => {
    expect(getNextRevealCost(0)).toBe(0);
    expect(getNextRevealCost(1)).toBe(5);
  });

  it("takes 5 points per paid reveal and 20 per wrong guess, down to zero", () => {
    expect(getFlagRoundPoints(0, 0)).toBe(100);
    expect(getFlagRoundPoints(1, 0)).toBe(100);
    expect(getFlagRoundPoints(9, 0)).toBe(60);
    expect(getFlagRoundPoints(3, 2)).toBe(50);
    expect(getFlagRoundPoints(9, 4)).toBe(0);
  });
});
