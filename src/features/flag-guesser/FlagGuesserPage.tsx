import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { GamePage } from "../game/GamePage";
import { FlagRound } from "./FlagRound";

export const FlagGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <GamePage
      gameId="flag-guesser"
      title={messages.flagGuesser.title}
      intro={messages.flagGuesser.intro}
      countries={COUNTRIES}
      renderRound={(roundProps) => <FlagRound {...roundProps} />}
    />
  );
};
