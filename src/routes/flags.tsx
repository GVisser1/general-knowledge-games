import { createFileRoute } from "@tanstack/react-router";
import { FlagGuesserPage } from "../features/flag-guesser/FlagGuesserPage";

export const Route = createFileRoute("/flags")({
  component: FlagGuesserPage,
});
