import { useState } from "react";

const readBestScore = (storageKey: string): number => {
  const storedValue = Number(localStorage.getItem(storageKey));
  return Number.isInteger(storedValue) && storedValue > 0 ? storedValue : 0;
};

export type ScoreBoard = {
  score: number;
  roundCount: number;
  bestScore: number;
  addRoundPoints: (points: number) => void;
  startOver: () => void;
};

/** An endless running total. The best total is kept on this device under `storageKey`. */
export const useScoreBoard = (storageKey: string): ScoreBoard => {
  const [score, setScore] = useState(0);
  const [roundCount, setRoundCount] = useState(0);
  const [bestScore, setBestScore] = useState(() => readBestScore(storageKey));
  const [currentStorageKey, setCurrentStorageKey] = useState(storageKey);

  // Another key means other settings, so another game: start over, with that game's best score.
  if (storageKey !== currentStorageKey) {
    setCurrentStorageKey(storageKey);
    setScore(0);
    setRoundCount(0);
    setBestScore(readBestScore(storageKey));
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
  };

  return { score, roundCount, bestScore, addRoundPoints, startOver };
};
