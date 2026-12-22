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

  it("keeps the zoom for the next country, which follows a skip at once with the answer lit up on its map", async () => {
    renderWithRouter(LocationGuesserPage);
    await userEvent.click(await screen.findByRole("button", { name: "Zoom in" }));
    const question = screen.getByRole("heading", { name: /^Where is/ }).textContent;
    const zoomedViewBox = getMapViewBox();
    expect(zoomedViewBox).not.toBe(FULL_VIEW_BOX);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));

    expect(screen.getByRole("heading", { name: /^Where is/ }).textContent).not.toBe(question);
    expect(getMapViewBox()).toBe(zoomedViewBox);
    expect(document.querySelectorAll("g.fill-map-highlight")).toHaveLength(1);
  });
});
