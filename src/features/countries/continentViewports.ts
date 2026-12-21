import { flatMap, maxBy, minBy, range } from "lodash-es";
import type { ContinentFilter } from "../game/gameSettings";
import type { Continent, GeoPoint } from "./countries";
import type { MapViewport } from "./mapViewport";
import { FULL_VIEWPORT, getViewportAround } from "./mapViewport";
import type { MapPoint } from "./worldGeography";
import { projectPoint } from "./worldGeography";

type GeoBox = {
  west: number;
  south: number;
  east: number;
  north: number;
};

/**
 * Drawn by hand rather than from the countries' shapes, which reach far: Russia, in Europe, goes on to Alaska. Samoa
 * and Tonga, past the date line, are on the other side of the map from the rest of Oceania, so they're left out.
 */
const CONTINENT_BOXES: Record<Continent, GeoBox> = {
  africa: { west: -26, south: -36, east: 60, north: 38 },
  asia: { west: 25, south: -11, east: 150, north: 56 },
  europe: { west: -25, south: 34, east: 60, north: 71 },
  northAmerica: { west: -170, south: 6, east: -52, north: 72 },
  southAmerica: { west: -82, south: -56, east: -34, north: 13 },
  oceania: { west: 110, south: -48, east: 180, north: 12 },
};

/** Points along each edge, as the projection curves the box's sides. */
const EDGE_STEPS = 8;

const getBoxOutline = ({ west, south, east, north }: GeoBox): GeoPoint[] =>
  flatMap(range(EDGE_STEPS + 1), (step) => {
    const longitude = west + ((east - west) * step) / EDGE_STEPS;
    const latitude = south + ((north - south) * step) / EDGE_STEPS;
    return [
      { latitude: north, longitude },
      { latitude: south, longitude },
      { latitude, longitude: west },
      { latitude, longitude: east },
    ];
  });

export const isInContinentBox = (point: GeoPoint, continent: Continent): boolean => {
  const { west, south, east, north } = CONTINENT_BOXES[continent];
  return point.longitude >= west && point.longitude <= east && point.latitude >= south && point.latitude <= north;
};

/** The part of the map that shows the continent, or the whole map for the whole world. */
export const getContinentViewport = (continent: ContinentFilter): MapViewport => {
  if (continent === "all") {
    return FULL_VIEWPORT;
  }
  const points = getBoxOutline(CONTINENT_BOXES[continent])
    .map(projectPoint)
    .filter((point): point is MapPoint => point !== undefined);
  return getViewportAround(
    { x: minBy(points, "x")?.x ?? 0, y: minBy(points, "y")?.y ?? 0 },
    { x: maxBy(points, "x")?.x ?? 0, y: maxBy(points, "y")?.y ?? 0 },
  );
};
