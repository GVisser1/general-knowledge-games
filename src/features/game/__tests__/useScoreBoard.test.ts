import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import { useScoreBoard } from "../useScoreBoard";

describe("useScoreBoard", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("adds up the rounds", () => {
    const { result } = renderHook(() => useScoreBoard("best-score:test"));

    act(() => result.current.addRoundPoints(80));
    act(() => result.current.addRoundPoints(0));

    expect(result.current.score).toBe(80);
    expect(result.current.roundCount).toBe(2);
  });

  it("keeps the best score when starting over, and between visits", () => {
    const { result } = renderHook(() => useScoreBoard("best-score:test"));
    act(() => result.current.addRoundPoints(80));
    act(() => result.current.startOver());
    act(() => result.current.addRoundPoints(30));

    expect(result.current.score).toBe(30);
    expect(result.current.bestScore).toBe(80);
    expect(renderHook(() => useScoreBoard("best-score:test")).result.current.bestScore).toBe(80);
  });

  it("tells when a game beats the best score from before it", () => {
    localStorage.setItem("best-score:test", "100");
    const { result } = renderHook(() => useScoreBoard("best-score:test"));
    act(() => result.current.addRoundPoints(80));
    expect(result.current.isNewBest).toBe(false);

    act(() => result.current.addRoundPoints(80));
    expect(result.current.isNewBest).toBe(true);

    act(() => result.current.startOver());
    act(() => result.current.addRoundPoints(100));
    expect(result.current.isNewBest).toBe(false);
  });

  it("keeps each game's best score apart", () => {
    const { result } = renderHook(() => useScoreBoard("best-score:test"));
    act(() => result.current.addRoundPoints(80));

    expect(renderHook(() => useScoreBoard("best-score:other")).result.current.bestScore).toBe(0);
  });
});
