import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Countries } from "world-countries";
import { DUTCH_CAPITAL_NAMES, DUTCH_COUNTRY_NAMES } from "./dutchNames.ts";

const OUTPUT_PATH = new URL("../src/features/flag-quiz/countries.json", import.meta.url);

// The package is CommonJS, which Node only hands a default export through `require`.
const countries: Countries = createRequire(import.meta.url)("world-countries");

// world-countries is 1.4 MB with currencies, borders and 20+ languages; the game only needs these fields.
const quizCountries = countries
  .filter((country) => country.unMember)
  .map((country) => {
    const code = country.cca2.toLowerCase();
    return {
      code,
      names: {
        en: country.name.common,
        nl: DUTCH_COUNTRY_NAMES[code] ?? country.translations.nld?.common ?? country.name.common,
      },
      capitals: country.capital.map((capital) => ({ en: capital, nl: DUTCH_CAPITAL_NAMES[capital] ?? capital })),
    };
  })
  .sort((first, second) => first.names.en.localeCompare(second.names.en));

writeFileSync(OUTPUT_PATH, `${JSON.stringify(quizCountries, null, 2)}\n`);
console.log(`Wrote ${quizCountries.length} countries`);
