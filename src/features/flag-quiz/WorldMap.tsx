import clsx from "clsx";
import { isNil } from "lodash-es";
import worldMapData from "./worldMap.json";

type MapCountry = {
  /** Missing for tiny island states the map is too coarse to draw. */
  path?: string;
  /** Where to draw a circle, for countries too small to spot on their own. */
  marker?: { x: number; y: number };
};

type WorldMapData = {
  width: number;
  height: number;
  /** Land that isn't one of the quiz's countries, like Greenland and Taiwan. */
  otherLand: string;
  countries: Record<string, MapCountry>;
};

/** Regenerate with `pnpm generate:map`. */
const WORLD_MAP: WorldMapData = worldMapData;
const MAP_COUNTRIES = Object.entries(WORLD_MAP.countries);
const MARKER_RADIUS = 14;
const MARKER_DOT_RADIUS = 3;

type WorldMapProps = {
  /** The highlighted country's code. */
  countryCode: string;
  label: string;
};

export const WorldMap = ({ countryCode, label }: WorldMapProps): React.JSX.Element => {
  const marker = WORLD_MAP.countries[countryCode]?.marker;

  return (
    <svg
      viewBox={`0 0 ${WORLD_MAP.width} ${WORLD_MAP.height}`}
      role="img"
      aria-label={label}
      className="w-full rounded-lg border bg-map-water"
    >
      <g className="fill-map-land stroke-map-water stroke-[0.5]">
        <path d={WORLD_MAP.otherLand} />
        {MAP_COUNTRIES.map(([code, mapCountry]) =>
          isNil(mapCountry.path) ? null : (
            <path key={code} d={mapCountry.path} className={clsx(code === countryCode && "fill-map-highlight")} />
          ),
        )}
      </g>
      {!isNil(marker) && (
        <g className="fill-map-highlight stroke-map-highlight">
          <circle cx={marker.x} cy={marker.y} r={MARKER_RADIUS} className="fill-none stroke-3" />
          <circle cx={marker.x} cy={marker.y} r={MARKER_DOT_RADIUS} />
        </g>
      )}
    </svg>
  );
};
