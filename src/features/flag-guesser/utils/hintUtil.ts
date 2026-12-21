import { sumBy } from "lodash-es";

export type FlagHint = "continent" | "neighbours" | "firstLetter";

/** From vague to telling, which is also the order they're offered in. */
export const FLAG_HINTS: FlagHint[] = ["continent", "neighbours", "firstLetter"];

/** The more a hint gives away, the more it costs. */
export const HINT_COSTS: Record<FlagHint, number> = {
  continent: 5,
  neighbours: 10,
  firstLetter: 15,
};

export const getHintsCost = (hints: FlagHint[]): number => sumBy(hints, (hint) => HINT_COSTS[hint]);
