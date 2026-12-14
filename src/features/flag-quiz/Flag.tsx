import { useLanguage } from "../../i18n/languageContext";
import type { Country } from "./countries";
import { getFlagUrl } from "./utils/quizUtil";

type FlagProps = {
  country: Country;
  /** Names the country in the alt text; leave it off while the player still has to guess. */
  isRevealed: boolean;
};

export const Flag = ({ country, isRevealed }: FlagProps): React.JSX.Element => {
  const { language, messages } = useLanguage();

  return (
    <img
      src={getFlagUrl(country)}
      alt={isRevealed ? messages.flagQuiz.flagOfAlt(country.names[language]) : messages.flagQuiz.flagToGuessAlt}
      className="aspect-4/3 w-full max-w-sm rounded-lg border object-cover shadow-md"
    />
  );
};
