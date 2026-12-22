import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/languageContext";
import type { ScoreBoard as ScoreBoardState } from "./useScoreBoard";

type ScoreBoardProps = {
  scoreBoard: ScoreBoardState;
  /** How many rounds a game has: one for every country. */
  countryCount: number;
  onStartOver: () => void;
};

type ScoreProps = {
  label: string;
  value: ReactNode;
  /** Read out instead of the label and value, where they need more words to make sense. */
  description?: string;
  isHighlighted?: boolean;
};

const Score = ({ label, value, description, isHighlighted = false }: ScoreProps): React.JSX.Element => (
  <div className="flex flex-col items-end">
    <dt className="text-caption text-muted">{label}</dt>
    <dd className={isHighlighted ? "font-heading text-heading text-streak" : "font-heading text-heading"}>
      {description ? (
        <>
          <span aria-hidden>{value}</span>
          <span className="sr-only">{description}</span>
        </>
      ) : (
        value
      )}
    </dd>
  </div>
);

export const ScoreBoard = ({ scoreBoard, countryCount, onStartOver }: ScoreBoardProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <div className="flex flex-col items-end gap-1">
      <dl className="flex gap-5">
        <Score label={messages.game.score} value={scoreBoard.score} isHighlighted />
        <Score
          label={messages.game.rounds}
          value={
            <>
              {scoreBoard.roundCount}
              <span className="text-muted">/{countryCount}</span>
            </>
          }
          description={messages.game.roundsPlayed(scoreBoard.roundCount, countryCount)}
        />
        <Score label={messages.game.bestScore} value={scoreBoard.bestScore} />
      </dl>
      {/* Hidden rather than left out before the first round, so the page doesn't shift when it appears. */}
      <button
        type="button"
        onClick={onStartOver}
        disabled={scoreBoard.roundCount === 0}
        className="cursor-pointer text-small text-muted underline hover:text-foreground disabled:invisible"
      >
        {messages.game.startOver}
      </button>
    </div>
  );
};
