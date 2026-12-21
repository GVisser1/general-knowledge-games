import { geoCentroid, geoContains, geoDistance, geoNaturalEarth1, geoPath } from "d3-geo";
import type { FeatureCollection, Geometry, Position } from "geojson";
import { isNil, partition } from "lodash-es";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import topologyData from "world-atlas/countries-110m.json";
import type { Country, GeoPoint } from "./countries";
import { COUNTRIES } from "./countries";

export type MapPoint = {
  x: number;
  y: number;
};

export type MapShape = {
  /** The ISO 3166-1 numeric code of the country, or territory, the shape belongs to. */
  id: string | undefined;
  /** Unique, unlike `id`: places without a code of their own, like Kosovo and Northern Cyprus, have none. */
  key: string;
  path: string;
};

export const MAP_WIDTH = 1000;

const ANTARCTICA_ID = "010";
const EARTH_RADIUS_KM = 6371;
// Countries smaller than this many square pixels get a circle around them, or nobody would spot them.
const SMALL_COUNTRY_AREA = 40;
const COORDINATE_DIGITS = 1;
/** France, whose shape includes French Guiana. */
const OVERSEAS_REGION_COUNTRY_IDS = new Set(["250"]);
const OVERSEAS_DISTANCE_KM = 3000;
const RUSSIA_ID = "643";
const UKRAINE_ID = "804";
const SIMFEROPOL: [number, number] = [34.1, 44.95];

// The 110m map is 108 KB; the 50m one is 750 KB. Tiny countries missing from it are shown as a circle instead.
const topology = topologyData as unknown as Topology<{ countries: GeometryCollection }>;
const allShapes = feature(topology, topology.objects.countries) as FeatureCollection<Geometry>;
const toPosition = (point: GeoPoint): [number, number] => [point.longitude, point.latitude];

type ShapeFeature = FeatureCollection<Geometry>["features"][number];

/**
 * Splits off a country's parts far from home that aren't the country to players, so they're drawn as land of their
 * own: they don't light up with it or count as it. The map has French Guiana in France's shape, which would point to
 * South America for France. Other far parts, like Alaska and Hawaii, are the country's own and stay.
 */
const splitOverseasRegions = (shape: ShapeFeature): ShapeFeature[] => {
  const country = COUNTRIES.find((candidate) => candidate.numericCode === shape.id);
  if (!OVERSEAS_REGION_COUNTRY_IDS.has(String(shape.id)) || !country || shape.geometry.type !== "MultiPolygon") {
    return [shape];
  }
  const home = toPosition(country.location);
  const [mainParts, overseasParts] = partition(
    shape.geometry.coordinates,
    (polygon) =>
      geoDistance(geoCentroid({ type: "Polygon", coordinates: polygon }), home) * EARTH_RADIUS_KM <
      OVERSEAS_DISTANCE_KM,
  );
  return [
    { ...shape, geometry: { type: "MultiPolygon", coordinates: mainParts } },
    ...overseasParts.map((polygon): ShapeFeature => ({
      type: "Feature",
      properties: {},
      geometry: { type: "Polygon", coordinates: polygon },
    })),
  ];
};

const toPolygons = (geometry: Geometry): Position[][][] => {
  switch (geometry.type) {
    case "Polygon":
      return [geometry.coordinates];
    case "MultiPolygon":
      return geometry.coordinates;
    default:
      return [];
  }
};

/**
 * The map draws borders as they are held on the ground, so it has Crimea in Russia's shape. It's drawn as part of
 * Ukraine instead, as the UN and most countries recognise it.
 */
const moveCrimeaToUkraine = (features: ShapeFeature[]): ShapeFeature[] => {
  const russia = features.find((shape) => shape.id === RUSSIA_ID);
  if (!russia) {
    return features;
  }
  const [crimea, russianParts] = partition(toPolygons(russia.geometry), (polygon) =>
    geoContains({ type: "Polygon", coordinates: polygon }, SIMFEROPOL),
  );
  return features.map((shape) => {
    if (shape.id === RUSSIA_ID) {
      return { ...shape, geometry: { type: "MultiPolygon", coordinates: russianParts } };
    }
    if (shape.id === UKRAINE_ID) {
      return { ...shape, geometry: { type: "MultiPolygon", coordinates: [...toPolygons(shape.geometry), ...crimea] } };
    }
    return shape;
  });
};

