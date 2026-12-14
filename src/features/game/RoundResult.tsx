import clsx from "clsx";
import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";

type RoundResultProps = {
  isSuccess: boolean;
  message: string;
  points: number;
  onNext: () => void;
  /** Facts about the country, shown under the result. */
  children?: ReactNode;
};

export const RoundResult = ({ isSuccess, message, points, onNext, children }: RoundResultProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <div className="flex flex-col gap-4">
      <div
        role="status"
        className={clsx(
          "flex items-center justify-between gap-4 rounded-lg border p-3",
          isSuccess ? "bg-success-subtle" : "bg-danger-subtle",
        )}
      >
        <p className={clsx("font-medium", isSuccess ? "text-success" : "text-danger")}>{message}</p>
        <p className="font-heading text-heading whitespace-nowrap">{messages.game.pointsEarned(points)}</p>
      </div>
      {/* Focused so Enter moves on to the next round. */}
      {/* oxlint-disable-next-line jsx-a11y/no-autofocus */}
      <Button onClick={onNext} autoFocus className="self-start">
        {messages.game.next}
      </Button>
      {children}
    </div>
  );
};
