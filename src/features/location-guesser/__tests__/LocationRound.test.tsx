import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import { COUNTRIES } from "../../countries/countries";
import { LocationRound } from "../LocationRound";

const BRAZIL = COUNTRIES.find((country) => country.code === "br");

describe("LocationRound", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("scores nothing when skipped, and shows where the country is", async () => {
    if (!BRAZIL) {
      throw new Error("No Brazil");
    }
    const onFinish = vi.fn();
    const { container } = renderWithLanguage(<LocationRound country={BRAZIL} onFinish={onFinish} onNext={vi.fn()} />);
    expect(container.querySelectorAll(".fill-map-highlight")).toHaveLength(0);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    expect(onFinish).toHaveBeenCalledWith(0);
    expect(screen.getByRole("status").textContent).toContain("Skipped: it's Brazil.");
    expect(screen.getByRole("img", { name: "World map with Brazil highlighted" })).toBeDefined();
  });
});
