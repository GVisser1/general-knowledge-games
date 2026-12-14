import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Language } from "./language";
import { detectLanguage, saveLanguage } from "./language";
import { LanguageContext } from "./languageContext";
import { MESSAGES } from "./messages";

type LanguageProviderProps = {
  children: ReactNode;
};

export const LanguageProvider = ({ children }: LanguageProviderProps): React.JSX.Element => {
  const [language, setLanguage] = useState(detectLanguage);

  // Screen readers and the browser's spell checking and hyphenation follow the page's language.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const changeLanguage = (nextLanguage: Language): void => {
    setLanguage(nextLanguage);
    saveLanguage(nextLanguage);
  };

  return (
    <LanguageContext value={{ language, messages: MESSAGES[language], changeLanguage }}>{children}</LanguageContext>
  );
};
