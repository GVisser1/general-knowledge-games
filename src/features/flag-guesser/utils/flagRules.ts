import type { GameSearch } from "../../game/gameSettings";
import { isOneOf, validateGameSearch } from "../../game/gameSettings";
import type { FlagHint } from "./hintUtil";

export type FlagDifficulty = "easy" | "normal" | "hard";

/** What a round of the flag guesser allows and costs. Every round starts at 100 points. */
export type FlagRules = {
  /**
   * How many reveals a round allows. Reveals grow the same way on every difficulty, and the whole flag shows only at
   * `REVEALS_TO_FULL_FLAG`, so fewer than that leaves part of it hidden until the round is over.
   */
  maxReveals: number;
  /** For every reveal after the first, which is free. */
  revealCost: number;
  wrongGuessCost: number;
  hintCosts: Record<FlagHint, number>;
};

export const FLAG_DIFFICULTIES: FlagDifficulty[] = ["easy", "normal", "hard"];
export const DEFAULT_FLAG_DIFFICULTY: FlagDifficulty = "normal";

export const FLAG_RULES: Record<FlagDifficulty, FlagRules> = {
  easy: {
    maxReveals: 10,
    revealCost: 3,
    wrongGuessCost: 10,
    hintCosts: { continent: 2, neighbours: 5, firstLetter: 10 },
  },
  normal: {
    maxReveals: 10,
    revealCost: 5,
    wrongGuessCost: 20,
    hintCosts: { continent: 5, neighbours: 10, firstLetter: 15 },
  },
  hard: {
    maxReveals: 6,
    revealCost: 10,
    wrongGuessCost: 25,
    hintCosts: { continent: 10, neighbours: 20, firstLetter: 30 },
  },
};

export type FlagSearch = GameSearch & {
  difficulty?: FlagDifficulty;
};

/** The shared settings, plus the difficulty, which is left out of the address bar at its default. */
export const validateFlagSearch = (search: Record<string, unknown>): FlagSearch => ({
  ...validateGameSearch(search),
  difficulty: isOneOf(FLAG_DIFFICULTIES, search.difficulty) ? search.difficulty : undefined,
});
