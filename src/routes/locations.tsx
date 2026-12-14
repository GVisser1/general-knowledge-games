import { createFileRoute } from "@tanstack/react-router";
import { LocationGuesserPage } from "../features/location-guesser/LocationGuesserPage";

export const Route = createFileRoute("/locations")({
  component: LocationGuesserPage,
});
