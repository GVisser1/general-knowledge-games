import type { Messages } from "../../../i18n/messages";
import type { RoundOutcome } from "../useGuesses";

export const getOutcomeMessage = (messages: Messages, outcome: RoundOutcome, answer: string): string => {
  switch (outcome) {
    case "solved":
      return messages.game.correct(answer);
    case "skipped":
      return messages.game.skipped(answer);
    case "outOfGuesses":
      return messages.game.outOfGuesses(answer);
  }
};
