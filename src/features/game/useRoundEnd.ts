import { Toast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/languageContext";
import type { RoundProps } from "./GamePage";

type RoundEnd = {
  solve: (message: ReactNode, points: number) => void;
  /** For a skip, or running out of guesses: scores nothing. */
  fail: (message: ReactNode) => void;
};

/**
 * How a round ends, the same in every game: straight on to the next country, with a toast for the answer and the
 * points.
 */
export const useRoundEnd = ({ onFinish, onNext }: Pick<RoundProps, "onFinish" | "onNext">): RoundEnd => {
  const { messages } = useLanguage();
  const toastManager = Toast.useToastManager();

  const endRound = (message: ReactNode, points: number, type?: "error"): void => {
    onFinish(points);
    toastManager.add({ type, title: message, description: messages.game.pointsEarned(points) });
    onNext();
  };

  return {
    solve: (message: ReactNode, points: number): void => endRound(message, points),
    fail: (message: ReactNode): void => endRound(message, 0, "error"),
  };
};
