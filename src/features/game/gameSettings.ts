import { compact } from "lodash-es";
import type { Continent, Country } from "../countries/countries";

export type ContinentFilter = Continent | "all";

/** As it appears in the address bar, where it's left out at its default. */
export type GameSearch = {
  continent?: ContinentFilter;
};

export const CONTINENT_FILTERS: ContinentFilter[] = [
  "all",
  "africa",
  "asia",
  "europe",
  "northAmerica",
  "southAmerica",
  "oceania",
];
const DEFAULT_CONTINENT: ContinentFilter = "all";

export const isOneOf = <T extends string>(options: T[], value: unknown): value is T =>
  options.some((option) => option === value);

/** Keeps only valid settings from the address bar, so a mistyped link falls back to the defaults. */
export const validateGameSearch = (search: Record<string, unknown>): GameSearch => ({
  continent: isOneOf(CONTINENT_FILTERS, search.continent) ? search.continent : undefined,
});

export const getContinentFilter = (search: GameSearch): ContinentFilter => search.continent ?? DEFAULT_CONTINENT;

export const toContinentSearch = (continent: ContinentFilter): GameSearch => ({
  continent: continent === DEFAULT_CONTINENT ? undefined : continent,
});

export const filterCountries = (countries: Country[], continent: ContinentFilter): Country[] =>
  continent === "all" ? countries : countries.filter((country) => country.continent === continent);

/**
 * Where a game's best score is kept for these settings; `variant` is a game's own setting, like the flag guesser's
 * difficulty, left out at its default. The defaults keep the key from before settings existed, so nobody loses the
 * record they already had.
 */
export const getBestScoreKey = (gameId: string, continent: ContinentFilter, variant?: string): string =>
  ["best-score", gameId, ...compact([variant, continent === DEFAULT_CONTINENT ? undefined : continent])].join(":");
