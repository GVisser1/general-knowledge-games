import type { Continent } from "../features/countries/countries";
import type { CompassDirection } from "../features/countries/geoUtil";
import type { FlagDifficulty } from "../features/flag-guesser/utils/flagRules";
import type { FlagHint } from "../features/flag-guesser/utils/hintUtil";
import type { Language } from "./language";

type GameTexts = {
  title: string;
  description: string;
  intro: string;
};

export type Messages = {
  siteTitle: string;
  homeIntro: string;
  languageSwitchLabel: string;
  notFound: string;
  game: {
    score: string;
    rounds: string;
    bestScore: string;
    startOver: string;
    roundsPlayed: (played: number, total: number) => string;
    finishedTitle: string;
    finishedSummary: (count: number) => string;
    finalScore: (score: string, maxScore: string) => string;
    newBestScore: string;
    playAgain: string;
    skip: string;
    noMatches: string;
    wrongGuessesLabel: string;
    guessesLeft: (count: number) => string;
    roundPoints: (points: number) => string;
    pointsEarned: (points: number) => string;
    correct: (answer: string) => string;
    skipped: (answer: string) => string;
    outOfGuesses: (answer: string) => string;
    capitalLabel: (count: number) => string;
    mapLabel: (country: string) => string;
    flagOfAlt: (country: string) => string;
    viewLarger: string;
    close: string;
    zoomIn: string;
    zoomOut: string;
    resetZoom: string;
    continents: Record<Continent, string>;
    directions: Record<CompassDirection, string>;
    settingsLabel: string;
    difficultyLabel: string;
    difficulties: Record<FlagDifficulty, string>;
    continentLabel: string;
    allContinents: string;
    noCountries: string;
  };
  flagGuesser: GameTexts & {
    countryLabel: string;
    countryPlaceholder: string;
    revealHint: string;
    nextRevealCost: (cost: number, revealsLeft: number) => string;
    revealButtonLabel: (cost: number) => string;
    fullyRevealed: string;
    noRevealsLeft: string;
    hiddenFlagAlt: string;
    hintsLabel: string;
    hintNames: Record<FlagHint, string>;
    buyHint: (hint: string, cost: number) => string;
    noNeighbours: string;
    moreNeighbours: (names: string, count: number) => string;
    /** Where the answer lies from a wrong guess; the direction is one of `game.directions`. */
    answerDirection: (distanceKm: string, direction: string) => string;
  };
  capitalGuesser: GameTexts & {
    capitalLabel: (country: string) => string;
    capitalPlaceholder: string;
  };
  locationGuesser: GameTexts & {
    question: (country: string) => string;
    mapLabel: string;
    spotOn: (country: string) => string;
    /** The country was in the question, so these point to where it lights up instead of naming the answer. */
    skipped: (country: string) => string;
    outOfGuesses: (country: string) => string;
    /** Where the country lies from a missed click; the direction is one of `game.directions`. */
    missDirection: (distanceKm: string, direction: string) => string;
    /** The same when the short way there goes over the edge of the map, so the distance doesn't match the direction. */
    missOverEdge: (distanceKm: string, direction: string) => string;
    mapHint: string;
  };
};

