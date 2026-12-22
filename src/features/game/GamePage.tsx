import { useNavigate, useSearch } from "@tanstack/react-router";
import { isEmpty, isNil } from "lodash-es";
import type { ReactNode } from "react";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Heading } from "../../shared/Heading";
import { useDocumentTitle } from "../../shared/useDocumentTitle";
import type { Country } from "../countries/countries";
import type { ContinentFilter } from "./gameSettings";
import { filterCountries, getBestScoreKey, getContinentFilter, toContinentSearch } from "./gameSettings";
import { GameSettingsBar } from "./GameSettingsBar";
import { GameSummary } from "./GameSummary";
import { ScoreBoard } from "./ScoreBoard";
import { useCountryDeck } from "./useCountryDeck";
import type { ScoreBoard as ScoreBoardState } from "./useScoreBoard";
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
  /** All the countries the game can use; the player's settings narrow them down. */
  title: string;
  intro: string;
  countries: Country[];
  renderRound: (props: RoundProps) => ReactNode;
  /** The game's own settings, shown with the shared ones. */
  settings?: ReactNode;
  /**
   * What the game's own settings come to, like a difficulty. Other values start a new game and keep their own best
   * score; leave it out for the defaults.
   */
  variant?: string;
};

type GameRoundsProps = {
  countries: Country[];
  scoreBoard: ScoreBoardState;
  renderRound: (props: RoundProps) => ReactNode;
  onPlayAgain: () => void;
};

/** A round for every country, one at a time, then the game's summary. */
const GameRounds = ({ countries, scoreBoard, renderRound, onPlayAgain }: GameRoundsProps): React.JSX.Element => {
  const { country, position, goToNextCountry } = useCountryDeck(countries);

  if (isNil(country)) {
    return (
      <GameSummary
        countryCount={countries.length}
        score={scoreBoard.score}
        isNewBest={scoreBoard.isNewBest}
        onPlayAgain={onPlayAgain}
      />
    );
  }

  return (
    // Keyed by round so every round starts fresh.
    <div key={position} className="flex flex-col gap-4">
      {renderRound({ country, onFinish: scoreBoard.addRoundPoints, onNext: goToNextCountry })}
    </div>
  );
};

/** A game's heading, score and settings, then its rounds. */
export const GamePage = ({
  gameId,
  title,
  intro,
  countries,
  renderRound,
  settings,
  variant,
}: GamePageProps): React.JSX.Element => {
  const { messages } = useLanguage();
  useDocumentTitle(`${title} · ${messages.siteTitle}`);
  const navigate = useNavigate();
  const continent = getContinentFilter(useSearch({ strict: false }));
  const playableCountries = filterCountries(countries, continent);
  const scoreBoard = useScoreBoard(getBestScoreKey(gameId, continent, variant));
  // Counts the games played on this page, so starting over deals a new deck.
  const [gameNumber, setGameNumber] = useState(0);

  const handleStartOver = (): void => {
    scoreBoard.startOver();
    setGameNumber(gameNumber + 1);
  };

  const handleContinentChange = (nextContinent: ContinentFilter): void => {
    void navigate({
      to: ".",
      search: (previous) => ({ ...previous, ...toContinentSearch(nextContinent) }),
      replace: true,
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Heading as="h1" className="text-title">
            {title}
          </Heading>
          <p className="text-muted">{intro}</p>
        </div>
        <ScoreBoard scoreBoard={scoreBoard} countryCount={playableCountries.length} onStartOver={handleStartOver} />
      </div>
      <GameSettingsBar continent={continent} onContinentChange={handleContinentChange}>
        {settings}
      </GameSettingsBar>
      {isEmpty(playableCountries) ? (
        <p className="text-muted">{messages.game.noCountries}</p>
      ) : (
        // Keyed by the settings and the game, so other settings or starting over deal a new deck.
        <GameRounds
          key={`${variant}:${continent}:${gameNumber}`}
          countries={playableCountries}
          scoreBoard={scoreBoard}
          renderRound={renderRound}
          onPlayAgain={handleStartOver}
        />
      )}
    </div>
  );
};
