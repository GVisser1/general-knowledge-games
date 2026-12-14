import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import type { Countries } from "world-countries";

const OUTPUT_PATH = new URL("../src/features/flag-quiz/worldMap.json", import.meta.url);
// The 50m map is 1 MB; tiny countries missing from this one get a circle at their location instead.
const RESOLUTION = "110m";
const MAP_WIDTH = 1000;
const ANTARCTICA_ID = "010";
// Countries smaller than this many square pixels get a circle around them, or nobody would spot them.
const SMALL_COUNTRY_AREA = 40;
const COORDINATE_DIGITS = 1;

const require = createRequire(import.meta.url);
const countries: Countries = require("world-countries");
const topology: Topology<{ countries: GeometryCollection }> = require(`world-atlas/countries-${RESOLUTION}.json`);

const shapes = feature(topology, topology.objects.countries) as FeatureCollection<Geometry>;
const shapesWithoutAntarctica: FeatureCollection<Geometry> = {
  type: "FeatureCollection",
  features: shapes.features.filter((shape) => shape.id !== ANTARCTICA_ID),
};

const projection = geoNaturalEarth1().fitWidth(MAP_WIDTH, shapesWithoutAntarctica);
const pathGenerator = geoPath(projection).digits(COORDINATE_DIGITS);
const mapHeight = Math.ceil(pathGenerator.bounds(shapesWithoutAntarctica)[1][1]);

const quizCountries = countries.filter((country) => country.unMember);
const quizCountryNumbers = new Set(quizCountries.map((country) => country.ccn3));

const findShape = (numericCode: string): Feature<Geometry> | undefined =>
  shapesWithoutAntarctica.features.find((shape) => shape.id === numericCode);

const toPoint = ([x, y]: [number, number]): { x: number; y: number } => ({ x: Math.round(x), y: Math.round(y) });

const mapCountries = Object.fromEntries(
  quizCountries.map((country) => {
    const shape = findShape(country.ccn3);
    const path = shape ? (pathGenerator(shape) ?? undefined) : undefined;
    const isSmall = !shape || pathGenerator.area(shape) < SMALL_COUNTRY_AREA;
    // world-countries' coordinates are [latitude, longitude]; the projection wants [longitude, latitude].
    const [latitude, longitude] = country.latlng;
    const projectedPoint = projection([longitude, latitude]);
    const marker = isSmall && projectedPoint ? toPoint(projectedPoint) : undefined;
    return [country.cca2.toLowerCase(), { path, marker }];
  }),
);

// Land that isn't a UN member state, like Greenland, Taiwan and Western Sahara, drawn as one shape for context.
const otherLand = pathGenerator({
  type: "FeatureCollection",
  features: shapesWithoutAntarctica.features.filter((shape) => !quizCountryNumbers.has(String(shape.id))),
});

writeFileSync(
  OUTPUT_PATH,
  `${JSON.stringify({ width: MAP_WIDTH, height: mapHeight, otherLand, countries: mapCountries })}\n`,
);

const countriesWithMarker = Object.entries(mapCountries).filter(([, mapCountry]) => mapCountry.marker);
console.log(`Wrote a ${MAP_WIDTH}×${mapHeight} map with ${countriesWithMarker.length} circled countries`);
console.log(
  `Without a shape: ${Object.keys(mapCountries)
    .filter((code) => !mapCountries[code].path)
    .join(", ")}`,
);
