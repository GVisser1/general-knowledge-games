import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import type { Country } from "../../countries/countries";
import { CapitalRound } from "../CapitalRound";

const NETHERLANDS: Country = {
  code: "nl",
  numericCode: "528",
  location: { latitude: 52.5, longitude: 5.75 },
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
  continent: "europe",
  neighbours: ["be", "de"],
};

const guessCapital = async (name: string): Promise<void> => {
  await userEvent.type(screen.getByRole("combobox", { name: "Capital of Netherlands" }), name);
  await userEvent.keyboard("{Enter}");
};

describe("CapitalRound", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("takes 20 points for each wrong guess, and moves straight on after the right one", async () => {
    const onFinish = vi.fn();
    const onNext = vi.fn();
    renderWithLanguage(<CapitalRound country={NETHERLANDS} onFinish={onFinish} onNext={onNext} />);

    await guessCapital("Brussels");
    expect(screen.getByRole("list", { name: "Wrong guesses" }).textContent).toBe("Brussels");

    await guessCapital("Amsterdam");
    expect(onFinish).toHaveBeenCalledWith(80);
    expect(onNext).toHaveBeenCalledOnce();
    expect(await screen.findByText("Correct, it's Amsterdam!")).toBeDefined();
  });

  it("scores nothing when skipped, and moves straight on", async () => {
    const onFinish = vi.fn();
    const onNext = vi.fn();
    renderWithLanguage(<CapitalRound country={NETHERLANDS} onFinish={onFinish} onNext={onNext} />);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    expect(onFinish).toHaveBeenCalledWith(0);
    expect(await screen.findByText("Skipped: it's Amsterdam.")).toBeDefined();
    expect(onNext).toHaveBeenCalledOnce();
  });

  it("only gives the answer away after five wrong guesses, then moves straight on", async () => {
    const onFinish = vi.fn();
    const onNext = vi.fn();
    renderWithLanguage(<CapitalRound country={NETHERLANDS} onFinish={onFinish} onNext={onNext} />);

    for (const name of ["Brussels", "Paris", "Berlin", "Madrid"]) {
      await guessCapital(name);
    }
    expect(onFinish).not.toHaveBeenCalled();
    expect(screen.queryByText(/Amsterdam/)).toBeNull();

    await guessCapital("Rome");
    expect(onFinish).toHaveBeenCalledWith(0);
    expect(await screen.findByText("Out of guesses: it's Amsterdam.")).toBeDefined();
    expect(onNext).toHaveBeenCalledOnce();
  });
});
