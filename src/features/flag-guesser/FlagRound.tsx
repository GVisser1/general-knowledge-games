import { isEmpty } from "lodash-es";
import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { formatCapitals, getCountryOptions } from "../countries/countryUtil";
import type { RoundProps } from "../game/GamePage";
import { GuessPanel } from "../game/GuessPanel";
import { useGuesses } from "../game/useGuesses";
import { useRoundEnd } from "../game/useRoundEnd";
import { HintPanel } from "./HintPanel";
import { RevealableFlag } from "./RevealableFlag";
import type { FlagRules } from "./utils/flagRules";
import type { FlagHint } from "./utils/hintUtil";
import type { FlagPoint } from "./utils/revealUtil";
import { canRevealMore, getFlagRoundPoints, getNextRevealCost, isFlagFullyRevealed } from "./utils/revealUtil";
import { WrongGuessDirection } from "./WrongGuessDirection";

type FlagRoundProps = RoundProps & {
  rules: FlagRules;
  /** The hints on offer, which depend on the settings. */
  hints: FlagHint[];
};

export const FlagRound = ({ country, onFinish, onNext, rules, hints }: FlagRoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const { solve, fail } = useRoundEnd({ onFinish, onNext });
  const texts = messages.flagGuesser;
  const [reveals, setReveals] = useState<FlagPoint[]>([]);
  const [boughtHints, setBoughtHints] = useState<FlagHint[]>([]);
  const guesses = useGuesses((code) => code === country.code);
  const countryOptions = useMemo(() => getCountryOptions(COUNTRIES, language), [language]);
  const countryName = country.names[language];
  const points = getFlagRoundPoints(rules, reveals.length, guesses.wrongGuesses.length, boughtHints);

  const handleReveal = (point: FlagPoint): void => {
    if (canRevealMore(reveals.length, rules)) {
      setReveals([...reveals, point]);
    }
  };

  const handleBuyHint = (hint: FlagHint): void => {
    if (!boughtHints.includes(hint)) {
      setBoughtHints([...boughtHints, hint]);
    }
  };

  const describeWrongGuess = (code: string): ReactNode => {
    const guessedCountry = COUNTRIES.find((candidate) => candidate.code === code);
    return guessedCountry && <WrongGuessDirection guess={guessedCountry} answer={country} />;
  };

  const withCapital = (message: string): ReactNode => (
    <>
      {message}
      {!isEmpty(country.capitals) && (
        <span className="block text-small">
          {messages.game.capitalLabel(country.capitals.length)}: {formatCapitals(country.capitals, language)}
        </span>
      )}
    </>
  );

  const handleGuess = (code: string): void => {
    const outcome = guesses.guess(code);
    if (outcome === "solved") {
      solve(withCapital(messages.game.correct(countryName)), points);
    } else if (outcome === "outOfGuesses") {
      fail(withCapital(messages.game.outOfGuesses(countryName)));
    }
  };

  const getRevealStatus = (): string => {
    if (reveals.length === 0) {
      return texts.revealHint;
    }
    if (isFlagFullyRevealed(reveals.length)) {
      return texts.fullyRevealed;
    }
    if (!canRevealMore(reveals.length, rules)) {
      return texts.noRevealsLeft;
    }
    return texts.nextRevealCost(getNextRevealCost(reveals.length, rules), rules.maxReveals - reveals.length);
  };

  return (
    <>
      <div className="flex flex-col items-center gap-2">
        <RevealableFlag country={country} rules={rules} reveals={reveals} onReveal={handleReveal} />
        {/* Kept the same height whatever it says, so the page below doesn't move while uncovering. */}
        <p className="min-h-10 text-center text-small text-muted sm:min-h-5">{getRevealStatus()}</p>
      </div>
      <div className="flex flex-col gap-4">
        <HintPanel
          country={country}
          hints={hints}
          costs={rules.hintCosts}
          boughtHints={boughtHints}
          onBuy={handleBuyHint}
        />
        <GuessPanel
          label={texts.countryLabel}
          placeholder={texts.countryPlaceholder}
          options={countryOptions}
          wrongGuesses={guesses.wrongGuesses}
          guessesLeft={guesses.guessesLeft}
          points={points}
          onGuess={handleGuess}
          onSkip={() => fail(withCapital(messages.game.skipped(countryName)))}
          describeWrongGuess={describeWrongGuess}
        />
      </div>
    </>
  );
};
