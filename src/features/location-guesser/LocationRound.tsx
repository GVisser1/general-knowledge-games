import { Toast } from "@base-ui/react/toast";
import { isNil, last } from "lodash-es";
import type { Dispatch, SetStateAction } from "react";
import { useEffect, useEffectEvent, useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { Heading } from "../../shared/Heading";
import { TOAST_TIMEOUT_MS } from "../../shared/ToastProvider";
import type { Country, GeoPoint } from "../countries/countries";
import { COMPASS_ARROWS, getCompassDirection } from "../countries/geoUtil";
import { MapView } from "../countries/MapView";
import type { MapViewport } from "../countries/mapViewport";
import type { DistanceToCountry, MapProjection } from "../countries/worldGeography";
import { getDistanceToCountry, isSmallCountry } from "../countries/worldGeography";
import { Flag } from "../game/Flag";
import type { RoundProps } from "../game/GamePage";
import type { RoundOutcome } from "../game/useGuesses";
import { MAX_GUESSES } from "../game/useGuesses";
import { getOutcomeMessage } from "../game/utils/outcomeUtil";
import { getRemainingPoints, WRONG_GUESS_COST } from "../game/utils/scoreUtil";
import { isLocationHit } from "./utils/locationScoreUtil";

/** Distances are a hint, and the map's coastlines are rough, so more precision than this would be false. */
const DISTANCE_ROUNDING_KM = 10;

type Miss = DistanceToCountry & {
  point: GeoPoint;
};

type LocationRoundProps = RoundProps & {
  /** Kept by the game rather than the round, so the zoom carries over to the next country. */
  viewport?: MapViewport;
  onViewportChange?: Dispatch<SetStateAction<MapViewport>>;
  homeViewport?: MapViewport;
  projection?: MapProjection;
  /** The country found in the round before, fading away on the map. */
  fadingCountry?: Country;
  /** Called on a hit, before the next round starts. */
  onFound?: (country: Country) => void;
};

export const LocationRound = ({
  country,
  onFinish,
  onNext,
  viewport,
  onViewportChange,
  homeViewport,
  projection,
  fadingCountry,
  onFound,
}: LocationRoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.locationGuesser;
  const toastManager = Toast.useToastManager();
  const [misses, setMisses] = useState<Miss[]>([]);
  const [outcome, setOutcome] = useState<Exclude<RoundOutcome, "solved"> | null>(null);
  const isOver = !isNil(outcome);
  const countryName = country.names[language];
  const formatKm = (distanceKm: number): string =>
    new Intl.NumberFormat(language).format(Math.round(distanceKm / DISTANCE_ROUNDING_KM) * DISTANCE_ROUNDING_KM);

  const endRound = (nextOutcome: Exclude<RoundOutcome, "solved">): void => {
    setOutcome(nextOutcome);
    onFinish(0);
    toastManager.add({
      type: "error",
      title: getOutcomeMessage(messages, nextOutcome, countryName),
      description: messages.game.pointsEarned(0),
    });
  };

  const handleSelectPoint = (point: GeoPoint): void => {
    const distance = getDistanceToCountry(point, country);
    if (isLocationHit(distance.distanceKm, isSmallCountry(country))) {
      const points = getRemainingPoints(misses.length * WRONG_GUESS_COST);
      onFinish(points);
      toastManager.add({ title: texts.spotOn(countryName), description: messages.game.pointsEarned(points) });
      // The game goes straight on; the country stays lit on the map for as long as the toast shows.
      onFound?.(country);
      onNext();
      return;
    }
    const nextMisses = [...misses, { ...distance, point }];
    setMisses(nextMisses);
    if (nextMisses.length >= MAX_GUESSES) {
      endRound("outOfGuesses");
      return;
    }
    const direction = getCompassDirection(point, distance.nearestPoint);
    toastManager.add({
      type: "error",
      title: `${COMPASS_ARROWS[direction]} ${texts.missDirection(formatKm(distance.distanceKm), messages.game.directions[direction])}`,
    });
  };

  // Once the answer is on the map, the next country follows by itself, as the toast goes.
  const moveOn = useEffectEvent(onNext);
  useEffect(() => {
    if (!isOver) {
      return undefined;
    }
    const timeout = setTimeout(moveOn, TOAST_TIMEOUT_MS);
    return (): void => clearTimeout(timeout);
  }, [isOver]);

  const lastMiss = last(misses);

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
        misses={misses.map((miss) => miss.point)}
        guess={isOver && lastMiss ? { point: lastMiss.point, nearestPoint: lastMiss.nearestPoint } : undefined}
        // With the answer shown, a click on the map moves on without waiting.
        onSelectPoint={isOver ? onNext : handleSelectPoint}
        isZoomable
        viewport={viewport}
        onViewportChange={onViewportChange}
        homeViewport={homeViewport}
        projection={projection}
        fadingCountry={fadingCountry}
        fadeMs={TOAST_TIMEOUT_MS}
      />
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        {isOver ? (
          <p className="text-small text-muted">{texts.continueHint}</p>
        ) : (
          <>
            <p className="text-small text-muted">
              {texts.mapHint} {messages.game.guessesLeft(MAX_GUESSES - misses.length)}
            </p>
            <Button variant="secondary" onClick={() => endRound("skipped")}>
              {messages.game.skip}
            </Button>
          </>
        )}
      </div>
    </>
  );
};
