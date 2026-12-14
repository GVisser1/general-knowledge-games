import { describe, expect, it } from "vite-plus/test";
import { getFlagRoundPoints, getNextRevealCost, getRevealRadius, isFlagFullyRevealed } from "../revealUtil";

describe("revealUtil", () => {
  it("makes every reveal bigger than the one before", () => {
    const radii = [0, 1, 2, 3, 4, 5].map(getRevealRadius);

    expect(radii.toSorted((first, second) => first - second)).toEqual(radii);
    expect(new Set(radii).size).toBe(radii.length);
  });

  it("uncovers the whole flag on the sixth reveal", () => {
    expect(isFlagFullyRevealed(5)).toBe(false);
    expect(isFlagFullyRevealed(6)).toBe(true);
  });

  it("only charges for reveals after the first", () => {
    expect(getNextRevealCost(0)).toBe(0);
    expect(getNextRevealCost(1)).toBe(10);
  });

  it("takes 10 points per paid reveal and 20 per wrong guess, down to zero", () => {
    expect(getFlagRoundPoints(0, 0)).toBe(100);
    expect(getFlagRoundPoints(1, 0)).toBe(100);
    expect(getFlagRoundPoints(6, 0)).toBe(50);
    expect(getFlagRoundPoints(3, 2)).toBe(40);
    expect(getFlagRoundPoints(6, 4)).toBe(0);
  });
});
