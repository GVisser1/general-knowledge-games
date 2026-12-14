import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { SearchSelect } from "../../shared/SearchSelect";
import type { SearchSelectOption } from "../../shared/SearchSelect";

type GuessPanelProps = {
  label: string;
  placeholder: string;
  options: SearchSelectOption[];
  wrongGuesses: string[];
  guessesLeft: number;
  /** What the current round is still worth. */
  points: number;
  onGuess: (value: string) => void;
  onSkip: () => void;
};

/** A searchable list to guess from, the wrong guesses so far, and a way to give up on the round. */
export const GuessPanel = ({
  label,
  placeholder,
  options,
  wrongGuesses,
  guessesLeft,
  points,
  onGuess,
  onSkip,
}: GuessPanelProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const remainingOptions = options.filter((option) => !wrongGuesses.includes(option.value));
  const optionLabels = new Map(options.map((option) => [option.value, option.label]));

  return (
    <div className="flex flex-col gap-3">
      {/* Keyed by the number of guesses so the field empties after a wrong one. */}
      <SearchSelect
        key={wrongGuesses.length}
        label={label}
        placeholder={placeholder}
        noMatchesText={messages.game.noMatches}
        options={remainingOptions}
        locale={language}
        onSelect={onGuess}
      />
      {wrongGuesses.length > 0 && (
        <ul aria-label={messages.game.wrongGuessesLabel} className="flex flex-wrap gap-2">
          {wrongGuesses.map((wrongGuess) => (
            <li
              key={wrongGuess}
              className="rounded-full bg-danger-subtle px-3 py-0.5 text-small text-danger line-through"
            >
              {optionLabels.get(wrongGuess) ?? wrongGuess}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-small text-muted">
          {messages.game.guessesLeft(guessesLeft)} · {messages.game.roundPoints(points)}
        </p>
        <Button variant="secondary" onClick={onSkip}>
          {messages.game.skip}
        </Button>
      </div>
    </div>
  );
};
