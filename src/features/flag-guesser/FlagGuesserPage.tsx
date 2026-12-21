import { useNavigate, useSearch } from "@tanstack/react-router";
import { useLanguage } from "../../i18n/languageContext";
import { SegmentedControl } from "../../shared/SegmentedControl";
import { COUNTRIES } from "../countries/countries";
import { GamePage } from "../game/GamePage";
import { getContinentFilter } from "../game/gameSettings";
import { FlagRound } from "./FlagRound";
import type { FlagDifficulty } from "./utils/flagRules";
import { DEFAULT_FLAG_DIFFICULTY, FLAG_DIFFICULTIES, FLAG_RULES } from "./utils/flagRules";
import { getAvailableHints } from "./utils/hintUtil";

export const FlagGuesserPage = (): React.JSX.Element => {
  const { messages } = useLanguage();
  const navigate = useNavigate();
  const search = useSearch({ from: "/flags" });
  const difficulty = search.difficulty ?? DEFAULT_FLAG_DIFFICULTY;
  const rules = FLAG_RULES[difficulty];
  const hints = getAvailableHints(getContinentFilter(search));

  const handleDifficultyChange = (nextDifficulty: FlagDifficulty): void => {
    void navigate({
      to: ".",
      search: (previous) => ({
        ...previous,
        difficulty: nextDifficulty === DEFAULT_FLAG_DIFFICULTY ? undefined : nextDifficulty,
      }),
      replace: true,
    });
  };

  return (
    <GamePage
      gameId="flag-guesser"
      title={messages.flagGuesser.title}
      intro={messages.flagGuesser.intro}
      countries={COUNTRIES}
      variant={difficulty === DEFAULT_FLAG_DIFFICULTY ? undefined : difficulty}
      settings={
        <SegmentedControl
          label={messages.game.difficultyLabel}
          name="difficulty"
          options={FLAG_DIFFICULTIES.map((option) => ({ value: option, label: messages.game.difficulties[option] }))}
          value={difficulty}
          onChange={handleDifficultyChange}
        />
      }
      renderRound={(roundProps) => <FlagRound {...roundProps} rules={rules} hints={hints} />}
    />
  );
};
