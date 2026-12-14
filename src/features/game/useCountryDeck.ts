import { shuffle } from "lodash-es";
import { useState } from "react";
import type { Country } from "../countries/countries";

type CountryDeck = {
  country: Country;
  goToNextCountry: () => void;
};

/** Every country comes up once, in a shuffled order, before the deck is reshuffled. */
export const useCountryDeck = (countries: Country[]): CountryDeck => {
  const [deck, setDeck] = useState(() => shuffle(countries));
  const [position, setPosition] = useState(0);

  const goToNextCountry = (): void => {
    if (position + 1 < deck.length) {
      setPosition(position + 1);
      return;
    }
    setDeck(shuffle(countries));
    setPosition(0);
  };

  return { country: deck[position], goToNextCountry };
};
