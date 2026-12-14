import { getRemainingPoints, WRONG_GUESS_COST } from "../../game/utils/scoreUtil";

export const MAX_REVEALS = 6;
export const REVEAL_COST = 10;
/** The flag's size in its SVG's own units, at the 4:3 ratio of the flag images. */
export const FLAG_WIDTH = 400;
export const FLAG_HEIGHT = 300;

/** The radius of each reveal before the last, which uncovers the whole flag. Each one is bigger than the one before. */
const REVEAL_RADII = [20, 30, 35, 40, 50, 75];

export type FlagPoint = {
  x: number;
  y: number;
};

export const getRevealRadius = (revealIndex: number): number => REVEAL_RADII[revealIndex] ?? FLAG_WIDTH;

export const isFlagFullyRevealed = (revealCount: number): boolean => revealCount >= MAX_REVEALS;

/** The first reveal is free; every one after it costs points. */
export const getNextRevealCost = (revealCount: number): number => (revealCount === 0 ? 0 : REVEAL_COST);

const getPaidRevealCount = (revealCount: number): number => Math.max(0, revealCount - 1);

export const getFlagRoundPoints = (revealCount: number, wrongGuessCount: number): number =>
  getRemainingPoints(getPaidRevealCount(revealCount) * REVEAL_COST + wrongGuessCount * WRONG_GUESS_COST);
