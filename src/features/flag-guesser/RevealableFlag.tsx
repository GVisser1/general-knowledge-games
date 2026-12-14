import { random } from "lodash-es";
import type { MouseEvent } from "react";
import { useId } from "react";
import { useLanguage } from "../../i18n/languageContext";
import type { Country } from "../countries/countries";
import { getFlagUrl } from "../countries/countryUtil";
import type { FlagPoint } from "./utils/revealUtil";
import { FLAG_HEIGHT, FLAG_WIDTH, getNextRevealCost, getRevealRadius, isFlagFullyRevealed } from "./utils/revealUtil";

type RevealableFlagProps = {
  country: Country;
  /** Where the player clicked, one per reveal so far. */
  reveals: FlagPoint[];
  onReveal: (point: FlagPoint) => void;
};

/** Pressing the button with the keyboard gives no click position, so uncover a random spot instead. */
const getRandomPoint = (): FlagPoint => ({ x: random(0, FLAG_WIDTH), y: random(0, FLAG_HEIGHT) });

export const RevealableFlag = ({ country, reveals, onReveal }: RevealableFlagProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const maskId = useId();
  const isFullyRevealed = isFlagFullyRevealed(reveals.length);

  const handleClick = (event: MouseEvent<HTMLButtonElement>): void => {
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

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isFullyRevealed}
      aria-label={
        isFullyRevealed
          ? messages.game.flagOfAlt(country.names[language])
          : messages.flagGuesser.revealButtonLabel(getNextRevealCost(reveals.length))
      }
      className="aspect-4/3 w-full max-w-xl cursor-pointer overflow-hidden rounded-lg border shadow-md disabled:cursor-default"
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
          mask={isFullyRevealed ? undefined : `url(#${maskId})`}
        />
      </svg>
    </button>
  );
};
