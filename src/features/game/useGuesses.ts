import { useState } from "react";

export const MAX_GUESSES = 5;

type RoundOutcome = "solved" | "outOfGuesses";

type Guesses = {
  wrongGuesses: string[];
  guessesLeft: number;
  /** Returns how the round ended, or null when there are guesses left. */
  guess: (answer: string) => RoundOutcome | null;
};

export const useGuesses = (isCorrect: (answer: string) => boolean): Guesses => {
  const [wrongGuesses, setWrongGuesses] = useState<string[]>([]);

  const guess = (answer: string): RoundOutcome | null => {
    if (isCorrect(answer)) {
      return "solved";
    }
    const nextWrongGuesses = [...wrongGuesses, answer];
    setWrongGuesses(nextWrongGuesses);
    return nextWrongGuesses.length >= MAX_GUESSES ? "outOfGuesses" : null;
  };

  return { wrongGuesses, guessesLeft: MAX_GUESSES - wrongGuesses.length, guess };
};
