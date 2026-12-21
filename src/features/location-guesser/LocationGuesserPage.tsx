import { useSearch } from "@tanstack/react-router";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { getContinentMap } from "../countries/continentMaps";
import { COUNTRIES } from "../countries/countries";
import { GamePage } from "../game/GamePage";
import { getContinentFilter } from "../game/gameSettings";
import { LocationRound } from "./LocationRound";

export const LocationGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  const continent = getContinentFilter(useSearch({ strict: false }));
  const continentMap = getContinentMap(continent);
  const [viewport, setViewport] = useState(continentMap.viewport);
  const [viewportContinent, setViewportContinent] = useState(continent);

  // Another continent starts the map over on that continent, whatever the player had zoomed to.
  if (viewportContinent !== continent) {
    setViewportContinent(continent);
    setViewport(continentMap.viewport);
  }

  return (
    <GamePage
      gameId="location-guesser"
      title={messages.locationGuesser.title}
      intro={messages.locationGuesser.intro}
      countries={COUNTRIES}
      renderRound={(roundProps) => (
        <LocationRound
          {...roundProps}
          viewport={viewport}
          onViewportChange={setViewport}
          homeViewport={continentMap.viewport}
          projection={continentMap.projection}
        />
      )}
    />
  );
};
