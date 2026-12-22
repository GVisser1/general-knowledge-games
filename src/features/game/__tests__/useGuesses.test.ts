import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { useGuesses } from "../useGuesses";

type Guesses = ReturnType<typeof useGuesses>;

const isNetherlands = (answer: string): boolean => answer === "nl";

const guess = (result: { current: Guesses }, answer: string): ReturnType<Guesses["guess"]> => {
  let outcome: ReturnType<Guesses["guess"]> = null;
  act(() => {
    outcome = result.current.guess(answer);
  });
  return outcome;
};

describe("useGuesses", () => {
  it("solves the round with the right answer", () => {
    const { result } = renderHook(() => useGuesses(isNetherlands));

    expect(guess(result, "be")).toBeNull();
    expect(guess(result, "nl")).toBe("solved");

    expect(result.current.wrongGuesses).toEqual(["be"]);
  });

  it("ends the round after five wrong guesses", () => {
    const { result } = renderHook(() => useGuesses(isNetherlands));

    for (const answer of ["be", "de", "fr", "lu"]) {
      expect(guess(result, answer)).toBeNull();
    }
    expect(result.current.guessesLeft).toBe(1);

    expect(guess(result, "dk")).toBe("outOfGuesses");
  });
});
