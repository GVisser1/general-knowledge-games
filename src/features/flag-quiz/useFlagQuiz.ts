import { isEmpty, isNil, shuffle } from "lodash-es";
import { useState } from "react";
import type { Country } from "./countries";
import { useBestStreak } from "./useBestStreak";
import { isCapitalGuessCorrect, isCountryGuessCorrect } from "./utils/quizUtil";

export type QuizStep = "country" | "capital" | "done";

type RoundState = {
  deck: Country[];
  position: number;
  countryGuess: string | null;
  capitalGuess: string | null;
};

type FlagQuiz = {
  country: Country;
  step: QuizStep;
  countryGuess: string | null;
  capitalGuess: string | null;
  streak: number;
  bestStreak: number;
  guessCountry: (code: string) => void;
  guessCapital: (capitalId: string) => void;
  goToNextCountry: () => void;
};

const getStep = (country: Country, countryGuess: string | null, capitalGuess: string | null): QuizStep => {
  if (isNil(countryGuess)) {
    return "country";
  }
  if (!isEmpty(country.capitals) && isNil(capitalGuess)) {
    return "capital";
  }
  return "done";
};

/**
 * An endless quiz: every country comes up once in a shuffled order before the deck is reshuffled. Each correct answer,
 * country or capital, adds one to the streak and a wrong one resets it.
 */
export const useFlagQuiz = (countries: Country[]): FlagQuiz => {
  const [round, setRound] = useState<RoundState>(() => ({
    deck: shuffle(countries),
    position: 0,
    countryGuess: null,
    capitalGuess: null,
  }));
  const [streak, setStreak] = useState(0);
  const { bestStreak, recordStreak } = useBestStreak();

  const country = round.deck[round.position];

  const scoreAnswer = (isCorrect: boolean): void => {
    const nextStreak = isCorrect ? streak + 1 : 0;
    setStreak(nextStreak);
    recordStreak(nextStreak);
  };

  const guessCountry = (code: string): void => {
    setRound({ ...round, countryGuess: code });
    scoreAnswer(isCountryGuessCorrect(country, code));
  };

  const guessCapital = (capitalId: string): void => {
    setRound({ ...round, capitalGuess: capitalId });
    scoreAnswer(isCapitalGuessCorrect(country, capitalId));
  };

  const goToNextCountry = (): void => {
    const isDeckFinished = round.position + 1 >= round.deck.length;
    setRound({
      deck: isDeckFinished ? shuffle(countries) : round.deck,
      position: isDeckFinished ? 0 : round.position + 1,
      countryGuess: null,
      capitalGuess: null,
    });
  };

  return {
    country,
    step: getStep(country, round.countryGuess, round.capitalGuess),
    countryGuess: round.countryGuess,
    capitalGuess: round.capitalGuess,
    streak,
    bestStreak,
    guessCountry,
    guessCapital,
    goToNextCountry,
  };
};
