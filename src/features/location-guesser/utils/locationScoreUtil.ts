/**
 * How far off a click may be and still count as on the country. The map's coastlines are rough at this level of detail,
 * and countries too small to draw are a single point, inside the circle the map puts around them.
 */
const HIT_DISTANCE_KM = 10;
const SMALL_COUNTRY_HIT_DISTANCE_KM = 100;

export const isLocationHit = (distanceKm: number, isSmallCountry: boolean): boolean =>
  distanceKm <= (isSmallCountry ? SMALL_COUNTRY_HIT_DISTANCE_KM : HIT_DISTANCE_KM);
