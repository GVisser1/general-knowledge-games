import { useSearch } from "@tanstack/react-router";
import { isEmpty } from "lodash-es";
import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { GamePage } from "../game/GamePage";
import { getContinentFilter } from "../game/gameSettings";
import { CapitalRound } from "./CapitalRound";

const COUNTRIES_WITH_CAPITAL = COUNTRIES.filter((country) => !isEmpty(country.capitals));

export const CapitalGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  const continent = getContinentFilter(useSearch({ strict: false }));

  return (
    <GamePage
      gameId="capital-guesser"
      title={messages.capitalGuesser.title}
      intro={messages.capitalGuesser.intro}
      countries={COUNTRIES_WITH_CAPITAL}
      renderRound={(roundProps) => <CapitalRound {...roundProps} continent={continent} />}
    />
  );
};
