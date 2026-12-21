import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import { COUNTRIES } from "../countries";
import { isSmallCountry, WORLD_MAP } from "../worldGeography";
import { WorldMap } from "../WorldMap";

const findCountry = (code: string): (typeof COUNTRIES)[number] => {
  const country = COUNTRIES.find((candidate) => candidate.code === code);
  if (!country) {
    throw new Error(`No country ${code}`);
  }
  return country;
};

describe("WorldMap", () => {
  it("can show every country, as a shape or a circle", () => {
    const shapeIds = new Set(WORLD_MAP.shapes.map((shape) => shape.id));
    const countriesNotOnMap = COUNTRIES.filter(
      (country) => !shapeIds.has(country.numericCode) && !isSmallCountry(country),
    );

    expect(countriesNotOnMap).toEqual([]);
  });

  it("circles a country too small to see", () => {
    const { container } = renderWithLanguage(<WorldMap label="Monaco" highlightedCountry={findCountry("mc")} />);

    expect(screen.getByRole("img", { name: "Monaco" })).toBeDefined();
    expect(container.querySelectorAll("circle")).toHaveLength(2);
  });

  it("only highlights a large country's shape", () => {
    const { container } = renderWithLanguage(<WorldMap label="Brazil" highlightedCountry={findCountry("br")} />);

    expect(container.querySelectorAll("path.fill-map-highlight")).toHaveLength(1);
    expect(container.querySelectorAll("circle")).toHaveLength(0);
  });

  it("highlights nothing without a country, including places without a code like Kosovo", () => {
    const { container } = renderWithLanguage(<WorldMap label="Map" />);

    expect(container.querySelectorAll(".fill-map-highlight")).toHaveLength(0);
  });

  it("keeps the circle the same size on screen when zoomed in", async () => {
    const { container } = renderWithLanguage(
      <WorldMap label="Monaco" highlightedCountry={findCountry("mc")} isZoomable />,
    );
    const radiusBefore = Number(container.querySelector("circle")?.getAttribute("r"));

    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));

    expect(Number(container.querySelector("circle")?.getAttribute("r"))).toBe(radiusBefore / 2);
    expect(screen.getByRole("img", { name: "Monaco" }).getAttribute("viewBox")).not.toBe("0 0 1000 436");
  });

  it("reports where on the globe it was clicked", async () => {
    const onSelectPoint = vi.fn();
    renderWithLanguage(<WorldMap label="Map" onSelectPoint={onSelectPoint} />);
    const map = screen.getByRole("img", { name: "Map" });
    vi.spyOn(map, "getBoundingClientRect").mockReturnValue(DOMRect.fromRect({ x: 0, y: 0, width: 1000, height: 436 }));

    // The middle of the map is roughly where the equator and the prime meridian cross.
    await userEvent.pointer({ keys: "[MouseLeft]", target: map, coords: { clientX: 500, clientY: 218 } });

    const [point] = onSelectPoint.mock.calls[0];
    expect(Math.abs(point.longitude)).toBeLessThan(5);
    expect(Math.abs(point.latitude)).toBeLessThan(15);
  });

  it("opens the larger view on a click only when it can't be zoomed in place", async () => {
    const onExpand = vi.fn();
    const { unmount } = renderWithLanguage(<WorldMap label="Map" onExpand={onExpand} isZoomable />);

    await userEvent.click(screen.getByRole("img", { name: "Map" }));
    expect(onExpand).not.toHaveBeenCalled();

    unmount();
    renderWithLanguage(<WorldMap label="Map" onExpand={onExpand} />);
    await userEvent.click(screen.getByRole("img", { name: "Map" }));
    expect(onExpand).toHaveBeenCalledOnce();
  });
});
