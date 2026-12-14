import { useLanguage } from "../../i18n/languageContext";
import type { ScoreBoard as ScoreBoardState } from "./useScoreBoard";

type ScoreBoardProps = {
  scoreBoard: ScoreBoardState;
};

type ScoreProps = {
  label: string;
  value: number;
  isHighlighted?: boolean;
};

const Score = ({ label, value, isHighlighted = false }: ScoreProps): React.JSX.Element => (
  <div className="flex flex-col items-end">
    <dt className="text-caption text-muted">{label}</dt>
    <dd className={isHighlighted ? "font-heading text-heading text-streak" : "font-heading text-heading"}>{value}</dd>
  </div>
);

export const ScoreBoard = ({ scoreBoard }: ScoreBoardProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <div className="flex flex-col items-end gap-1">
      <dl className="flex gap-5">
        <Score label={messages.game.score} value={scoreBoard.score} isHighlighted />
        <Score label={messages.game.rounds} value={scoreBoard.roundCount} />
        <Score label={messages.game.bestScore} value={scoreBoard.bestScore} />
      </dl>
      {/* Hidden rather than left out before the first round, so the page doesn't shift when it appears. */}
      <button
        type="button"
        onClick={scoreBoard.startOver}
        disabled={scoreBoard.roundCount === 0}
        className="cursor-pointer text-small text-muted underline hover:text-foreground disabled:invisible"
      >
        {messages.game.startOver}
      </button>
    </div>
  );
};
