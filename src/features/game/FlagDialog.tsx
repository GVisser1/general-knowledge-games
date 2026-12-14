import { useLanguage } from "../../i18n/languageContext";
import { FullViewDialog } from "../../shared/FullViewDialog";
import type { Country } from "../countries/countries";
import { getFlagUrl } from "../countries/countryUtil";

type FlagDialogProps = {
  country: Country;
  /** Describes the flag; a game that's still asking which country it is shouldn't name it here. */
  alt: string;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

/** A flag as large as the screen allows. */
export const FlagDialog = ({ country, alt, isOpen, onOpenChange }: FlagDialogProps): React.JSX.Element => {
  const { messages } = useLanguage();

  return (
    <FullViewDialog isOpen={isOpen} onOpenChange={onOpenChange} title={alt} closeLabel={messages.game.close}>
      {/* The width that fits both the screen's width and 85% of its height at the flag's 4:3 ratio, so the image has
          no empty space around the flag. */}
      <img
        src={getFlagUrl(country)}
        alt={alt}
        className="block aspect-4/3 w-[min(94vw,calc(85vh*4/3))] rounded-lg object-cover"
      />
    </FullViewDialog>
  );
};
