import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import type { Country } from "../../countries/countries";
import { FlagRound } from "../FlagRound";

const NETHERLANDS: Country = {
  code: "nl",
  numericCode: "528",
  location: { latitude: 52.5, longitude: 5.75 },
  names: { en: "Netherlands", nl: "Nederland" },
  capitals: [{ en: "Amsterdam", nl: "Amsterdam" }],
};

describe("FlagRound", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("charges for reveals after the first one", async () => {
    const onFinish = vi.fn();
    renderWithLanguage(<FlagRound country={NETHERLANDS} onFinish={onFinish} onNext={vi.fn()} />);

    await userEvent.click(screen.getByRole("button", { name: "Uncover part of the flag, free" }));
    await userEvent.click(screen.getByRole("button", { name: "Uncover more of the flag, 10 points" }));
    expect(screen.getByText(/worth 90 points/)).toBeDefined();

    await userEvent.type(screen.getByRole("combobox", { name: "Country" }), "Netherlands");
    await userEvent.keyboard("{Enter}");

    expect(onFinish).toHaveBeenCalledWith(90);
    expect(screen.getByRole("img", { name: "Flag of Netherlands" })).toBeDefined();
  });
});
