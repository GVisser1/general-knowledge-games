# General Knowledge Games

Small quiz games to test your general knowledge, built with React, TypeScript, TanStack Router, Base UI and Tailwind on
the [Vite+](https://viteplus.dev) toolchain.

## Games

A game has a round for every country, in a shuffled order, and ends once they've all come up. A round is worth up to
100 points, and the end of the game shows your total out of the most you could have scored. Each game keeps its own
best total on this device.

Every game can keep to one continent. The flag guesser also has a difficulty, which sets what reveals, hints and wrong
guesses cost; **Hard** also stops after six reveals, so the whole flag only shows once the round is over. Both choices
are part of the address, so a link shares them, and each combination keeps its own best total.

- **Flag guesser** (`/flags`): the flag is hidden. On Normal, click it up to ten times to uncover a bigger part each time; the first
  click is free, the others cost 5 points, and the tenth shows the whole flag. Then name the country: you get five
  guesses, and each wrong one costs 20 points but tells you how far and which way the answer lies from it. Hints cost
  points too: the continent 5, the neighbouring countries 10 and the first letter 15. The continent
  hint is only offered when playing the whole world. Skipping scores nothing.
  Afterwards you see the capital and the map.
- **Capital guesser** (`/capitals`): see the country's name, flag and location, and name its capital. Five guesses, 20
  points per wrong one.
- **Location guesser** (`/locations`): see the country's name and flag, and click where it is on the world map. You
  get five tries: each miss costs 20 points and tells you how far off you were and which way to look. A hit moves
  straight on to the next country; after five misses, or a skip, the map shows where it is for a moment first. With a
  continent chosen, the map starts on it; for Oceania, the map has the Pacific in the middle.

## Languages

The site is available in English and Dutch. It starts in the browser's language and remembers the choice made with the
EN/NL switch. Interface texts live in `src/i18n/messages.ts`; adding a language means adding it to `LANGUAGES` in
`src/i18n/language.ts`, which makes TypeScript point out every text still missing.

Country names come from world-countries' translations. Capitals aren't translated there, so Dutch capital names that
differ from English (Wenen, Peking, Londen…) are listed in `scripts/dutchNames.ts`, together with a few corrections to
outdated Dutch country names. Run `pnpm generate:countries` after changing that file.

## Getting started

```bash
vp install
pnpm dev
```

The app runs on http://localhost:5174.

## Scripts

| Script                    | What it does                                                               |
| ------------------------- | -------------------------------------------------------------------------- |
| `pnpm dev`                | Starts the dev server                                                      |
| `pnpm build`              | Type checks and builds to `dist/`                                          |
| `pnpm check`              | Formats, lints and type checks                                             |
| `pnpm test`               | Runs the unit tests                                                        |
| `pnpm generate:countries` | Regenerates `src/features/countries/countries.json` from `world-countries` |

## Adding a game

Put the game in its own folder in `src/features/`, built on `GamePage` from `src/features/game/`, which handles the
score and the order of the countries. Then add a route in `src/routes/` and list the game in `GAMES` in
`src/features/home/HomePage.tsx`.

## Data

Country names and capitals come from [world-countries](https://github.com/mledoze/countries) (ODbL), flags from
[flag-icons](https://github.com/lipis/flag-icons) (MIT), and the map from [world-atlas](https://github.com/topojson/world-atlas)
(Natural Earth, public domain), drawn and measured with [d3-geo](https://github.com/d3/d3-geo).
