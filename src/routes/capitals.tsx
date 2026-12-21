import { createFileRoute } from "@tanstack/react-router";
import { CapitalGuesserPage } from "../features/capital-guesser/CapitalGuesserPage";
import { validateGameSearch } from "../features/game/gameSettings";

export const Route = createFileRoute("/capitals")({
  validateSearch: validateGameSearch,
  component: CapitalGuesserPage,
});
