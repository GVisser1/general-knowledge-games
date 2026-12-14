import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";
import { SearchSelect } from "../SearchSelect";

const CAPITALS = [
  { value: "Amsterdam", label: "Amsterdam" },
  { value: "Berlin", label: "Berlijn" },
  { value: "Bogotá", label: "Bogotá" },
];

describe("SearchSelect", () => {
  it("filters the options while typing, ignoring accents", async () => {
    const user = userEvent.setup();
    render(
      <SearchSelect
        label="Capital"
        placeholder="Type"
        noMatchesText="None"
        locale="nl"
        options={CAPITALS}
        onSelect={vi.fn()}
      />,
    );

    await user.type(screen.getByRole("combobox", { name: "Capital" }), "bogota");

    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["Bogotá"]);
  });

  it("only matches the start of a word", async () => {
    const user = userEvent.setup();
    const countries = [
      { value: "cf", label: "Central African Republic" },
      { value: "fr", label: "France" },
      { value: "za", label: "Zuid-Afrika" },
    ];
    render(
      <SearchSelect
        label="Land"
        placeholder="Type"
        noMatchesText="None"
        locale="nl"
        options={countries}
        onSelect={vi.fn()}
      />,
    );
    const input = screen.getByRole("combobox", { name: "Land" });

    await user.type(input, "fr");
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual(["France"]);

    await user.clear(input);
    await user.type(input, "afri");
    expect(screen.getAllByRole("option").map((option) => option.textContent)).toEqual([
      "Central African Republic",
      "Zuid-Afrika",
    ]);
  });

  it("submits the picked option's value", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <SearchSelect
        label="Capital"
        placeholder="Type"
        noMatchesText="None"
        locale="nl"
        options={CAPITALS}
        onSelect={onSelect}
      />,
    );

    await user.type(screen.getByRole("combobox", { name: "Capital" }), "ber");
    await user.click(screen.getByRole("option", { name: "Berlijn" }));

    expect(onSelect).toHaveBeenCalledWith("Berlin");
  });
});
