import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import type { Countries } from "world-countries";
import { DUTCH_CAPITAL_NAMES } from "./dutchNames.ts";

const OUTPUT_PATH = new URL("../src/features/countries/countries.json", import.meta.url);

// The package is CommonJS, which Node only hands a default export through `require`.
const countries: Countries = createRequire(import.meta.url)("world-countries");

// world-countries is 1.4 MB with currencies, borders and 20+ languages; the games only need these fields.
const quizCountries = countries
  .filter((country) => country.unMember)
  .map((country) => {
    const code = country.cca2.toLowerCase();
    // world-countries' coordinates are [latitude, longitude].
    const [latitude, longitude] = country.latlng;
    return {
      code,
      // ISO 3166-1 numeric code, which world-atlas uses to identify a country's shape.
      numericCode: country.ccn3,
      location: { latitude, longitude },
      names: {
        en: country.name.common,
        nl: country.translations.nld?.common ?? country.name.common,
      },
      capitals: country.capital.map((capital) => ({ en: capital, nl: DUTCH_CAPITAL_NAMES[capital] ?? capital })),
    };
  })
  .sort((first, second) => first.names.en.localeCompare(second.names.en));

writeFileSync(OUTPUT_PATH, `${JSON.stringify(quizCountries, null, 2)}\n`);
console.log(`Wrote ${quizCountries.length} countries`);
