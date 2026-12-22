import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { Heading } from "../../shared/Heading";
import { POINTS_PER_ROUND } from "./utils/scoreUtil";

type GameSummaryProps = {
  countryCount: number;
  score: number;
  isNewBest: boolean;
  onPlayAgain: () => void;
};

/** The end of a game, once every country has come up. */
export const GameSummary = ({ countryCount, score, isNewBest, onPlayAgain }: GameSummaryProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const numberFormat = new Intl.NumberFormat(language);
  const formatNumber = (value: number): string => numberFormat.format(value);

  return (
    <section
      aria-labelledby="game-summary-title"
      className="flex flex-col items-center gap-4 rounded-lg border bg-surface p-8 text-center motion-safe:animate-appear"
    >
      <Heading as="h2" id="game-summary-title" className="text-title">
        {messages.game.finishedTitle}
      </Heading>
      <p className="text-muted">{messages.game.finishedSummary(countryCount)}</p>
      <p className="font-heading text-heading">
        {messages.game.finalScore(formatNumber(score), formatNumber(countryCount * POINTS_PER_ROUND))}
      </p>
      {isNewBest && <p className="font-medium text-streak">{messages.game.newBestScore}</p>}
      {/* Focused so Enter starts the next game. */}
      {/* oxlint-disable-next-line jsx-a11y/no-autofocus */}
      <Button onClick={onPlayAgain} autoFocus>
        {messages.game.playAgain}
      </Button>
    </section>
  );
};
