import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import type { Country, GeoPoint } from "../../countries/countries";
import { COUNTRIES } from "../../countries/countries";
import { MAP_HEIGHT, MAP_WIDTH, WORLD_MAP } from "../../countries/worldGeography";
import { LocationRound } from "../LocationRound";

const BRASILIA = { latitude: -15.8, longitude: -47.9 };
const SYDNEY = { latitude: -33.87, longitude: 151.21 };
const LISBON = { latitude: 38.7, longitude: -9.1 };

const getBrazil = (): Country => {
  const brazil = COUNTRIES.find((country) => country.code === "br");
  if (!brazil) {
    throw new Error("No Brazil");
  }
  return brazil;
};

const renderRound = (): { onFinish: ReturnType<typeof vi.fn>; onNext: ReturnType<typeof vi.fn> } => {
  const onFinish = vi.fn();
  const onNext = vi.fn();
  renderWithLanguage(<LocationRound country={getBrazil()} onFinish={onFinish} onNext={onNext} />);
  return { onFinish, onNext };
};

const clickMapAt = async (point: GeoPoint): Promise<void> => {
  const map = screen.getAllByRole("img").find((element) => element.tagName === "svg");
  if (!map) {
    throw new Error("No map");
  }
  // jsdom lays nothing out, so the map is given its own size, making screen and map coordinates the same.
  vi.spyOn(map, "getBoundingClientRect").mockReturnValue(new DOMRect(0, 0, MAP_WIDTH, MAP_HEIGHT));
  const mapPoint = WORLD_MAP.project(point);
  await userEvent.pointer({ keys: "[MouseLeft]", target: map, coords: { clientX: mapPoint?.x, clientY: mapPoint?.y } });
};

describe("LocationRound", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("scores nothing when skipped, and moves straight on with the answer in a toast", async () => {
    const { onFinish, onNext } = renderRound();

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    expect(onFinish).toHaveBeenCalledWith(0);
    expect(await screen.findByText("Skipped: the map shows Brazil.")).toBeDefined();
    expect(onNext).toHaveBeenCalledOnce();
  });

  it("moves straight on with a toast after a click on the country", async () => {
    const { onFinish, onNext } = renderRound();

    await clickMapAt(BRASILIA);

    expect(onFinish).toHaveBeenCalledWith(100);
    expect(onNext).toHaveBeenCalled();
    expect(await screen.findByText("Spot on, that's Brazil!")).toBeDefined();
  });

  it("says which way to look after a miss, and costs 20 points for it", async () => {
    const { onFinish } = renderRound();

    await clickMapAt(LISBON);

    expect(onFinish).not.toHaveBeenCalled();
    expect(await screen.findByText(/km off, it lies to the south-west$/)).toBeDefined();
    expect(screen.getByText(/4 guesses left · .*80 points/)).toBeDefined();

    await clickMapAt(BRASILIA);

    expect(onFinish).toHaveBeenCalledWith(80);
  });

  it("points across the map when the short way there goes over its edge", async () => {
    renderRound();

    await clickMapAt(SYDNEY);

    expect(await screen.findByText(/^← .* km off over the edge of the map, so look to the west$/)).toBeDefined();
  });

  it("moves straight on with the answer in a toast after five misses", async () => {
    const { onFinish, onNext } = renderRound();

    for (const _ of Array.from({ length: 5 })) {
      await clickMapAt(LISBON);
    }

    expect(onFinish).toHaveBeenCalledWith(0);
    expect(await screen.findByText("Out of guesses: the map shows Brazil.")).toBeDefined();
    expect(onNext).toHaveBeenCalledOnce();
  });
});