export const MESSAGES: Record<Language, Messages> = {
  en: {
    siteTitle: "General Knowledge Games",
    homeIntro: "Pick a game and test what you know.",
    languageSwitchLabel: "Language",
    notFound: "This page doesn't exist.",
    game: {
      score: "Score",
      rounds: "Rounds",
      bestScore: "Best",
      startOver: "Start over",
      roundsPlayed: (played, total) => `${played} of ${total} countries played`,
      finishedTitle: "All done!",
      finishedSummary: (count) => (count === 1 ? "You've had the only country." : `You've had all ${count} countries.`),
      finalScore: (score, maxScore) => `${score} of ${maxScore} points`,
      newBestScore: "A new best score!",
      playAgain: "Play again",
      skip: "Skip",
      noMatches: "No matches",
      wrongGuessesLabel: "Wrong guesses",
      guessesLeft: (count) => (count === 1 ? "1 guess left" : `${count} guesses left`),
      roundPoints: (points) => `worth ${points} points`,
      pointsEarned: (points) => `+${points}`,
      correct: (answer) => `Correct, it's ${answer}!`,
      skipped: (answer) => `Skipped: it's ${answer}.`,
      outOfGuesses: (answer) => `Out of guesses: it's ${answer}.`,
      capitalLabel: (count) => (count === 1 ? "Capital" : "Capitals"),
      mapLabel: (country) => `World map with ${country} highlighted`,
      flagOfAlt: (country) => `Flag of ${country}`,
      viewLarger: "View larger",
      close: "Close",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset the view",
      continents: {
        africa: "Africa",
        asia: "Asia",
        europe: "Europe",
        northAmerica: "North America",
        southAmerica: "South America",
        oceania: "Oceania",
      },
      directions: {
        north: "north",
        northEast: "north-east",
        east: "east",
        southEast: "south-east",
        south: "south",
        southWest: "south-west",
        west: "west",
        northWest: "north-west",
      },
      settingsLabel: "Settings",
      difficultyLabel: "Difficulty",
      difficulties: { easy: "Easy", normal: "Normal", hard: "Hard" },
      continentLabel: "Continent",
      allContinents: "Whole world",
      noCountries: "No countries for this choice.",
    },
    flagGuesser: {
      title: "Flag guesser",
      description:
        "Uncover a hidden flag bit by bit and name the country. The less you need to see, the more you score.",
      intro: "Click the flag to uncover part of it, then guess the country.",
      countryLabel: "Country",
      countryPlaceholder: "Start typing a country…",
      revealHint: "Click the flag to uncover part of it. The first time is free.",
      nextRevealCost: (cost, revealsLeft) => `Uncovering more costs ${cost} points · ${revealsLeft} left`,
      revealButtonLabel: (cost) =>
        cost === 0 ? "Uncover part of the flag, free" : `Uncover more of the flag, ${cost} points`,
      fullyRevealed: "The whole flag is uncovered.",
      noRevealsLeft: "No more reveals on this difficulty.",
      hiddenFlagAlt: "The flag to guess",
      hintsLabel: "Hints",
      hintNames: { continent: "Continent", neighbours: "Neighbours", firstLetter: "First letter" },
      buyHint: (hint, cost) => `${hint} · ${cost} points`,
      noNeighbours: "None, it has no land borders",
      moreNeighbours: (names, count) => `${names} and ${count} more`,
      answerDirection: (distanceKm, direction) => `The answer is ${distanceKm} km to the ${direction}`,
    },
    capitalGuesser: {
      title: "Capital guesser",
      description: "See a country, its flag and where it is, and name its capital.",
      intro: "What's the capital of this country?",
      capitalLabel: (country) => `Capital of ${country}`,
      capitalPlaceholder: "Start typing a capital…",
    },
    locationGuesser: {
      title: "Location guesser",
      description:
        "See a country's name and flag, and point it out on the world map. A miss tells you which way to look.",
      intro: "Click on the map where the country is.",
      question: (country) => `Where is ${country}?`,
      mapLabel: "World map, click where the country is",
      spotOn: (country) => `Spot on, that's ${country}!`,
      skipped: (country) => `Skipped: the map shows ${country}.`,
      outOfGuesses: (country) => `Out of guesses: the map shows ${country}.`,
      missDirection: (distanceKm, direction) => `${distanceKm} km off, it lies to the ${direction}`,
      missOverEdge: (distanceKm, direction) =>
        `${distanceKm} km off over the edge of the map, so look to the ${direction}`,
      mapHint: "Scroll or pinch to zoom, drag to move the map.",
    },
  },
  nl: {
    siteTitle: "Algemene kennis",
    homeIntro: "Kies een spel en test wat je weet.",
    languageSwitchLabel: "Taal",
    notFound: "Deze pagina bestaat niet.",
    game: {
      score: "Score",
      rounds: "Rondes",
      bestScore: "Record",
      startOver: "Opnieuw beginnen",
      roundsPlayed: (played, total) => `${played} van ${total} landen gespeeld`,
      finishedTitle: "Klaar!",
      finishedSummary: (count) =>
        count === 1 ? "Je hebt het enige land gehad." : `Je hebt alle ${count} landen gehad.`,
      finalScore: (score, maxScore) => `${score} van de ${maxScore} punten`,
      newBestScore: "Een nieuw record!",
      playAgain: "Opnieuw spelen",
      skip: "Overslaan",
      noMatches: "Niets gevonden",
      wrongGuessesLabel: "Foute antwoorden",
      guessesLeft: (count) => (count === 1 ? "Nog 1 poging" : `Nog ${count} pogingen`),
      roundPoints: (points) => `${points} punten te verdienen`,
      pointsEarned: (points) => `+${points}`,
      correct: (answer) => `Goed, het is ${answer}!`,
      skipped: (answer) => `Overgeslagen: het is ${answer}.`,
      outOfGuesses: (answer) => `Geen pogingen meer: het is ${answer}.`,
      capitalLabel: (count) => (count === 1 ? "Hoofdstad" : "Hoofdsteden"),
      mapLabel: (country) => `Wereldkaart met ${country} gemarkeerd`,
      flagOfAlt: (country) => `Vlag van ${country}`,
      viewLarger: "Groter bekijken",
      close: "Sluiten",
      zoomIn: "Inzoomen",
      zoomOut: "Uitzoomen",
      resetZoom: "Herstel de weergave",
      continents: {
        africa: "Afrika",
        asia: "Azië",
        europe: "Europa",
        northAmerica: "Noord-Amerika",
        southAmerica: "Zuid-Amerika",
        oceania: "Oceanië",
      },
      directions: {
        north: "noorden",
        northEast: "noordoosten",
        east: "oosten",
        southEast: "zuidoosten",
        south: "zuiden",
        southWest: "zuidwesten",
        west: "westen",
        northWest: "noordwesten",
      },
      settingsLabel: "Instellingen",
      difficultyLabel: "Moeilijkheid",
      difficulties: { easy: "Makkelijk", normal: "Normaal", hard: "Moeilijk" },
      continentLabel: "Werelddeel",
      allContinents: "Hele wereld",
      noCountries: "Geen landen voor deze keuze.",
    },
    flagGuesser: {
      title: "Vlaggen raden",
      description:
        "Onthul een verborgen vlag stukje bij beetje en raad het land. Hoe minder je nodig hebt, hoe meer punten.",
      intro: "Klik op de vlag om een deel te onthullen, en raad dan het land.",
      countryLabel: "Land",
      countryPlaceholder: "Typ een land…",
      revealHint: "Klik op de vlag om een deel te onthullen. De eerste keer is gratis.",
      nextRevealCost: (cost, revealsLeft) => `Meer onthullen kost ${cost} punten · nog ${revealsLeft} keer`,
      revealButtonLabel: (cost) =>
        cost === 0 ? "Onthul een deel van de vlag, gratis" : `Onthul meer van de vlag, ${cost} punten`,
      fullyRevealed: "De hele vlag is onthuld.",
      noRevealsLeft: "Op deze moeilijkheid kun je niet meer onthullen.",
      hiddenFlagAlt: "De vlag om te raden",
      hintsLabel: "Hints",
      hintNames: { continent: "Werelddeel", neighbours: "Buurlanden", firstLetter: "Eerste letter" },
      buyHint: (hint, cost) => `${hint} · ${cost} punten`,
      noNeighbours: "Geen, het heeft geen landgrenzen",
      moreNeighbours: (names, count) => `${names} en nog ${count}`,
      answerDirection: (distanceKm, direction) => `Het antwoord ligt ${distanceKm} km naar het ${direction}`,
    },
    capitalGuesser: {
      title: "Hoofdsteden raden",
      description: "Zie een land, de vlag en waar het ligt, en raad de hoofdstad.",
      intro: "Wat is de hoofdstad van dit land?",
      capitalLabel: (country) => `Hoofdstad van ${country}`,
      capitalPlaceholder: "Typ een hoofdstad…",
    },
    locationGuesser: {
      title: "Landen aanwijzen",
      description:
        "Zie de naam en vlag van een land, en wijs het aan op de wereldkaart. Bij een misser hoor je waar je moet zoeken.",
      intro: "Klik op de kaart waar het land ligt.",
      question: (country) => `Waar ligt ${country}?`,
      mapLabel: "Wereldkaart, klik waar het land ligt",
      spotOn: (country) => `Precies goed, dat is ${country}!`,
      skipped: (country) => `Overgeslagen: de kaart toont ${country}.`,
      outOfGuesses: (country) => `Geen pogingen meer: de kaart toont ${country}.`,
      missDirection: (distanceKm, direction) => `${distanceKm} km ernaast, het ligt naar het ${direction}`,
      missOverEdge: (distanceKm, direction) =>
        `${distanceKm} km ernaast over de rand van de kaart, dus zoek naar het ${direction}`,
      mapHint: "Scroll of knijp om te zoomen, sleep om de kaart te verschuiven.",
    },
  },
};
