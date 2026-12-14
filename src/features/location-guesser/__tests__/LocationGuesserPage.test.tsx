import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import { renderWithLanguage } from "../../../test/renderWithLanguage";
import { LocationGuesserPage } from "../LocationGuesserPage";

const FULL_VIEW_BOX = "0 0 1000 436";

const getMapViewBox = (): string | null => screen.getAllByRole("img")[1].getAttribute("viewBox");

describe("LocationGuesserPage", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("keeps the zoom when the answer shows and for the next country", async () => {
    renderWithLanguage(<LocationGuesserPage />);
    await userEvent.click(screen.getByRole("button", { name: "Zoom in" }));
    const zoomedViewBox = getMapViewBox();
    expect(zoomedViewBox).not.toBe(FULL_VIEW_BOX);

    await userEvent.click(screen.getByRole("button", { name: "Skip" }));
    expect(getMapViewBox()).toBe(zoomedViewBox);

    await userEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(getMapViewBox()).toBe(zoomedViewBox);
  });
});
