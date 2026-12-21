import { isEmpty } from "lodash-es";
import { useLanguage } from "../../i18n/languageContext";
import { Button } from "../../shared/Button";
import type { Country } from "../countries/countries";
import { COUNTRIES } from "../countries/countries";
import type { FlagHint } from "./utils/hintUtil";
import { FLAG_HINTS, HINT_COSTS } from "./utils/hintUtil";

type HintPanelProps = {
  country: Country;
  boughtHints: FlagHint[];
  onBuy: (hint: FlagHint) => void;
};

/** Hints to buy with points, each shown in place of its button once bought, in a box of the same size. */
export const HintPanel = ({ country, boughtHints, onBuy }: HintPanelProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const texts = messages.flagGuesser;

  const getHintValue = (hint: FlagHint): string => {
    switch (hint) {
      case "continent":
        return texts.continents[country.continent];
      case "neighbours": {
        if (isEmpty(country.neighbours)) {
          return texts.noNeighbours;
        }
        return COUNTRIES.filter((candidate) => country.neighbours.includes(candidate.code))
          .map((neighbour) => neighbour.names[language])
          .toSorted((first, second) => first.localeCompare(second, language))
          .join(", ");
      }
      case "firstLetter":
        return country.names[language].charAt(0);
    }
  };

  return (
    <section aria-label={texts.hintsLabel} className="flex flex-wrap items-center gap-2">
      <h3 className="text-small text-muted">{texts.hintsLabel}:</h3>
      {FLAG_HINTS.map((hint) =>
        boughtHints.includes(hint) ? (
          <p key={hint} className="rounded-lg border bg-surface px-4 py-2 text-small">
            <span className="text-muted">{texts.hintNames[hint]}:</span>{" "}
            <span className="font-medium">{getHintValue(hint)}</span>
          </p>
        ) : (
          <Button key={hint} variant="secondary" onClick={() => onBuy(hint)} className="text-small">
            {texts.buyHint(texts.hintNames[hint], HINT_COSTS[hint])}
          </Button>
        ),
      )}
    </section>
  );
};
