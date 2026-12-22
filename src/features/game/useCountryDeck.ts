import { shuffle } from "lodash-es";
import { useState } from "react";
import type { Country } from "../countries/countries";

type CountryDeck = {
  /** None once every country has come up. */
  country: Country | undefined;
  /** How many countries have come up before this one. */
  position: number;
  goToNextCountry: () => void;
};

/** Every country comes up once, in a shuffled order; a new game is a new deck. */
export const useCountryDeck = (countries: Country[]): CountryDeck => {
  const [deck] = useState(() => shuffle(countries));
  const [position, setPosition] = useState(0);

  return { country: deck.at(position), position, goToNextCountry: () => setPosition(position + 1) };
};
