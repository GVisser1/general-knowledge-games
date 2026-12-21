import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vite-plus/test";
import { renderWithRouter } from "../../../test/renderWithRouter";
import { COUNTRIES } from "../../countries/countries";
import { GamePage } from "../GamePage";

const TestGame = (): React.JSX.Element => (
  <GamePage
    gameId="test-game"
    title="Test game"
    intro="Name the country."
    countries={COUNTRIES}
    renderRound={({ country, onFinish, onNext }) => (
      <>
        <p data-testid="country">{country.code}</p>
        <button type="button" onClick={() => onFinish(100)}>
          Finish
        </button>
        <button type="button" onClick={onNext}>
          Next
        </button>
      </>
    )}
  />
);

describe("GamePage", () => {
  beforeEach(() => {
    localStorage.setItem("language", "en");
  });

  it("only uses countries from the continent in the address bar", async () => {
    renderWithRouter(TestGame, "/?continent=oceania");

    for (const _ of Array.from({ length: 5 })) {
      const code = (await screen.findByTestId("country")).textContent ?? "";
      expect(COUNTRIES.find((country) => country.code === code)?.continent).toBe("oceania");
      await userEvent.click(screen.getByRole("button", { name: "Next" }));
    }
  });

  it("starts over with its own best score when the continent changes", async () => {
    localStorage.setItem("best-score:test-game:europe", "300");
    renderWithRouter(TestGame);
    await userEvent.click(await screen.findByRole("button", { name: "Finish" }));
    expect(screen.getByText("Score").nextSibling?.textContent).toBe("100");

    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Continent" }), "europe");

    expect(screen.getByText("Score").nextSibling?.textContent).toBe("0");
    expect(screen.getByText("Best").nextSibling?.textContent).toBe("300");
    expect(localStorage.getItem("best-score:test-game")).toBe("100");
  });
});
