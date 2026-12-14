import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { useGuesses } from "../useGuesses";

const isNetherlands = (answer: string): boolean => answer === "nl";

describe("useGuesses", () => {
  it("solves the round with the right answer", () => {
    const { result } = renderHook(() => useGuesses(isNetherlands));

    act(() => {
      result.current.guess("be");
    });
    act(() => {
      result.current.guess("nl");
    });

    expect(result.current.outcome).toBe("solved");
    expect(result.current.wrongGuesses).toEqual(["be"]);
  });

  it("ends the round after five wrong guesses", () => {
    const { result } = renderHook(() => useGuesses(isNetherlands));

    for (const answer of ["be", "de", "fr", "lu"]) {
      act(() => {
        result.current.guess(answer);
      });
    }
    expect(result.current.guessesLeft).toBe(1);
    expect(result.current.outcome).toBeNull();

    act(() => {
      result.current.guess("dk");
    });
    expect(result.current.outcome).toBe("outOfGuesses");
  });

  it("can be skipped", () => {
    const { result } = renderHook(() => useGuesses(isNetherlands));

    act(() => result.current.skip());

    expect(result.current.outcome).toBe("skipped");
  });
});
