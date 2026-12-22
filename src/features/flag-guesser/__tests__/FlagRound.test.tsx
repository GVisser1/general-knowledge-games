import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import type { Country } from "../../countries/countries";
import { COUNTRIES } from "../../countries/countries";
import { FlagRound } from "../FlagRound";
import { FLAG_RULES } from "../utils/flagRules";
import { FLAG_HINTS } from "../utils/hintUtil";
import { REVEALS_TO_FULL_FLAG } from "../utils/revealUtil";

const NETHERLANDS: Country = {
  code: "nl",
  numericCode: "528",
  location: { latitude: 52.5, longitude: 5.75 },
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
  continent: "europe",
  neighbours: ["be", "de"],
};

describe("FlagRound", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("charges for reveals after the first one", async () => {
    const onFinish = vi.fn();
    const onNext = vi.fn();
    renderWithLanguage(
      <FlagRound
        country={NETHERLANDS}
        onFinish={onFinish}
        onNext={onNext}
        rules={FLAG_RULES.normal}
        hints={FLAG_HINTS}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Uncover part of the flag, free" }));
    await userEvent.click(screen.getByRole("button", { name: "Uncover more of the flag, 5 points" }));
    expect(screen.getByText(/worth 95 points/)).toBeDefined();

    await userEvent.type(screen.getByRole("combobox", { name: "Country" }), "Netherlands");
    await userEvent.keyboard("{Enter}");

    expect(onFinish).toHaveBeenCalledWith(95);
    expect(onNext).toHaveBeenCalledOnce();
    expect(await screen.findByText("Correct, it's Netherlands!")).toBeDefined();
    expect(screen.getByText("Capital: Amsterdam")).toBeDefined();
  });

  it("opens the fully uncovered flag larger without naming the country", async () => {
    renderWithLanguage(
      <FlagRound
        country={NETHERLANDS}
        onFinish={vi.fn()}
        onNext={vi.fn()}
        rules={FLAG_RULES.normal}
        hints={FLAG_HINTS}
      />,
    );
    for (const _ of Array.from({ length: REVEALS_TO_FULL_FLAG })) {
      await userEvent.click(screen.getByRole("button", { name: /^Uncover/ }));
    }

    await userEvent.click(screen.getByRole("button", { name: "View larger" }));

    expect(screen.getByRole("dialog")).toBeDefined();
    expect(screen.getByRole("img", { name: "The flag to guess" })).toBeDefined();
    expect(screen.queryByText(/Netherlands/)).toBeNull();
  });

  it("sells hints and says where the answer lies from a wrong guess", async () => {
    renderWithLanguage(
      <FlagRound
        country={NETHERLANDS}
        onFinish={vi.fn()}
        onNext={vi.fn()}
        rules={FLAG_RULES.normal}
        hints={FLAG_HINTS}
      />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Continent · 5 points" }));
    await userEvent.click(screen.getByRole("button", { name: "First letter · 15 points" }));
    expect(screen.getByText("Europe")).toBeDefined();
    expect(screen.getByText("N")).toBeDefined();
    expect(screen.getByText(/worth 80 points/)).toBeDefined();

    await userEvent.type(screen.getByRole("combobox", { name: "Country" }), "Belgium");
    await userEvent.keyboard("{Enter}");

    expect(screen.getByText(/^The answer is \d+ km to the north-east$/)).toBeDefined();
    expect(screen.getByText(/worth 60 points/)).toBeDefined();
  });

  it("names at most three neighbours, and how many more there are", async () => {
    const russia = COUNTRIES.find((country) => country.code === "ru");
    if (!russia) {
      throw new Error("No Russia");
    }
    renderWithLanguage(
      <FlagRound country={russia} onFinish={vi.fn()} onNext={vi.fn()} rules={FLAG_RULES.normal} hints={FLAG_HINTS} />,
    );

    await userEvent.click(screen.getByRole("button", { name: "Neighbours · 10 points" }));

    const value = screen.getByText(/ and \d+ more$/).textContent ?? "";
    const [names, moreCount] = value.replace(/ more$/, "").split(" and ");
    expect(names.split(", ")).toHaveLength(3);
    expect(Number(moreCount)).toBe(russia.neighbours.length - 3);
  });

  it("stops after six reveals on Hard, without showing the whole flag", async () => {
    renderWithLanguage(
      <FlagRound
        country={NETHERLANDS}
        onFinish={vi.fn()}
        onNext={vi.fn()}
        rules={FLAG_RULES.hard}
        hints={FLAG_HINTS}
      />,
    );

    for (const _ of Array.from({ length: FLAG_RULES.hard.maxReveals })) {
      await userEvent.click(screen.getByRole("button", { name: /^Uncover/ }));
    }

    expect(screen.getByText("No more reveals on this difficulty.")).toBeDefined();
    expect(screen.queryByRole("button", { name: "View larger" })).toBeNull();
  });
});
