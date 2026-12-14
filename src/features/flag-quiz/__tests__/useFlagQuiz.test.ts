import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import type { Country } from "../countries";
import { useFlagQuiz } from "../useFlagQuiz";

const NETHERLANDS: Country = {
  code: "nl",
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
};
const NO_CAPITAL: Country = { code: "nr", names: { en: "Nauru", nl: "Nauru" }, capitals: [] };

describe("useFlagQuiz", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("asks for the capital after the country, then moves on", () => {
    const { result } = renderHook(() => useFlagQuiz([NETHERLANDS]));
    expect(result.current.step).toBe("country");

    act(() => result.current.guessCountry("nl"));
    expect(result.current.step).toBe("capital");

    act(() => result.current.guessCapital("Amsterdam"));
    expect(result.current.step).toBe("done");
    expect(result.current.streak).toBe(2);

    act(() => result.current.goToNextCountry());
    expect(result.current.step).toBe("country");
    expect(result.current.countryGuess).toBeNull();
  });

  it("skips the capital for a country without one", () => {
    const { result } = renderHook(() => useFlagQuiz([NO_CAPITAL]));

    act(() => result.current.guessCountry("nr"));

    expect(result.current.step).toBe("done");
  });

  it("resets the streak on a wrong answer but keeps the best one", () => {
    const { result } = renderHook(() => useFlagQuiz([NETHERLANDS]));

    act(() => result.current.guessCountry("nl"));
    act(() => result.current.guessCapital("Rotterdam"));

    expect(result.current.streak).toBe(0);
    expect(result.current.bestStreak).toBe(1);
  });

  it("remembers the best streak between visits", () => {
    const { result } = renderHook(() => useFlagQuiz([NETHERLANDS]));
    act(() => result.current.guessCountry("nl"));

    const { result: nextVisit } = renderHook(() => useFlagQuiz([NETHERLANDS]));

    expect(nextVisit.current.bestStreak).toBe(1);
  });
});
