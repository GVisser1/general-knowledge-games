import { isEmpty, sampleSize } from "lodash-es";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import type { Country } from "../countries/countries";
import { COUNTRIES } from "../countries/countries";
import type { FlagHint } from "./utils/hintUtil";

/** Countries like Russia and China have over a dozen; a few, and how many more, is hint enough and fits on a line. */
const MAX_SHOWN_NEIGHBOURS = 3;

type HintPanelProps = {
  country: Country;
  /** The hints on offer, in order. */
  hints: FlagHint[];
  costs: Record<FlagHint, number>;
  boughtHints: FlagHint[];
  onBuy: (hint: FlagHint) => void;
};

/** Hints to buy with points, each shown in place of its button once bought, in a box of the same size. */
export const HintPanel = ({ country, hints, costs, boughtHints, onBuy }: HintPanelProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.flagGuesser;
  // Picked once, by code, so the same ones stay while the round lasts, in either language.
  const [shownNeighbours] = useState(() => sampleSize(country.neighbours, MAX_SHOWN_NEIGHBOURS));

  const getHintValue = (hint: FlagHint): string => {
    switch (hint) {
      case "continent":
        return messages.game.continents[country.continent];
      case "neighbours": {
        if (isEmpty(country.neighbours)) {
          return texts.noNeighbours;
        }
        const names = COUNTRIES.filter((candidate) => shownNeighbours.includes(candidate.code))
          .map((neighbour) => neighbour.names[language])
          .toSorted((first, second) => first.localeCompare(second, language))
          .join(", ");
        const hiddenCount = country.neighbours.length - shownNeighbours.length;
        return hiddenCount > 0 ? texts.moreNeighbours(names, hiddenCount) : names;
      }
      case "firstLetter":
        return country.names[language].charAt(0);
    }
  };

  return (
    <section aria-label={texts.hintsLabel} className="flex flex-wrap items-center gap-2">
      <h3 className="text-small text-muted">{texts.hintsLabel}:</h3>
      {hints.map((hint) =>
        boughtHints.includes(hint) ? (
          <p key={hint} className="rounded-lg border bg-surface px-4 py-2 text-small">
            <span className="text-muted">{texts.hintNames[hint]}:</span>{" "}
            <span className="font-medium">{getHintValue(hint)}</span>
          </p>
        ) : (
          <Button key={hint} variant="secondary" onClick={() => onBuy(hint)} className="text-small">
            {texts.buyHint(texts.hintNames[hint], costs[hint])}
          </Button>
        ),
      )}
    </section>
  );
};
