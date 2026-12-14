# General Knowledge Games

Small quiz games to test your general knowledge, built with React, TypeScript, TanStack Router, Base UI and Tailwind on
the [Vite+](https://viteplus.dev) toolchain.

## Games

- **Flags & capitals** (`/flags`): name the country behind a flag, then its capital, by searching in a list. Endless:
  every UN member state comes up once before the deck is reshuffled. Each correct answer adds to your streak; your best
  streak is saved on this device. Once you've named the country, a world map shows where it is, with a circle around
  countries too small to see.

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
| `pnpm generate:countries` | Regenerates `src/features/flag-quiz/countries.json` from `world-countries` |
| `pnpm generate:map`       | Regenerates `src/features/flag-quiz/worldMap.json` from `world-atlas`      |

## Adding a game

Add a route in `src/routes/`, put the game in its own folder in `src/features/`, and list it in `GAMES` in
`src/features/home/HomePage.tsx`.

## Data

Country names and capitals come from [world-countries](https://github.com/mledoze/countries) (ODbL), flags from
[flag-icons](https://github.com/lipis/flag-icons) (MIT), and the map from [world-atlas](https://github.com/topojson/world-atlas)
(Natural Earth, public domain). The map script projects the shapes to SVG paths ahead of time, so the app ships no
mapping library.
