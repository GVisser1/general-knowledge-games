import { isEmpty } from "lodash-es";
import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { GamePage } from "../game/GamePage";
import { CapitalRound } from "./CapitalRound";

const COUNTRIES_WITH_CAPITAL = COUNTRIES.filter((country) => !isEmpty(country.capitals));

export const CapitalGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <GamePage
      gameId="capital-guesser"
      title={messages.capitalGuesser.title}
      intro={messages.capitalGuesser.intro}
      countries={COUNTRIES_WITH_CAPITAL}
      renderRound={(roundProps) => <CapitalRound {...roundProps} />}
    />
  );
};
