import { isEmpty, isNil } from "lodash-es";
import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { formatCapitals, getCountryOptions } from "../countries/countryUtil";
import { CountryPictures } from "../game/CountryPictures";
import type { RoundProps } from "../game/GamePage";
import { GuessPanel } from "../game/GuessPanel";
import { RoundResult } from "../game/RoundResult";
import { useGuesses } from "../game/useGuesses";
import { getOutcomeMessage } from "../game/utils/outcomeUtil";
import { RevealableFlag } from "./RevealableFlag";
import type { FlagPoint } from "./utils/revealUtil";
import { getFlagRoundPoints, getNextRevealCost, isFlagFullyRevealed, MAX_REVEALS } from "./utils/revealUtil";

export const FlagRound = ({ country, onFinish, onNext }: RoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.flagGuesser;
  const [reveals, setReveals] = useState<FlagPoint[]>([]);
  const guesses = useGuesses((code) => code === country.code);
  const countryOptions = useMemo(() => getCountryOptions(COUNTRIES, language), [language]);
  const countryName = country.names[language];
  const points = getFlagRoundPoints(reveals.length, guesses.wrongGuesses.length);

  const handleReveal = (point: FlagPoint): void => {
    if (!isFlagFullyRevealed(reveals.length)) {
      setReveals([...reveals, point]);
    }
  };

  const handleGuess = (code: string): void => {
    const outcome = guesses.guess(code);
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

  const getRevealStatus = (): string => {
    if (reveals.length === 0) {
      return texts.revealHint;
    }
    if (isFlagFullyRevealed(reveals.length)) {
      return texts.fullyRevealed;
    }
    return texts.nextRevealCost(getNextRevealCost(reveals.length), MAX_REVEALS - reveals.length);
  };

  return (
    <>
      {isNil(guesses.outcome) ? (
        <div className="flex flex-col items-center gap-2">
          <RevealableFlag country={country} reveals={reveals} onReveal={handleReveal} />
          {/* Kept the same height whatever it says, so the page below doesn't move while uncovering. */}
          <p className="min-h-10 text-center text-small text-muted sm:min-h-5">{getRevealStatus()}</p>
        </div>
      ) : (
        <CountryPictures country={country} />
      )}
      {isNil(guesses.outcome) ? (
        <GuessPanel
          label={texts.countryLabel}
          placeholder={texts.countryPlaceholder}
          options={countryOptions}
          wrongGuesses={guesses.wrongGuesses}
          guessesLeft={guesses.guessesLeft}
          points={points}
          onGuess={handleGuess}
          onSkip={handleSkip}
        />
      ) : (
        <RoundResult
          isSuccess={guesses.outcome === "solved"}
          message={getOutcomeMessage(messages, guesses.outcome, countryName)}
          points={guesses.outcome === "solved" ? points : 0}
          onNext={onNext}
          details={
            !isEmpty(country.capitals) && (
              <p className="text-small">
                {messages.game.capitalLabel(country.capitals.length)}: {formatCapitals(country.capitals, language)}
              </p>
            )
          }
        />
      )}
    </>
  );
};
