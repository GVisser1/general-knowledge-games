import type { Translated } from "../../i18n/language";
import countryData from "./countries.json";

export type Country = {
  /** ISO 3166-1 alpha-2 code in lower case, which is also the flag's file name. */
  code: string;
  names: Translated;
  /** Usually one; empty for a country without a capital, several for one with more than one (South Africa). */
  capitals: Translated[];
};

/** The UN member states. Regenerate with `pnpm generate:countries`. */
export const COUNTRIES: Country[] = countryData;
