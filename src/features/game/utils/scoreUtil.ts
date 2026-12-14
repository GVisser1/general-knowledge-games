export const POINTS_PER_ROUND = 100;
export const WRONG_GUESS_COST = 20;

/** What's left of a round's points after its costs, never below zero. */
export const getRemainingPoints = (costs: number): number => Math.max(0, POINTS_PER_ROUND - costs);
