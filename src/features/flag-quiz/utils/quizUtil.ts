import { flatMap, uniqBy } from "lodash-es";
import type { Language, Translated } from "../../../i18n/language";
import type { SearchSelectOption } from "../../../shared/SearchSelect";
import type { Country } from "../countries";

const FLAG_DIRECTORY = "/node_modules/flag-icons/flags/4x3";

const FLAG_URLS = import.meta.glob<string>("/node_modules/flag-icons/flags/4x3/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getFlagUrl = (country: Country): string | undefined => FLAG_URLS[`${FLAG_DIRECTORY}/${country.code}.svg`];

const sortByLabel = (options: SearchSelectOption[], language: Language): SearchSelectOption[] => {
  const collator = new Intl.Collator(language);
  return options.toSorted((first, second) => collator.compare(first.label, second.label));
};

/** The countries to pick from, by code, so a guess stays the same answer when the language changes. */
export const getCountryOptions = (countries: Country[], language: Language): SearchSelectOption[] =>
  sortByLabel(
    countries.map((country) => ({ value: country.code, label: country.names[language] })),
    language,
  );

/** Every capital once, by its English name, which identifies it in every language. */
export const getCapitalOptions = (countries: Country[], language: Language): SearchSelectOption[] =>
  sortByLabel(
    uniqBy(
      flatMap(countries, (country) => country.capitals),
      (capital) => capital.en,
    ).map((capital) => ({ value: capital.en, label: capital[language] })),
    language,
  );

export const findCountryName = (countries: Country[], code: string, language: Language): string =>
  countries.find((country) => country.code === code)?.names[language] ?? code;

export const findCapitalName = (countries: Country[], capitalId: string, language: Language): string => {
  const capital = flatMap(countries, (country) => country.capitals).find((candidate) => candidate.en === capitalId);
  return capital?.[language] ?? capitalId;
};

export const isCountryGuessCorrect = (country: Country, code: string): boolean => country.code === code;

export const isCapitalGuessCorrect = (country: Country, capitalId: string): boolean =>
  country.capitals.some((capital) => capital.en === capitalId);

export const formatCapitals = (capitals: Translated[], language: Language): string =>
  new Intl.ListFormat(language, { type: "disjunction" }).format(capitals.map((capital) => capital[language]));
