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

  it("takes 20 points for each wrong guess", async () => {
    const onFinish = vi.fn();
    renderWithLanguage(<CapitalRound country={NETHERLANDS} onFinish={onFinish} onNext={vi.fn()} />);

    await guessCapital("Brussels");
    expect(screen.getByRole("list", { name: "Wrong guesses" }).textContent).toBe("Brussels");

    await guessCapital("Amsterdam");
    expect(onFinish).toHaveBeenCalledWith(80);
    expect(screen.getByRole("status").textContent).toContain("Correct, it's Amsterdam!");
  });

  it("scores nothing when skipped, and shows the answer", async () => {
    const onFinish = vi.fn();
    renderWithLanguage(<CapitalRound country={NETHERLANDS} onFinish={onFinish} onNext={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    expect(onFinish).toHaveBeenCalledWith(0);
    expect(screen.getByRole("status").textContent).toContain("Skipped: it's Amsterdam.");
  });
});
