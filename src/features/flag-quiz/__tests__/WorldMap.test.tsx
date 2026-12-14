import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { COUNTRIES } from "../countries";
import { WorldMap } from "../WorldMap";
import worldMapData from "../worldMap.json";

describe("WorldMap", () => {
  it("can show every country, as a shape or a circle", () => {
    const mapCountries: Record<string, { path?: string; marker?: unknown }> = worldMapData.countries;
    const countriesNotOnMap = COUNTRIES.filter(
      (country) => !mapCountries[country.code]?.path && !mapCountries[country.code]?.marker,
    );

    expect(countriesNotOnMap).toEqual([]);
  });

  it("circles a country too small to see", () => {
    const { container } = render(<WorldMap countryCode="mc" label="Monaco" />);

    expect(screen.getByRole("img", { name: "Monaco" })).toBeDefined();
    expect(container.querySelectorAll("circle")).toHaveLength(2);
  });

  it("only highlights a large country's shape", () => {
    const { container } = render(<WorldMap countryCode="br" label="Brazil" />);

    expect(container.querySelectorAll("path.fill-map-highlight")).toHaveLength(1);
    expect(container.querySelectorAll("circle")).toHaveLength(0);
  });
});
