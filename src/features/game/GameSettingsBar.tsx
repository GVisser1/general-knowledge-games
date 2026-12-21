import { useId } from "react";
import type { ReactNode } from "react";
import { useLanguage } from "../../i18n/languageContext";
import type { ContinentFilter } from "./gameSettings";
import { CONTINENT_FILTERS } from "./gameSettings";

type GameSettingsBarProps = {
  continent: ContinentFilter;
  onContinentChange: (continent: ContinentFilter) => void;
  /** A game's own settings, shown before the shared ones. */
  children?: ReactNode;
};

/** The settings for a game: its own, and which continent its countries come from. */
export const GameSettingsBar = ({
  continent,
  onContinentChange,
  children,
}: GameSettingsBarProps): React.JSX.Element => {
  const { messages } = useLanguage();
  const continentId = useId();

  return (
    <section aria-label={messages.game.settingsLabel} className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {children}
      <div className="flex items-center gap-2">
        <label htmlFor={continentId} className="text-small text-muted">
          {messages.game.continentLabel}
        </label>
        <select
          id={continentId}
          value={continent}
          onChange={(event) => onContinentChange(event.target.value as ContinentFilter)}
          className="cursor-pointer rounded-lg border bg-surface px-3 py-1.5 text-small"
        >
          {CONTINENT_FILTERS.map((option) => (
            <option key={option} value={option}>
              {option === "all" ? messages.game.allContinents : messages.game.continents[option]}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
};
