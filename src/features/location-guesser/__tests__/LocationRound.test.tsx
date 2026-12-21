import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import { COUNTRIES } from "../../countries/countries";
import { MAP_HEIGHT, MAP_WIDTH, WORLD_MAP } from "../../countries/worldGeography";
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

  it("moves straight on with a toast after a click on the country", async () => {
    if (!BRAZIL) {
      throw new Error("No Brazil");
    }
    const onFinish = vi.fn();
    const onNext = vi.fn();
    renderWithLanguage(<LocationRound country={BRAZIL} onFinish={onFinish} onNext={onNext} />);
    const map = screen.getByRole("img", { name: "World map, click where the country is" });
    // jsdom lays nothing out, so the map is given its own size, making screen and map coordinates the same.
    vi.spyOn(map, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, MAP_WIDTH, MAP_HEIGHT));
    const brasilia = WORLD_MAP.project({ latitude: -15.8, longitude: -47.9 });

    await userEvent.pointer({
      keys: "[MouseLeft]",
      target: map,
      coords: { clientX: brasilia?.x, clientY: brasilia?.y },
    });

    expect(onFinish).toHaveBeenCalledWith(100);
    expect(onNext).toHaveBeenCalled();
    expect(await screen.findByText("Spot on, that's Brazil!")).toBeDefined();
    expect(screen.queryByRole("button", { name: "Next" })).toBeNull();
  });
});
