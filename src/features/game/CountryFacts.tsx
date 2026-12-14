import { isEmpty } from "lodash-es";
import { useLanguage } from "../../i18n/languageContext";
import type { Country } from "../countries/countries";
import { formatCapitals } from "../countries/countryUtil";
import { LazyWorldMap } from "../countries/LazyWorldMap";

type CountryFactsProps = {
  country: Country;
};

/** What's worth knowing about a country once it's been revealed. */
export const CountryFacts = ({ country }: CountryFactsProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const countryName = country.names[language];

  return (
    <div className="flex flex-col gap-3">
      {!isEmpty(country.capitals) && (
        <dl className="flex gap-2">
          <dt className="text-muted">{messages.game.capitalLabel(country.capitals.length)}:</dt>
          <dd className="font-medium">{formatCapitals(country.capitals, language)}</dd>
        </dl>
      )}
      <LazyWorldMap label={messages.game.mapLabel(countryName)} highlightedCountry={country} />
    </div>
  );
};
