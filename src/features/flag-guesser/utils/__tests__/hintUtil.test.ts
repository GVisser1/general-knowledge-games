import { describe, expect, it } from "vite-plus/test";
import { FLAG_HINTS, getAvailableHints } from "../hintUtil";

describe("hintUtil", () => {
  it("only offers the continent when playing the whole world", () => {
    expect(getAvailableHints("all")).toEqual(FLAG_HINTS);
    expect(getAvailableHints("europe")).toEqual(["neighbours", "firstLetter"]);
  });
});
