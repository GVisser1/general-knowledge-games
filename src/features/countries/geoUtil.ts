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

/** The same longitude, or difference between two, as a number from -180 to 180. */
const wrapLongitude = (longitude: number): number => {
  const halfCircle = FULL_CIRCLE_DEGREES / 2;
  const wrapped = longitude % FULL_CIRCLE_DEGREES;
  if (wrapped > halfCircle) {
    return wrapped - FULL_CIRCLE_DEGREES;
  }
  if (wrapped < -halfCircle) {
    return wrapped + FULL_CIRCLE_DEGREES;
  }
  return wrapped;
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

const toCompassDirection = (from: GeoPoint, to: GeoPoint, longitudeDelta: number): CompassDirection => {
  const middleLatitude = toRadians((from.latitude + to.latitude) / 2);
  const eastward = longitudeDelta * Math.cos(middleLatitude);
  const northward = to.latitude - from.latitude;
  const bearing = toDegrees(Math.atan2(eastward, northward));
  const index = Math.round((bearing + FULL_CIRCLE_DEGREES) / DEGREES_PER_DIRECTION) % COMPASS_DIRECTIONS.length;
  return COMPASS_DIRECTIONS[index];
};

/**
 * Which way one point lies from the other, so Tokyo is east of Amsterdam. The shortest route there heads north-east
 * over the pole, which would confuse anyone picturing a map. It does go the short way round, so from Alaska to Russia
 * is a little west, not far east.
 */
export const getCompassDirection = (from: GeoPoint, to: GeoPoint): CompassDirection =>
  toCompassDirection(from, to, wrapLongitude(to.longitude - from.longitude));

type MapDirection = {
  direction: CompassDirection;
  /** True when the short way round leaves the map on one side and comes back on the other. */
  isOverEdge: boolean;
};

/** Which way to look on a map with the given longitude in the middle, which never points past the map's edge. */
export const getMapDirection = (from: GeoPoint, to: GeoPoint, centreLongitude: number): MapDirection => {
  const longitudeDelta =
    wrapLongitude(to.longitude - centreLongitude) - wrapLongitude(from.longitude - centreLongitude);
  return {
    direction: toCompassDirection(from, to, longitudeDelta),
    isOverEdge: Math.abs(longitudeDelta) > FULL_CIRCLE_DEGREES / 2,
  };
};
