import { getRemainingPoints } from "../../game/utils/scoreUtil";
import type { FlagRules } from "./flagRules";
import type { FlagHint } from "./hintUtil";
import { getHintsCost } from "./hintUtil";

/** The flag's size in its SVG's own units, at the 4:3 ratio of the flag images. */
export const FLAG_WIDTH = 400;
export const FLAG_HEIGHT = 300;

const FIRST_REVEAL_RADIUS = 20;
const LAST_PARTIAL_REVEAL_RADIUS = 75;
/** Above 1, so reveals grow slowly at first and faster towards the end, when the player is stuck. */
const REVEAL_GROWTH = 1.5;
/** Reaches every corner from any point on the flag, so the last reveal uncovers all of it wherever it's clicked. */
const FULL_REVEAL_RADIUS = Math.hypot(FLAG_WIDTH, FLAG_HEIGHT);

export type FlagPoint = {
  x: number;
  y: number;
};

/** Each reveal is bigger than the one before, until this one uncovers the whole flag. The same on every difficulty. */
export const REVEALS_TO_FULL_FLAG = 10;
const LAST_PARTIAL_REVEAL_INDEX = REVEALS_TO_FULL_FLAG - 2;

export const getRevealRadius = (revealIndex: number): number => {
  if (revealIndex > LAST_PARTIAL_REVEAL_INDEX) {
    return FULL_REVEAL_RADIUS;
  }
  const progress = revealIndex / LAST_PARTIAL_REVEAL_INDEX;
  return FIRST_REVEAL_RADIUS + (LAST_PARTIAL_REVEAL_RADIUS - FIRST_REVEAL_RADIUS) * progress ** REVEAL_GROWTH;
};

export const isFlagFullyRevealed = (revealCount: number): boolean => revealCount >= REVEALS_TO_FULL_FLAG;

/** False once the flag is fully uncovered, or the difficulty allows no more reveals. */
export const canRevealMore = (revealCount: number, rules: FlagRules): boolean =>
  revealCount < Math.min(rules.maxReveals, REVEALS_TO_FULL_FLAG);

/** The first reveal is free; every one after it costs points. */
export const getNextRevealCost = (revealCount: number, rules: FlagRules): number =>
  revealCount === 0 ? 0 : rules.revealCost;

const getPaidRevealCount = (revealCount: number): number => Math.max(0, revealCount - 1);

export const getFlagRoundPoints = (
  rules: FlagRules,
  revealCount: number,
  wrongGuessCount: number,
  hints: FlagHint[],
): number =>
  getRemainingPoints(
    getPaidRevealCount(revealCount) * rules.revealCost +
      wrongGuessCount * rules.wrongGuessCost +
      getHintsCost(hints, rules.hintCosts),
  );
