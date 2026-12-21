import type { GeoPoint } from "./countries";

export type CompassDirection =
  | "north"
  | "northEast"
  | "east"
  | "southEast"
  | "south"
  | "southWest"
  | "west"
  | "northWest";

/** In the order of a compass, clockwise from north, each covering 45 degrees. */
const COMPASS_DIRECTIONS: CompassDirection[] = [
  "north",
  "northEast",
  "east",
  "southEast",
  "south",
  "southWest",
  "west",
  "northWest",
];
const EARTH_RADIUS_KM = 6371;
const FULL_CIRCLE_DEGREES = 360;
const DEGREES_PER_DIRECTION = FULL_CIRCLE_DEGREES / COMPASS_DIRECTIONS.length;

const toRadians = (degrees: number): number => (degrees * Math.PI) / 180;
const toDegrees = (radians: number): number => (radians * 180) / Math.PI;

/** The distance over the earth's surface. */
export const getDistanceKm = (from: GeoPoint, to: GeoPoint): number => {
  const latitudeDelta = toRadians(to.latitude - from.latitude);
  const longitudeDelta = toRadians(to.longitude - from.longitude);
  const halfChord =
    Math.sin(latitudeDelta / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) * Math.cos(toRadians(to.latitude)) * Math.sin(longitudeDelta / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(halfChord));
};

/** The difference in longitude the short way round, so from Alaska to Russia is a little west, not far east. */
const getLongitudeDelta = (from: GeoPoint, to: GeoPoint): number => {
  const delta = (to.longitude - from.longitude) % FULL_CIRCLE_DEGREES;
  const halfCircle = FULL_CIRCLE_DEGREES / 2;
  if (delta > halfCircle) {
    return delta - FULL_CIRCLE_DEGREES;
  }
  if (delta < -halfCircle) {
    return delta + FULL_CIRCLE_DEGREES;
  }
  return delta;
};

export const COMPASS_ARROWS: Record<CompassDirection, string> = {
  north: "↑",
  northEast: "↗",
  east: "→",
  southEast: "↘",
  south: "↓",
  southWest: "↙",
  west: "←",
  northWest: "↖",
};

/**
 * Which way one point lies from the other as it looks on a world map, so Tokyo is east of Amsterdam. The shortest
 * route there heads north-east over the pole, which would confuse anyone looking at the map.
 */
export const getCompassDirection = (from: GeoPoint, to: GeoPoint): CompassDirection => {
  const middleLatitude = toRadians((from.latitude + to.latitude) / 2);
  const eastward = getLongitudeDelta(from, to) * Math.cos(middleLatitude);
  const northward = to.latitude - from.latitude;
  const bearing = toDegrees(Math.atan2(eastward, northward));
  const index = Math.round((bearing + FULL_CIRCLE_DEGREES) / DEGREES_PER_DIRECTION) % COMPASS_DIRECTIONS.length;
  return COMPASS_DIRECTIONS[index];
};
