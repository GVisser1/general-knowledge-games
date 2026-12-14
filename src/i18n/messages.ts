import type { Language } from "./language";

export type Messages = {
  siteTitle: string;
  homeIntro: string;
  languageSwitchLabel: string;
  notFound: string;
  flagQuiz: {
    title: string;
    description: string;
    intro: string;
    countryLabel: string;
    countryPlaceholder: string;
    capitalLabel: (country: string) => string;
    capitalPlaceholder: string;
    noMatches: string;
    correct: (answer: string) => string;
    incorrect: (guess: string, answer: string) => string;
    nextFlag: string;
    streak: string;
    bestStreak: string;
    flagToGuessAlt: string;
    flagOfAlt: (country: string) => string;
    mapLabel: (country: string) => string;
  };
};

export const MESSAGES: Record<Language, Messages> = {
  en: {
    siteTitle: "General Knowledge Games",
    homeIntro: "Pick a game and test what you know.",
    languageSwitchLabel: "Language",
    notFound: "This page doesn't exist.",
    flagQuiz: {
      title: "Flags & capitals",
      description: "Name the country behind the flag, then its capital. How long can you keep your streak going?",
      intro: "Which country is this, and what's its capital?",
      countryLabel: "Country",
      countryPlaceholder: "Start typing a country…",
      capitalLabel: (country) => `Capital of ${country}`,
      capitalPlaceholder: "Start typing a capital…",
      noMatches: "No matches",
      correct: (answer) => `Correct, it's ${answer}!`,
      incorrect: (guess, answer) => `Not ${guess}: it's ${answer}.`,
      nextFlag: "Next flag",
      streak: "Streak",
      bestStreak: "Best",
      flagToGuessAlt: "The flag to guess",
      flagOfAlt: (country) => `Flag of ${country}`,
      mapLabel: (country) => `World map with ${country} highlighted`,
    },
  },
  nl: {
    siteTitle: "Algemene kennis",
    homeIntro: "Kies een spel en test wat je weet.",
    languageSwitchLabel: "Taal",
    notFound: "Deze pagina bestaat niet.",
    flagQuiz: {
      title: "Vlaggen & hoofdsteden",
      description: "Raad het land bij de vlag, en daarna de hoofdstad. Hoe lang houd jij je reeks vol?",
      intro: "Welk land is dit, en wat is de hoofdstad?",
      countryLabel: "Land",
      countryPlaceholder: "Typ een land…",
      capitalLabel: (country) => `Hoofdstad van ${country}`,
      capitalPlaceholder: "Typ een hoofdstad…",
      noMatches: "Niets gevonden",
      correct: (answer) => `Goed, het is ${answer}!`,
      incorrect: (guess, answer) => `Niet ${guess}: het is ${answer}.`,
      nextFlag: "Volgende vlag",
      streak: "Reeks",
      bestStreak: "Record",
      flagToGuessAlt: "De vlag om te raden",
      flagOfAlt: (country) => `Vlag van ${country}`,
      mapLabel: (country) => `Wereldkaart met ${country} gemarkeerd`,
    },
  },
};
