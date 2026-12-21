import { Toast } from "@base-ui/react/toast";
import { isNil } from "lodash-es";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { Heading } from "../../shared/Heading";
import type { GeoPoint } from "../countries/countries";
import { MapView } from "../countries/MapView";
import type { MapViewport } from "../countries/mapViewport";
import type { DistanceToCountry, MapProjection } from "../countries/worldGeography";
import { getDistanceToCountry, isSmallCountry } from "../countries/worldGeography";
import { Flag } from "../game/Flag";
import type { RoundProps } from "../game/GamePage";
import { RoundResult } from "../game/RoundResult";
import { POINTS_PER_ROUND } from "../game/utils/scoreUtil";
import { getLocationPoints, isGoodLocationGuess, isLocationHit } from "./utils/locationScoreUtil";

type LocationGuess = DistanceToCountry & {
  point: GeoPoint;
  points: number;
};

type LocationRoundProps = RoundProps & {
  /** Kept by the game rather than the round, so the zoom carries over to the next country. */
  viewport?: MapViewport;
  onViewportChange?: Dispatch<SetStateAction<MapViewport>>;
  homeViewport?: MapViewport;
  projection?: MapProjection;
};

export const LocationRound = ({
  country,
  onFinish,
  onNext,
  viewport,
  onViewportChange,
  homeViewport,
  projection,
}: LocationRoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const toastManager = Toast.useToastManager();
  const texts = messages.locationGuesser;
  const [guess, setGuess] = useState<LocationGuess | null>(null);
  const [isSkipped, setIsSkipped] = useState(false);
  const isOver = !isNil(guess) || isSkipped;
  const countryName = country.names[language];

  const handleSelectPoint = (point: GeoPoint): void => {
    const distance = getDistanceToCountry(point, country);
    // A click on the country itself needs no answer shown, so the game moves straight on.
    if (isLocationHit(distance.distanceKm, isSmallCountry(country))) {
      const points = POINTS_PER_ROUND;
      onFinish(points);
      toastManager.add({ title: texts.spotOn(countryName), description: messages.game.pointsEarned(points) });
      onNext();
      return;
    }
    const points = getLocationPoints(distance.distanceKm);
    onFinish(points);
    setGuess({ ...distance, point, points });
  };

  const handleSkip = (): void => {
    setIsSkipped(true);
    onFinish(0);
  };

  const getResultMessage = (): string => {
    if (isNil(guess)) {
      return messages.game.skipped(countryName);
    }
    return texts.distance(
      countryName,
      new Intl.NumberFormat(language, { maximumFractionDigits: 0 }).format(guess.distanceKm),
    );
  };

  return (
    <>
      <div className="flex items-center justify-center gap-4">
        <div className="w-24 shrink-0">
          <Flag country={country} />
        </div>
        <Heading as="h2" className="text-title">
          {texts.question(countryName)}
        </Heading>
      </div>
      {/* One map for the whole round, so it keeps the player's zoom when the answer appears. */}
      <MapView
        label={isOver ? messages.game.mapLabel(countryName) : texts.mapLabel}
        highlightedCountry={isOver ? country : undefined}
        guess={guess ? { point: guess.point, nearestPoint: guess.nearestPoint } : undefined}
        onSelectPoint={isOver ? undefined : handleSelectPoint}
        isZoomable
        viewport={viewport}
        onViewportChange={onViewportChange}
        homeViewport={homeViewport}
        projection={projection}
      />
      {isOver ? (
        <RoundResult
          isSuccess={!isNil(guess) && isGoodLocationGuess(guess.points)}
          message={getResultMessage()}
          points={guess?.points ?? 0}
          onNext={onNext}
        />
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-small text-muted">{texts.mapHint}</p>
          <Button variant="secondary" onClick={handleSkip}>
            {messages.game.skip}
          </Button>
        </div>
      )}
    </>
  );
};
