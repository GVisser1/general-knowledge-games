import { useState } from "react";

export const MAX_GUESSES = 5;

export type RoundOutcome = "solved" | "skipped" | "outOfGuesses";

type Guesses = {
  wrongGuesses: string[];
  guessesLeft: number;
  /** Set once the round is over. */
  outcome: RoundOutcome | null;
  /** Returns the outcome the guess led to, so the caller can score the round straight away. */
  guess: (answer: string) => RoundOutcome | null;
  skip: () => void;
};

export const useGuesses = (isCorrect: (answer: string) => boolean): Guesses => {
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);
  const [outcome, setOutcome] = useState<RoundOutcome | null>(null);

  const guess = (answer: string): RoundOutcome | null => {
    if (isCorrect(answer)) {
      setOutcome("solved");
      return "solved";
    }
    const nextWrongGuesses = [...wrongGuesses, answer];
    const nextOutcome = nextWrongGuesses.length >= MAX_GUESSES ? "outOfGuesses" : null;
    setWrongGuesses(nextWrongGuesses);
    setOutcome(nextOutcome);
    return nextOutcome;
  };

  const skip = (): void => setOutcome("skipped");

  return { wrongGuesses, guessesLeft: MAX_GUESSES - wrongGuesses.length, outcome, guess, skip };
};