const shapes: FeatureCollection<Geometry> = {
  type: "FeatureCollection",
  features: moveCrimeaToUkraine(
    allShapes.features.filter((shape) => shape.id !== ANTARCTICA_ID).flatMap(splitOverseasRegions),
  ),
};

const baseProjection = geoNaturalEarth1().fitWidth(MAP_WIDTH, shapes);
const basePathGenerator = geoPath(baseProjection).digits(COORDINATE_DIGITS);

export const MAP_HEIGHT = Math.ceil(basePathGenerator.bounds(shapes)[1][1]);

const toGeoPoint = ([longitude, latitude]: Position): GeoPoint => ({ latitude, longitude });

/** The world drawn with one longitude in the middle, and the way between places on the globe and on that map. */
export type MapProjection = {
  shapes: MapShape[];
  project: (point: GeoPoint) => MapPoint | undefined;
  unproject: (point: MapPoint) => GeoPoint | undefined;
  /** The shortest route between two points over the globe, which looks curved on the map. */
  getRoutePath: (from: GeoPoint, to: GeoPoint) => string;
};

/** Turning the globe only moves land sideways, so every centre fits the same map size as the usual one. */
const createMapProjection = (centreLongitude: number): MapProjection => {
  const projection = geoNaturalEarth1()
    .scale(baseProjection.scale())
    .translate(baseProjection.translate())
    .rotate([-centreLongitude, 0]);
  const pathGenerator = geoPath(projection).digits(COORDINATE_DIGITS);
  return {
    shapes: shapes.features.map((shape, index) => ({
      id: isNil(shape.id) ? undefined : String(shape.id),
      key: `${shape.id ?? "no-code"}-${index}`,
      path: pathGenerator(shape) ?? "",
    })),
    project: (point: GeoPoint): MapPoint | undefined => {
      const projected = projection(toPosition(point));
      return projected ? { x: projected[0], y: projected[1] } : undefined;
    },
    unproject: (point: MapPoint): GeoPoint | undefined => {
      const position = projection.invert?.([point.x, point.y]);
      return position ? toGeoPoint(position) : undefined;
    },
    getRoutePath: (from: GeoPoint, to: GeoPoint): string =>
      pathGenerator({ type: "LineString", coordinates: [toPosition(from), toPosition(to)] }) ?? "",
  };
};

/**
 * With the Pacific in the middle, Oceania's islands on both sides of the date line sit together. The edge falls in
 * the Atlantic, west of Iceland.
 */
const PACIFIC_CENTRE_LONGITUDE = 150;

export const WORLD_MAP = createMapProjection(0);
export const PACIFIC_MAP = createMapProjection(PACIFIC_CENTRE_LONGITUDE);

const findShape = (country: Country): FeatureCollection<Geometry>["features"][number] | undefined =>
  shapes.features.find((shape) => shape.id === country.numericCode);

/** True for countries too small to see on the map, or missing from it, which get a circle around them instead. */
export const isSmallCountry = (country: Country): boolean => {
  const shape = findShape(country);
  return !shape || basePathGenerator.area(shape) < SMALL_COUNTRY_AREA;
};

const getOutlinePositions = (geometry: Geometry): Position[] => toPolygons(geometry).flat(2);

export type DistanceToCountry = {
  distanceKm: number;
  /** The point of the country closest to the given point: the point itself when it's inside the country. */
  nearestPoint: GeoPoint;
};

export const getDistanceToCountry = (point: GeoPoint, country: Country): DistanceToCountry => {
  const shape = findShape(country);
  if (!shape) {
    return {
      distanceKm: geoDistance(toPosition(point), toPosition(country.location)) * EARTH_RADIUS_KM,
      nearestPoint: country.location,
    };
  }
  if (geoContains(shape, toPosition(point))) {
    return { distanceKm: 0, nearestPoint: point };
  }
  // The outline's corners, rather than every point along its edges, are close enough at this map's level of detail.
  const nearest = getOutlinePositions(shape.geometry).reduce(
    (closest, position) => {
      const distance = geoDistance(toPosition(point), [position[0], position[1]]);
      return distance < closest.distance ? { position, distance } : closest;
    },
    { position: toPosition(country.location) as Position, distance: Number.POSITIVE_INFINITY },
  );
  return { distanceKm: nearest.distance * EARTH_RADIUS_KM, nearestPoint: toGeoPoint(nearest.position) };
};
