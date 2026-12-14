import clsx from "clsx";
import { useLanguage } from "../../i18n/languageContext";

type AnswerResultProps = {
  question: string;
  guess: string;
  isCorrect: boolean;
  correctAnswer: string;
};

export const AnswerResult = ({ question, guess, isCorrect, correctAnswer }: AnswerResultProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <div
      role="status"
      className={clsx(
        "flex flex-col gap-1 rounded-lg border p-3",
        isCorrect ? "bg-success-subtle" : "bg-danger-subtle",
      )}
    >
      <p className="text-small text-muted">{question}</p>
      {isCorrect ? (
        <p className="font-medium text-success">{messages.flagQuiz.correct(correctAnswer)}</p>
      ) : (
        <p className="font-medium text-danger">{messages.flagQuiz.incorrect(guess, correctAnswer)}</p>
      )}
    </div>
  );
};
