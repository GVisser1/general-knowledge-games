import clsx from "clsx";
import { random } from "lodash-es";
import type { MouseEvent } from "react";
import { useId, useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { ExpandIcon } from "../../shared/icons";
import type { Country } from "../countries/countries";
import { getFlagUrl } from "../countries/countryUtil";
import { FlagDialog } from "../game/FlagDialog";
import type { FlagRules } from "./utils/flagRules";
import type { FlagPoint } from "./utils/revealUtil";
import {
  canRevealMore,
  FLAG_HEIGHT,
  FLAG_WIDTH,
  getNextRevealCost,
  getRevealRadius,
  isFlagFullyRevealed,
} from "./utils/revealUtil";

type RevealableFlagProps = {
  country: Country;
  rules: FlagRules;
  /** Where the player clicked, one per reveal so far. */
  reveals: FlagPoint[];
  onReveal: (point: FlagPoint) => void;
};

/** Pressing the button with the keyboard gives no click position, so uncover a random spot instead. */
const getRandomPoint = (): FlagPoint => ({ x: random(0, FLAG_WIDTH), y: random(0, FLAG_HEIGHT) });

export const RevealableFlag = ({ country, rules, reveals, onReveal }: RevealableFlagProps): React.JSX.Element => {
  const { messages } = useLanguage();
  const maskId = useId();
  const isFullyRevealed = isFlagFullyRevealed(reveals.length);
  const canReveal = canRevealMore(reveals.length, rules);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
    if (isFullyRevealed) {
      setIsExpanded(true);
      return;
    }
    if (!canReveal) {
      return;
    }
    // `detail` counts mouse clicks; it's 0 when the keyboard pressed the button.
    if (event.detail === 0) {
      onReveal(getRandomPoint());
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    onReveal({
      x: ((event.clientX - bounds.left) / bounds.width) * FLAG_WIDTH,
      y: ((event.clientY - bounds.top) / bounds.height) * FLAG_HEIGHT,
    });
  };

  const getLabel = (): string => {
    if (isFullyRevealed) {
      return messages.game.viewLarger;
    }
    if (!canReveal) {
      return messages.flagGuesser.noRevealsLeft;
    }
    return messages.flagGuesser.revealButtonLabel(getNextRevealCost(reveals.length, rules));
  };

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        // Not "Flag of …": that would give the answer away to anyone using a screen reader.
        aria-label={getLabel()}
        aria-disabled={!isFullyRevealed && !canReveal}
        className={clsx(
          "group relative aspect-4/3 w-full max-w-xl overflow-hidden rounded-lg border shadow-md",
          isFullyRevealed && "cursor-zoom-in",
          canReveal && "cursor-pointer",
        )}
      >
        <svg viewBox={`0 0 ${FLAG_WIDTH} ${FLAG_HEIGHT}`} aria-hidden className="block size-full">
          <defs>
            <mask id={maskId}>
              {reveals.map((reveal, index) => (
                <circle key={index} cx={reveal.x} cy={reveal.y} r={getRevealRadius(index)} fill="white" />
              ))}
            </mask>
          </defs>
          <rect width={FLAG_WIDTH} height={FLAG_HEIGHT} className="fill-surface-raised" />
          <text
            x={FLAG_WIDTH / 2}
            y={FLAG_HEIGHT / 2}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-muted font-heading text-[96px]"
          >
            ?
          </text>
          <image
            href={getFlagUrl(country)}
            width={FLAG_WIDTH}
            height={FLAG_HEIGHT}
            preserveAspectRatio="xMidYMid slice"
            mask={`url(#${maskId})`}
          />
        </svg>
        {isFullyRevealed && (
          <span className="absolute top-2 right-2 rounded-md border bg-surface p-1.5 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            <ExpandIcon />
          </span>
        )}
      </button>
      <FlagDialog
        country={country}
        alt={messages.flagGuesser.hiddenFlagAlt}
        isOpen={isExpanded}
        onOpenChange={setIsExpanded}
      />
    </>
  );
};
