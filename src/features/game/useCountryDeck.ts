import { first, last, shuffle } from "lodash-es";
import { useState } from "react";
import type { Country } from "../countries/countries";

type CountryDeck = {
  country: Country;
  /** Different every round, even when a small deck brings up the same country again. */
  roundKey: number;
  goToNextCountry: () => void;
};

/** A new shuffle that doesn't start with the country the last one ended with, unless there's only one country. */
const reshuffle = (countries: Country[], previous: Country | undefined): Country[] => {
  const deck = shuffle(countries);
  if (deck.length > 1 && first(deck) === previous) {
    return [...deck.slice(1), deck[0]];
  }
  return deck;
};

/** Every country comes up once, in a shuffled order, before the deck is reshuffled. */
export const useCountryDeck = (countries: Country[]): CountryDeck => {
  const [deck, setDeck] = useState(() => shuffle(countries));
  const [position, setPosition] = useState(0);
  const [roundKey, setRoundKey] = useState(0);

  const goToNextCountry = (): void => {
    setRoundKey(roundKey + 1);
    if (position + 1 < deck.length) {
      setPosition(position + 1);
      return;
    }
    setDeck(reshuffle(countries, last(deck)));
    setPosition(0);
  };

  return { country: deck[position], roundKey, goToNextCountry };
};
