import { createContext, useContext } from "react";
import type { Language } from "./language";
import type { Messages } from "./messages";

export type LanguageContextValue = {
  language: Language;
  messages: Messages;
  changeLanguage: (language: Language) => void;
};

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export const useLanguage = (): LanguageContextValue => {
  const value = useContext(LanguageContext);
  if (value === null) {
    throw new Error("useLanguage needs a LanguageProvider around it");
  }
  return value;
};
