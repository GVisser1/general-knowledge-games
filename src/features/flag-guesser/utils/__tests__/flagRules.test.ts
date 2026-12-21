import { describe, expect, it } from "vite-plus/test";
import { FLAG_RULES, validateFlagSearch } from "../flagRules";
import { getFlagRoundPoints } from "../revealUtil";

describe("flagRules", () => {
  it("allows fewer reveals on Hard, and charges less the easier the difficulty", () => {
    const { easy, normal, hard } = FLAG_RULES;

    expect(easy.maxReveals).toBe(normal.maxReveals);
    expect(normal.maxReveals).toBeGreaterThan(hard.maxReveals);
    for (const cost of ["revealCost", "wrongGuessCost"] as const) {
      expect(easy[cost]).toBeLessThan(normal[cost]);
      expect(normal[cost]).toBeLessThan(hard[cost]);
    }
  });

  it("still leaves points after every allowed reveal on every difficulty", () => {
    for (const rules of Object.values(FLAG_RULES)) {
      expect(getFlagRoundPoints(rules, rules.maxReveals, 0, [])).toBeGreaterThan(0);
    }
  });

  it("ignores an unknown difficulty in the address bar", () => {
    expect(validateFlagSearch({ difficulty: "impossible", continent: "asia" })).toEqual({
      difficulty: undefined,
      continent: "asia",
    });
  });
});
