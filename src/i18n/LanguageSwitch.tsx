import clsx from "clsx";
import { LANGUAGES } from "./language";
import { useLanguage } from "./languageContext";

export const LanguageSwitch = (): React.JSX.Element => {
  const { language: currentLanguage, messages, changeLanguage } = useLanguage();

  return (
    <div role="group" aria-label={messages.languageSwitchLabel} className="flex rounded-lg border p-0.5">
      {LANGUAGES.map((language) => (
        <button
          key={language}
          type="button"
          lang={language}
          aria-pressed={language === currentLanguage}
          onClick={() => changeLanguage(language)}
          className={clsx(
            "cursor-pointer rounded-md px-2 py-0.5 text-small font-medium uppercase",
            language === currentLanguage ? "bg-accent text-on-accent" : "text-muted hover:text-foreground",
          )}
        >
          {language}
        </button>
      ))}
    </div>
  );
};
