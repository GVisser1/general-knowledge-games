import { POINTS_PER_ROUND } from "../../game/utils/scoreUtil";

// Points halve about every 1,000 km: 500 km away still scores 72, 2,000 km 26 and 5,000 km 4.
const DISTANCE_SCALE_KM = 1500;
/** At least this many points counts as a good guess. */
const GOOD_GUESS_POINTS = 50;
/**
 * How far off a click may be and still count as on the country. The map's coastlines are rough at this level of detail,
 * and countries too small to draw are a single point, inside the circle the map puts around them.
 */
const HIT_DISTANCE_KM = 10;
const SMALL_COUNTRY_HIT_DISTANCE_KM = 100;

export const getLocationPoints = (distanceKm: number): number =>
  Math.round(POINTS_PER_ROUND * Math.exp(-distanceKm / DISTANCE_SCALE_KM));

export const isLocationHit = (distanceKm: number, isSmallCountry: boolean): boolean =>
  distanceKm <= (isSmallCountry ? SMALL_COUNTRY_HIT_DISTANCE_KM : HIT_DISTANCE_KM);

export const isGoodLocationGuess = (points: number): boolean => points >= GOOD_GUESS_POINTS;
