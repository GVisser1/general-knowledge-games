import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Heading } from "../../shared/Heading";
import { useDocumentTitle } from "../../shared/useDocumentTitle";
import type { Country } from "../countries/countries";
import { ScoreBoard } from "./ScoreBoard";
import { useCountryDeck } from "./useCountryDeck";
import { useScoreBoard } from "./useScoreBoard";

export type RoundProps = {
  country: Country;
  /** Adds the round's points to the score; call it once, when the round is over. */
  onFinish: (points: number) => void;
  onNext: () => void;
};

type GamePageProps = {
  /** Keeps each game's best score apart. */
  gameId: string;
  title: string;
  intro: string;
  countries: Country[];
  renderRound: (props: RoundProps) => ReactNode;
};

/** A game's heading and score, then an endless series of rounds, one country each. */
export const GamePage = ({ gameId, title, intro, countries, renderRound }: GamePageProps): React.JSX.Element => {
  const { messages } = useLanguage();
  useDocumentTitle(`${title} · ${messages.siteTitle}`);
  const scoreBoard = useScoreBoard(gameId);
  const { country, goToNextCountry } = useCountryDeck(countries);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1" className="text-title">
            {title}
          </Heading>
          <p className="text-muted">{intro}</p>
        </div>
        <ScoreBoard scoreBoard={scoreBoard} />
      </div>
      {/* Keyed by country so every round starts fresh. */}
      <div key={country.code} className="flex flex-col gap-4">
        {renderRound({ country, onFinish: scoreBoard.addRoundPoints, onNext: goToNextCountry })}
      </div>
    </div>
  );
};
