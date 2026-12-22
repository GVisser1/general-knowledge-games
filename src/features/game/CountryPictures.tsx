import { useLanguage } from "../../i18n/languageContext";
import type { Country } from "../countries/countries";
import { LazyWorldMap } from "../countries/LazyWorldMap";
import { Flag } from "./Flag";
import type { ContinentFilter } from "./gameSettings";

type CountryPicturesProps = {
  country: Country;
  /** The continent the map starts on. */
  continent?: ContinentFilter;
};

/** A country's flag next to a map of where it is, side by side from small screens up. */
export const CountryPictures = ({ country, continent }: CountryPicturesProps): React.JSX.Element => {
  const { language, messages } = useLanguage();

  return (
    // Columns in proportion to the flag's 4:3 and the map's 1000:436, so both are exactly as tall.
    <div className="grid gap-4 motion-safe:animate-appear sm:grid-cols-[1.333fr_2.294fr]">
      <Flag country={country} size="fill" />
      <LazyWorldMap
        label={messages.game.mapLabel(country.names[language])}
        highlightedCountry={country}
        continent={continent}
        isZoomable
      />
    </div>
  );
};
