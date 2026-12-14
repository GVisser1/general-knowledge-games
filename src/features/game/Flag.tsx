import clsx from "clsx";
import { useState } from "react";
import { useLanguage } from "../../i18n/languageContext";
import { FullViewDialog } from "../../shared/FullViewDialog";
import { ExpandIcon } from "../../shared/icons";
import type { Country } from "../countries/countries";
import { getFlagUrl } from "../countries/countryUtil";

type FlagSize = "medium" | "large";

type FlagProps = {
  country: Country;
  size?: FlagSize;
};

const SIZE_CLASS_NAMES: Record<FlagSize, string> = {
  medium: "max-w-sm",
  large: "max-w-xl",
};

/** A country's flag, which opens as large as the screen allows when clicked. */
export const Flag = ({ country, size = "medium" }: FlagProps): React.JSX.Element => {
  const { language, messages } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const alt = messages.game.flagOfAlt(country.names[language]);
  const flagUrl = getFlagUrl(country);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsExpanded(true)}
        title={messages.game.viewLarger}
        className={clsx("group relative w-full cursor-zoom-in", SIZE_CLASS_NAMES[size])}
      >
        <img src={flagUrl} alt={alt} className="block aspect-4/3 w-full rounded-lg border object-cover shadow-md" />
        <span className="absolute top-2 right-2 rounded-md border bg-surface p-1.5 opacity-0 shadow-sm transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <ExpandIcon />
        </span>
      </button>
      <FullViewDialog isOpen={isExpanded} onOpenChange={setIsExpanded} title={alt} closeLabel={messages.game.close}>
        <img src={flagUrl} alt={alt} className="max-h-[85vh] w-full rounded-lg object-contain" />
      </FullViewDialog>
    </>
  );
};
