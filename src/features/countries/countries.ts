import type { Translated } from "../../i18n/language";
import countryData from "./countries.json";

export type GeoPoint = {
  latitude: number;
  longitude: number;
};

export type Continent = "africa" | "asia" | "europe" | "northAmerica" | "southAmerica" | "oceania";

export type Country = {
  /** ISO 3166-1 alpha-2 code in lower case, which is also the flag's file name. */
  code: string;
  /** ISO 3166-1 numeric code, which identifies the country's shape on the world map. */
  numericCode: string;
  names: Translated;
  /** Usually one; empty for a country without a capital, several for one with more than one (South Africa). */
  capitals: Translated[];
  /** A point roughly in the middle of the country. */
  location: GeoPoint;
  continent: Continent;
  /** Codes of the countries it shares a land border with; empty for islands. */
  neighbours: string[];
};

/** The UN member states. Regenerate with `pnpm generate:countries`. */
// JSON imports type the continent as any string; the script only writes the ones in `Continent`.
export const COUNTRIES = countryData as Country[];
