import { isNil } from "lodash-es";
import { lazy, Suspense, useMemo } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { Heading } from "../../shared/Heading";
import { SearchSelect } from "../../shared/SearchSelect";
import { useDocumentTitle } from "../../shared/useDocumentTitle";
import { AnswerResult } from "./AnswerResult";
import { COUNTRIES } from "./countries";
import { Flag } from "./Flag";
import { StreakCounter } from "./StreakCounter";
import { useFlagQuiz } from "./useFlagQuiz";
import {
  findCapitalName,
  findCountryName,
  formatCapitals,
  getCapitalOptions,
  getCountryOptions,
  isCapitalGuessCorrect,
  isCountryGuessCorrect,
} from "./utils/quizUtil";

// The map's shapes are 114 KB, so they only load once the first country is answered.
const WorldMap = lazy(async () => ({ default: (await import("./WorldMap")).WorldMap }));

export const FlagQuizPage = (): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.flagQuiz;
  useDocumentTitle(`${texts.title} · ${messages.siteTitle}`);

  const quiz = useFlagQuiz(COUNTRIES);
  const { country, step, countryGuess, capitalGuess } = quiz;
  const countryName = country.names[language];
  const capitalLabel = texts.capitalLabel(countryName);

  const countryOptions = useMemo(() => getCountryOptions(COUNTRIES, language), [language]);
  const capitalOptions = useMemo(() => getCapitalOptions(COUNTRIES, language), [language]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1" className="text-title">
            {texts.title}
          </Heading>
          <p className="text-muted">{texts.intro}</p>
        </div>
        <StreakCounter streak={quiz.streak} bestStreak={quiz.bestStreak} />
      </div>

      <div className="flex justify-center">
        <Flag country={country} isRevealed={step !== "country"} />
      </div>

      {/* Keyed by country and language so each new flag, or a switch of language, starts with empty fields. */}
      <div key={`${country.code}-${language}`} className="flex flex-col gap-4">
        {isNil(countryGuess) ? (
          <SearchSelect
            label={texts.countryLabel}
            placeholder={texts.countryPlaceholder}
            noMatchesText={texts.noMatches}
            options={countryOptions}
            locale={language}
            onSelect={quiz.guessCountry}
          />
        ) : (
          <AnswerResult
            question={texts.countryLabel}
            guess={findCountryName(COUNTRIES, countryGuess, language)}
            isCorrect={isCountryGuessCorrect(country, countryGuess)}
            correctAnswer={countryName}
          />
        )}

        {step === "capital" && (
          <SearchSelect
            label={capitalLabel}
            placeholder={texts.capitalPlaceholder}
            noMatchesText={texts.noMatches}
            options={capitalOptions}
            locale={language}
            onSelect={quiz.guessCapital}
          />
        )}

        {!isNil(capitalGuess) && (
          <AnswerResult
            question={capitalLabel}
            guess={findCapitalName(COUNTRIES, capitalGuess, language)}
            isCorrect={isCapitalGuessCorrect(country, capitalGuess)}
            correctAnswer={formatCapitals(country.capitals, language)}
          />
        )}

        {step === "done" && (
          // Focused so Enter moves on to the next flag.
          // oxlint-disable-next-line jsx-a11y/no-autofocus
          <Button onClick={quiz.goToNextCountry} autoFocus className="self-start">
            {texts.nextFlag}
          </Button>
        )}

        {step !== "country" && (
          <Suspense fallback={<div className="aspect-1000/436 w-full rounded-lg border bg-map-water" />}>
            <WorldMap countryCode={country.code} label={texts.mapLabel(countryName)} />
          </Suspense>
        )}
      </div>
    </div>
  );
};
