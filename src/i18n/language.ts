export const LANGUAGES = ["en", "nl"] as const;

export type Language = (typeof LANGUAGES)[number];

/** A text in every language the site supports. */
export type Translated = Record<Language, string>;

const STORAGE_KEY = "language";
const DEFAULT_LANGUAGE: Language = "en";

const isLanguage = (value: unknown): value is Language => LANGUAGES.some((language) => language === value);

/** The visitor's earlier choice, or else the first browser language the site supports. */
export const detectLanguage = (): Language => {
  const savedLanguage = localStorage.getItem(STORAGE_KEY);
  if (isLanguage(savedLanguage)) {
    return savedLanguage;
  }
  const browserLanguage = navigator.languages
    .map((locale) => locale.split("-")[0])
    .find((language) => isLanguage(language));
  return isLanguage(browserLanguage) ? browserLanguage : DEFAULT_LANGUAGE;
};

export const saveLanguage = (language: Language): void => localStorage.setItem(STORAGE_KEY, language);
