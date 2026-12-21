import { createFileRoute } from "@tanstack/react-router";
import { validateGameSearch } from "../features/game/gameSettings";
import { LocationGuesserPage } from "../features/location-guesser/LocationGuesserPage";

export const Route = createFileRoute("/locations")({
  validateSearch: validateGameSearch,
  component: LocationGuesserPage,
});
