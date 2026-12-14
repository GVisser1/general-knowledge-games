import { useState } from "react";

const STORAGE_KEY = "flag-quiz:best-streak";

const readBestStreak = (): number => {
  const storedValue = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isInteger(storedValue) && storedValue > 0 ? storedValue : 0;
};

type BestStreak = {
  bestStreak: number;
  recordStreak: (streak: number) => void;
};

/** The longest streak on this device, kept in localStorage between visits. */
export const useBestStreak = (): BestStreak => {
  const [bestStreak, setBestStreak] = useState(readBestStreak);

  const recordStreak = (streak: number): void => {
    if (streak <= bestStreak) {
      return;
    }
    setBestStreak(streak);
    localStorage.setItem(STORAGE_KEY, String(streak));
  };

  return { bestStreak, recordStreak };
};
