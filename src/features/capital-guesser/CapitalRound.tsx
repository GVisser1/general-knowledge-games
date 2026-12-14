import { isNil } from "lodash-es";
import { useMemo } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Heading } from "../../shared/Heading";
import { COUNTRIES } from "../countries/countries";
import { formatCapitals, getCapitalOptions, isCapitalOf } from "../countries/countryUtil";
import { LazyWorldMap } from "../countries/LazyWorldMap";
import { Flag } from "../game/Flag";
import type { RoundProps } from "../game/GamePage";
import { GuessPanel } from "../game/GuessPanel";
import { RoundResult } from "../game/RoundResult";
import { useGuesses } from "../game/useGuesses";
import { getOutcomeMessage } from "../game/utils/outcomeUtil";
import { getRemainingPoints, WRONG_GUESS_COST } from "../game/utils/scoreUtil";

export const CapitalRound = ({ country, onFinish, onNext }: RoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.capitalGuesser;
  const guesses = useGuesses((capitalId) => isCapitalOf(country, capitalId));
  const capitalOptions = useMemo(() => getCapitalOptions(COUNTRIES, language), [language]);
  const countryName = country.names[language];
  const points = getRemainingPoints(guesses.wrongGuesses.length * WRONG_GUESS_COST);

  const handleGuess = (capitalId: string): void => {
    const outcome = guesses.guess(capitalId);
    if (outcome === "solved") {
      onFinish(points);
    } else if (outcome === "outOfGuesses") {
      onFinish(0);
    }
  };

  const handleSkip = (): void => {
    guesses.skip();
    onFinish(0);
  };

  return (
    <>
      <Heading as="h2" className="text-center text-title">
        {countryName}
      </Heading>
      <div className="grid items-center gap-4 sm:grid-cols-[2fr_3fr]">
        <Flag country={country} />
        <LazyWorldMap label={messages.game.mapLabel(countryName)} highlightedCountry={country} />
      </div>
      {isNil(guesses.outcome) ? (
        <GuessPanel
          label={texts.capitalLabel(countryName)}
          placeholder={texts.capitalPlaceholder}
          options={capitalOptions}
          wrongGuesses={guesses.wrongGuesses}
          guessesLeft={guesses.guessesLeft}
          points={points}
          onGuess={handleGuess}
          onSkip={handleSkip}
        />
      ) : (
        <RoundResult
          isSuccess={guesses.outcome === "solved"}
          message={getOutcomeMessage(messages, guesses.outcome, formatCapitals(country.capitals, language))}
          points={guesses.outcome === "solved" ? points : 0}
          onNext={onNext}
        />
      )}
    </>
  );
};
