import { createFileRoute } from "@tanstack/react-router";
import { FlagQuizPage } from "../features/flag-quiz/FlagQuizPage";

export const Route = createFileRoute("/flags")({
  component: FlagQuizPage,
});
