import { getRemainingPoints, WRONG_GUESS_COST } from "../../game/utils/scoreUtil";
import type { FlagHint } from "./hintUtil";
import { getHintsCost } from "./hintUtil";

export const MAX_REVEALS = 10;
export const REVEAL_COST = 5;
/** The flag's size in its SVG's own units, at the 4:3 ratio of the flag images. */
export const FLAG_WIDTH = 400;
export const FLAG_HEIGHT = 300;

/** The radius of each reveal before the last, which uncovers the whole flag. Each one is bigger than the one before. */
const REVEAL_RADII = [20, 25, 30, 35, 40, 45, 50, 60, 75];

export type FlagPoint = {
  x: number;
  y: number;
};

/** Reaches every corner from any point on the flag, so the last reveal uncovers all of it wherever it's clicked. */
const FULL_REVEAL_RADIUS = Math.hypot(FLAG_WIDTH, FLAG_HEIGHT);

export const getRevealRadius = (revealIndex: number): number => REVEAL_RADII[revealIndex] ?? FULL_REVEAL_RADIUS;

export const isFlagFullyRevealed = (revealCount: number): boolean => revealCount >= MAX_REVEALS;

/** The first reveal is free; every one after it costs points. */
export const getNextRevealCost = (revealCount: number): number => (revealCount === 0 ? 0 : REVEAL_COST);

const getPaidRevealCount = (revealCount: number): number => Math.max(0, revealCount - 1);

export const getFlagRoundPoints = (revealCount: number, wrongGuessCount: number, hints: FlagHint[]): number =>
  getRemainingPoints(
    getPaidRevealCount(revealCount) * REVEAL_COST + wrongGuessCount * WRONG_GUESS_COST + getHintsCost(hints),
  );
