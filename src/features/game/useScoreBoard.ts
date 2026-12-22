import { useState } from "react";

const readBestScore = (storageKey: string): number => {
  const storedValue = Number(localStorage.getItem(storageKey));
  return Number.isInteger(storedValue) && storedValue > 0 ? storedValue : 0;
};

export type ScoreBoard = {
  score: number;
  roundCount: number;
  bestScore: number;
  /** True once this game's score beats the best from before it. */
  isNewBest: boolean;
  addRoundPoints: (points: number) => void;
  startOver: () => void;
};

/** A game's running total. The best total is kept on this device under `storageKey`. */
export const useScoreBoard = (storageKey: string): ScoreBoard => {
  const [score, setScore] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [bestScore, setBestScore] = useState(() => readBestScore(storageKey));
  const [currentStorageKey, setCurrentStorageKey] = useState(storageKey);
  const [bestBeforeGame, setBestBeforeGame] = useState(bestScore);

  // Another key means other settings, so another game: start over, with that game's best score.
  if (storageKey !== currentStorageKey) {
    setCurrentStorageKey(storageKey);
    setScore(0);
    setRoundCount(0);
    const storedBest = readBestScore(storageKey);
    setBestScore(storedBest);
    setBestBeforeGame(storedBest);
  }

  const addRoundPoints = (points: number): void => {
    const nextScore = score + points;
    setScore(nextScore);
    setRoundCount(roundCount + 1);
    if (nextScore > bestScore) {
      setBestScore(nextScore);
      localStorage.setItem(storageKey, String(nextScore));
    }
  };

  const startOver = (): void => {
    setScore(0);
    setRoundCount(0);
    setBestBeforeGame(bestScore);
  };

  return { score, roundCount, bestScore, isNewBest: score > bestBeforeGame, addRoundPoints, startOver };
};
