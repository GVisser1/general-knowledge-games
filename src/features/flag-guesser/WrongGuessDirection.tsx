import { useLanguage } from "../../i18n/languageContext";
import type { Country } from "../countries/countries";
import type { CompassDirection } from "../countries/geoUtil";
import { getCompassDirection, getDistanceKm } from "../countries/geoUtil";

type WrongGuessDirectionProps = {
  guess: Country;
  answer: Country;
};

const ARROWS: Record<CompassDirection, string> = {
  north: "↑",
  northEast: "↗",
  east: "→",
  southEast: "↘",
  south: "↓",
  southWest: "↙",
  west: "←",
  northWest: "↖",
};
/** The countries' locations are only rough middles, so more precision than this would be false. */
const DISTANCE_ROUNDING_KM = 10;

/** How far and which way the answer lies from a wrongly guessed country. */
export const WrongGuessDirection = ({ guess, answer }: WrongGuessDirectionProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const distanceKm =
    Math.round(getDistanceKm(guess.location, answer.location) / DISTANCE_ROUNDING_KM) * DISTANCE_ROUNDING_KM;
  const direction = getCompassDirection(guess.location, answer.location);
  const description = messages.flagGuesser.answerDirection(
    new Intl.NumberFormat(language).format(distanceKm),
    messages.flagGuesser.directions[direction],
  );

  return (
    <span title={description}>
      <span aria-hidden>
        {new Intl.NumberFormat(language).format(distanceKm)} km {ARROWS[direction]}
      </span>
      <span className="sr-only">{description}</span>
    </span>
  );
};
