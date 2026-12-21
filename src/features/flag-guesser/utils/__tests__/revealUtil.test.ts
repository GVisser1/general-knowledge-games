import { describe, expect, it } from "vite-plus/test";
import { FLAG_RULES } from "../flagRules";
import {
  canRevealMore,
  getFlagRoundPoints,
  getNextRevealCost,
  getRevealRadius,
  isFlagFullyRevealed,
  REVEALS_TO_FULL_FLAG,
} from "../revealUtil";

const NORMAL = FLAG_RULES.normal;

describe("revealUtil", () => {
  it("makes every reveal bigger, and the tenth uncover the whole flag", () => {
    const radii = Array.from({ length: REVEALS_TO_FULL_FLAG }, (_, index) => getRevealRadius(index));

    expect(radii.toSorted((first, second) => first - second)).toEqual(radii);
    expect(new Set(radii).size).toBe(radii.length);
    expect(radii.at(-1)).toBeGreaterThanOrEqual(500);
    expect(isFlagFullyRevealed(9)).toBe(false);
    expect(isFlagFullyRevealed(10)).toBe(true);
  });

  it("stops reveals at the difficulty's limit, so Hard never shows the whole flag", () => {
    expect(canRevealMore(9, NORMAL)).toBe(true);
    expect(canRevealMore(10, NORMAL)).toBe(false);
    expect(canRevealMore(5, FLAG_RULES.hard)).toBe(true);
    expect(canRevealMore(6, FLAG_RULES.hard)).toBe(false);
  });

  it("only charges for reveals after the first", () => {
    expect(getNextRevealCost(0, NORMAL)).toBe(0);
    expect(getNextRevealCost(1, NORMAL)).toBe(5);
    expect(getNextRevealCost(1, FLAG_RULES.hard)).toBe(10);
  });

  it("takes the cost of reveals, wrong guesses and hints, down to zero", () => {
    expect(getFlagRoundPoints(NORMAL, 0, 0, [])).toBe(100);
    expect(getFlagRoundPoints(NORMAL, 1, 0, [])).toBe(100);
    expect(getFlagRoundPoints(NORMAL, 10, 0, [])).toBe(55);
    expect(getFlagRoundPoints(NORMAL, 3, 2, [])).toBe(50);
    expect(getFlagRoundPoints(NORMAL, 3, 0, ["continent", "firstLetter"])).toBe(70);
    expect(getFlagRoundPoints(NORMAL, 10, 4, [])).toBe(0);
  });
});
