import { createFileRoute } from "@tanstack/react-router";
import { FlagGuesserPage } from "../features/flag-guesser/FlagGuesserPage";
import { validateFlagSearch } from "../features/flag-guesser/utils/flagRules";

export const Route = createFileRoute("/flags")({
  validateSearch: validateFlagSearch,
  component: FlagGuesserPage,
});
