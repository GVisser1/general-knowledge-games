import { useLanguage } from "../../i18n/languageContext";

type StreakCounterProps = {
  streak: number;
  bestStreak: number;
};

export const StreakCounter = ({ streak, bestStreak }: StreakCounterProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <dl className="flex gap-6">
      <div className="flex flex-col items-end">
        <dt className="text-caption text-muted">{messages.flagQuiz.streak}</dt>
        <dd className="font-heading text-heading text-streak">{streak}</dd>
      </div>
      <div className="flex flex-col items-end">
        <dt className="text-caption text-muted">{messages.flagQuiz.bestStreak}</dt>
        <dd className="font-heading text-heading">{bestStreak}</dd>
      </div>
    </dl>
  );
};
