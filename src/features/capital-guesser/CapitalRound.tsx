import { useMemo } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Heading } from "../../shared/Heading";
import { COUNTRIES } from "../countries/countries";
import { formatCapitals, getCapitalOptions, isCapitalOf } from "../countries/countryUtil";
import { CountryPictures } from "../game/CountryPictures";
import type { RoundProps } from "../game/GamePage";
import type { ContinentFilter } from "../game/gameSettings";
import { GuessPanel } from "../game/GuessPanel";
import { useGuesses } from "../game/useGuesses";
import { useRoundEnd } from "../game/useRoundEnd";
import { getRemainingPoints, WRONG_GUESS_COST } from "../game/utils/scoreUtil";

type CapitalRoundProps = RoundProps & {
  continent?: ContinentFilter;
};

export const CapitalRound = ({ country, onFinish, onNext, continent }: CapitalRoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const { solve, fail } = useRoundEnd({ onFinish, onNext });
  const texts = messages.capitalGuesser;
  const guesses = useGuesses((capitalId) => isCapitalOf(country, capitalId));
  const capitalOptions = useMemo(() => getCapitalOptions(COUNTRIES, language), [language]);
  const countryName = country.names[language];
  const points = getRemainingPoints(guesses.wrongGuesses.length * WRONG_GUESS_COST);

  const answer = formatCapitals(country.capitals, language);

  const handleGuess = (capitalId: string): void => {
    const outcome = guesses.guess(capitalId);
    if (outcome === "solved") {
      solve(messages.game.correct(answer), points);
    } else if (outcome === "outOfGuesses") {
      fail(messages.game.outOfGuesses(answer));
    }
  };

  return (
    <>
      <div className="flex flex-col gap-3">
        <Heading as="h2" className="text-title">
          {countryName}
        </Heading>
        <CountryPictures country={country} continent={continent} />
      </div>
      <GuessPanel
        label={texts.capitalLabel(countryName)}
        placeholder={texts.capitalPlaceholder}
        options={capitalOptions}
        wrongGuesses={guesses.wrongGuesses}
        guessesLeft={guesses.guessesLeft}
        points={points}
        onGuess={handleGuess}
        onSkip={() => fail(messages.game.skipped(answer))}
      />
    </>
  );
};
