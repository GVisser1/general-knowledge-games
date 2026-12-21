import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import { renderWithRouter } from "../../../test/renderWithRouter";
import { LocationGuesserPage } from "../LocationGuesserPage";

const FULL_VIEW_BOX = "0 0 1000 436";

const getMapViewBox = (): string | null => screen.getAllByRole("img")[1].getAttribute("viewBox");

describe("LocationGuesserPage", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("keeps the zoom when the answer shows and for the next country", async () => {
    renderWithRouter(LocationGuesserPage);
    await userEvent.click(await screen.findByRole("button", { name: "Zoom in" }));
    const zoomedViewBox = getMapViewBox();
    expect(zoomedViewBox).not.toBe(FULL_VIEW_BOX);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(getMapViewBox()).toBe(zoomedViewBox);

    // The next country follows by itself once the answer has been on the map for a moment.
    expect(await screen.findByRole("button", { name: "Skip" }, { timeout: 4000 })).toBeDefined();
    expect(getMapViewBox()).toBe(zoomedViewBox);
  });
});
