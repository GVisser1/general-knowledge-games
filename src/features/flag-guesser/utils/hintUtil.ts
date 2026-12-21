import { sumBy } from "lodash-es";
import type { ContinentFilter } from "../../game/gameSettings";

export type FlagHint = "continent" | "neighbours" | "firstLetter";

/** From vague to telling, which is also the order they're offered in. */
export const FLAG_HINTS: FlagHint[] = ["continent", "neighbours", "firstLetter"];

/** What the hints cost together; the costs depend on the difficulty, and the more a hint gives away, the more. */
export const getHintsCost = (hints: FlagHint[], costs: Record<FlagHint, number>): number =>
  sumBy(hints, (hint) => costs[hint]);

/** The continent is no hint when the player already chose to play one continent. */
export const getAvailableHints = (continent: ContinentFilter): FlagHint[] =>
  continent === "all" ? FLAG_HINTS : FLAG_HINTS.filter((hint) => hint !== "continent");
