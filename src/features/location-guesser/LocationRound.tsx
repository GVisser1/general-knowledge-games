import { Toast } from "@base-ui/react/toast";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import { Heading } from "../../shared/Heading";
import { TOAST_TIMEOUT_MS } from "../../shared/ToastProvider";
import { getContinentMap } from "../countries/continentMaps";
import type { GeoPoint } from "../countries/countries";
import { COMPASS_ARROWS, getMapDirection } from "../countries/geoUtil";
import { MapView } from "../countries/MapView";
import type { MapViewport } from "../countries/mapViewport";
import { getDistanceToCountry, isSmallCountry } from "../countries/worldGeography";
import type { FadingAnswer } from "../countries/WorldMap";
import { Flag } from "../game/Flag";
import type { RoundProps } from "../game/GamePage";
import type { ContinentFilter } from "../game/gameSettings";
import { MAX_GUESSES } from "../game/useGuesses";
import { useRoundEnd } from "../game/useRoundEnd";
import { getRemainingPoints, WRONG_GUESS_COST } from "../game/utils/scoreUtil";
import { isLocationHit } from "./utils/locationScoreUtil";

/** Distances are a hint, and the map's coastlines are rough, so more precision than this would be false. */
const DISTANCE_ROUNDING_KM = 10;

type LocationRoundProps = RoundProps & {
  /** Kept by the game rather than the round, so the zoom carries over to the next country. */
  viewport?: MapViewport;
  onViewportChange?: Dispatch<SetStateAction<MapViewport>>;
  continent?: ContinentFilter;
  /** The answer to the round before, fading away on the map. */
  fadingAnswer?: FadingAnswer;
  /** Called when the round is over, before the next round starts. */
  onLeave?: (answer: FadingAnswer) => void;
};

export const LocationRound = ({
  country,
  onFinish,
  onNext,
  viewport,
  onViewportChange,
  continent = "all",
  fadingAnswer,
  onLeave,
}: LocationRoundProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.locationGuesser;
  const toastManager = Toast.useToastManager();
  const { solve, fail } = useRoundEnd({ onFinish, onNext });
  const [misses, setMisses] = useState<GeoPoint[]>([]);
  const points = getRemainingPoints(misses.length * WRONG_GUESS_COST);
  const countryName = country.names[language];
  const formatKm = (distanceKm: number): string =>
    new Intl.NumberFormat(language).format(Math.round(distanceKm / DISTANCE_ROUNDING_KM) * DISTANCE_ROUNDING_KM);

  // The answer stays lit on the map for as long as the toast shows.
  const failRound = (message: string): void => {
    onLeave?.({ country, isFound: false });
    fail(message);
  };

  const handleSelectPoint = (point: GeoPoint): void => {
    const distance = getDistanceToCountry(point, country);
    if (isLocationHit(distance.distanceKm, isSmallCountry(country))) {
      onLeave?.({ country, isFound: true });
      solve(texts.spotOn(countryName), points);
      return;
    }
    const nextMisses = [...misses, point];
    setMisses(nextMisses);
    if (nextMisses.length >= MAX_GUESSES) {
      failRound(texts.outOfGuesses(countryName));
      return;
    }
    const { projection } = getContinentMap(continent);
    const { direction, isOverEdge } = getMapDirection(point, distance.nearestPoint, projection.centreLongitude);
    const describeMiss = isOverEdge ? texts.missOverEdge : texts.missDirection;
    toastManager.add({
      type: "error",
      title: `${COMPASS_ARROWS[direction]} ${describeMiss(formatKm(distance.distanceKm), messages.game.directions[direction])}`,
    });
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
      <MapView
        label={texts.mapLabel}
        misses={misses}
        onSelectPoint={handleSelectPoint}
        isZoomable
        viewport={viewport}
        onViewportChange={onViewportChange}
        continent={continent}
        fadingAnswer={fadingAnswer}
        fadeMs={TOAST_TIMEOUT_MS}
      />
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-2">
        <p className="text-small text-muted">
          {messages.game.guessesLeft(MAX_GUESSES - misses.length)} · {messages.game.roundPoints(points)} ·{" "}
          {texts.mapHint}
        </p>
        <Button variant="secondary" onClick={() => failRound(texts.skipped(countryName))}>
          {messages.game.skip}
        </Button>
      </div>
    </>
  );
};
