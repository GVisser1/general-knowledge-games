import { screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import { getContinentMap } from "../continentMaps";
import { MapView } from "../MapView";
import { FULL_VIEWPORT } from "../mapViewport";
import type { MapViewport } from "../mapViewport";

const toViewBox = ({ x, y, width, height }: MapViewport): string => `${x} ${y} ${width} ${height}`;

const getViewBox = (): string | null => screen.getByRole("img").getAttribute("viewBox");

describe("MapView", () => {
  it("starts on the whole world", () => {
    renderWithLanguage(<MapView label="Map" />);

    expect(getViewBox()).toBe(toViewBox(FULL_VIEWPORT));
  });

  it("starts on the chosen continent", () => {
    renderWithLanguage(<MapView label="Map" continent="europe" />);

    expect(getViewBox()).toBe(toViewBox(getContinentMap("europe").viewport));
    expect(getViewBox()).not.toBe(toViewBox(FULL_VIEWPORT));
  });
});
