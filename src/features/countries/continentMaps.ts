import { flatMap, maxBy, minBy, range } from "lodash-es";
import type { ContinentFilter } from "../game/gameSettings";
import type { Continent, GeoPoint } from "./countries";
import type { MapViewport } from "./mapViewport";
import { FULL_VIEWPORT, getViewportAround } from "./mapViewport";
import type { MapPoint, MapProjection } from "./worldGeography";
import { PACIFIC_MAP, WORLD_MAP } from "./worldGeography";

type GeoBox = {
  west: number;
  south: number;
  east: number;
  north: number;
};

/**
 * Drawn by hand rather than from the countries' shapes, which reach far: Russia, in Europe, goes on to Alaska.
 * Oceania's goes past the date line, to Samoa and Tonga, so its east is beyond 180.
 */
const CONTINENT_BOXES: Record<Continent, GeoBox> = {
  africa: { west: -26, south: -36, east: 60, north: 38 },
  asia: { west: 25, south: -11, east: 150, north: 56 },
  europe: { west: -25, south: 34, east: 60, north: 71 },
  northAmerica: { west: -170, south: 6, east: -52, north: 72 },
  southAmerica: { west: -82, south: -56, east: -34, north: 13 },
  oceania: { west: 110, south: -48, east: 190, north: 12 },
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

const FULL_TURN = 360;

export const isInContinentBox = (point: GeoPoint, continent: Continent): boolean => {
  const { west, south, east, north } = CONTINENT_BOXES[continent];
  // West of the date line, a box that crosses it counts on from 180 rather than from -180.
  const longitude = east > FULL_TURN / 2 && point.longitude < 0 ? point.longitude + FULL_TURN : point.longitude;
  return longitude >= west && longitude <= east && point.latitude >= south && point.latitude <= north;
};

export type ContinentMap = {
  projection: MapProjection;
  /** Where the map starts, and where its reset button goes back to. */
  viewport: MapViewport;
};

/** The map that shows the continent best: Oceania's has the Pacific in the middle. The whole map for the whole world. */
export const getContinentMap = (continent: ContinentFilter): ContinentMap => {
  if (continent === "all") {
    return { projection: WORLD_MAP, viewport: FULL_VIEWPORT };
  }
  const projection = continent === "oceania" ? PACIFIC_MAP : WORLD_MAP;
  const points = getBoxOutline(CONTINENT_BOXES[continent])
    .map(projection.project)
    .filter((point): point is MapPoint => point !== undefined);
  return {
    projection,
    viewport: getViewportAround(
      { x: minBy(points, "x")?.x ?? 0, y: minBy(points, "y")?.y ?? 0 },
      { x: maxBy(points, "x")?.x ?? 0, y: maxBy(points, "y")?.y ?? 0 },
    ),
  };
};
