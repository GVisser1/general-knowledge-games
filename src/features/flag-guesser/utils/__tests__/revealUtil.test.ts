import { describe, expect, it } from "vite-plus/test";
import { getFlagRoundPoints, getNextRevealCost, getRevealRadius, isFlagFullyRevealed } from "../revealUtil";

describe("revealUtil", () => {
  it("makes every reveal bigger than the one before", () => {
    const radii = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(getRevealRadius);

    expect(radii.toSorted((first, second) => first - second)).toEqual(radii);
    expect(new Set(radii).size).toBe(radii.length);
  });

  it("uncovers the whole flag on the tenth reveal", () => {
    expect(isFlagFullyRevealed(9)).toBe(false);
    expect(isFlagFullyRevealed(10)).toBe(true);
    expect(getRevealRadius(9)).toBeGreaterThanOrEqual(500);
  });

  it("only charges for reveals after the first", () => {
    expect(getNextRevealCost(0)).toBe(0);
    expect(getNextRevealCost(1)).toBe(5);
  });

  it("takes 5 points per paid reveal, 20 per wrong guess and each hint's cost, down to zero", () => {
    expect(getFlagRoundPoints(0, 0, [])).toBe(100);
    expect(getFlagRoundPoints(1, 0, [])).toBe(100);
    expect(getFlagRoundPoints(10, 0, [])).toBe(55);
    expect(getFlagRoundPoints(3, 2, [])).toBe(50);
    expect(getFlagRoundPoints(3, 0, ["continent", "firstLetter"])).toBe(70);
    expect(getFlagRoundPoints(10, 4, [])).toBe(0);
  });
});
