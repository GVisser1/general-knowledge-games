import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { COUNTRIES } from "../countries/countries";
import { FULL_VIEWPORT } from "../countries/mapViewport";
import { GamePage } from "../game/GamePage";
import { LocationRound } from "./LocationRound";

export const LocationGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  const [viewport, setViewport] = useState(FULL_VIEWPORT);

  return (
    <GamePage
      gameId="location-guesser"
      title={messages.locationGuesser.title}
      intro={messages.locationGuesser.intro}
      countries={COUNTRIES}
      renderRound={(roundProps) => <LocationRound {...roundProps} viewport={viewport} onViewportChange={setViewport} />}
    />
  );
};
