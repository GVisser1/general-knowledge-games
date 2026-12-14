import { createFileRoute } from "@tanstack/react-router";
import { CapitalGuesserPage } from "../features/capital-guesser/CapitalGuesserPage";

export const Route = createFileRoute("/capitals")({
  component: CapitalGuesserPage,
});
