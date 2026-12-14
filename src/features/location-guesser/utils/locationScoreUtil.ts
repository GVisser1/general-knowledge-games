import { POINTS_PER_ROUND } from "../../game/utils/scoreUtil";

// Points halve about every 1,000 km: 500 km away still scores 72, 2,000 km 26 and 5,000 km 4.
const DISTANCE_SCALE_KM = 1500;
/** At least this many points counts as a good guess. */
const GOOD_GUESS_POINTS = 50;

export const getLocationPoints = (distanceKm: number): number =>
  Math.round(POINTS_PER_ROUND * Math.exp(-distanceKm / DISTANCE_SCALE_KM));

export const isGoodLocationGuess = (points: number): boolean => points >= GOOD_GUESS_POINTS;
