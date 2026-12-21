import { Combobox } from "@base-ui/react/combobox";
import { isNil } from "lodash-es";
import { useEffect, useRef } from "react";

export type SearchSelectOption = {
  value: string;
  label: string;
};

const WORD_START_PATTERN = /(?:^|[\s\-(])(?=\S)/g;

/** Where each word in a label starts: after a space, hyphen or bracket. */
const getWordStartIndexes = (label: string): number[] =>
  Array.from(label.matchAll(WORD_START_PATTERN), (match) => match.index + match[0].length);

type SearchSelectProps = {
  label: string;
  placeholder: string;
  noMatchesText: string;
  options: SearchSelectOption[];
  /** Compares the typed text in this language, so filtering ignores accents the way its speakers expect. */
  locale: string;
  onSelect: (value: string) => void;
};

/**
 * A text field that filters a list of options as you type, ignoring case and accents. Only the start of a word matches,
 * so "fr" finds France but not Central African Republic. Picking an option, or pressing Enter on the first match,
 * submits its value.
 */
export const SearchSelect = ({
  label,
  placeholder,
  noMatchesText,
  options,
  locale,
  onSelect,
}: SearchSelectProps): React.JSX.Element => {
  const { startsWith } = Combobox.useFilter({ locale });
  const inputRef = useRef<HTMLInputElement>(null);

  // The field replaces the previous question, so the player can keep typing without reaching for the mouse. It leaves
  // focus alone when the player is using something else, like a game setting that just brought up a new question.
  useEffect(() => {
    const focusedElement = document.activeElement;
    if (isNil(focusedElement) || focusedElement === document.body) {
      inputRef.current?.focus();
    }
  }, []);

  const isMatch = (option: SearchSelectOption, query: string): boolean =>
    getWordStartIndexes(option.label).some((index) => startsWith(option.label.slice(index), query.trim()));

  return (
    <Combobox.Root
      items={options}
      locale={locale}
      filter={isMatch}
      itemToStringLabel={(option: SearchSelectOption) => option.label}
      itemToStringValue={(option: SearchSelectOption) => option.value}
      isItemEqualToValue={(option: SearchSelectOption, value: SearchSelectOption) => option.value === value.value}
      // Highlights the first match, so typing a few letters and pressing Enter is enough.
      autoHighlight
      onValueChange={(option: SearchSelectOption | null) => {
        if (!isNil(option)) {
          onSelect(option.value);
        }
      }}
    >
      <label className="flex flex-col gap-1">
        <span className="font-medium">{label}</span>
        <Combobox.Input
          ref={inputRef}
          placeholder={placeholder}
          className="rounded-lg border bg-surface px-3 py-2 placeholder:text-muted"
        />
      </label>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4} className="z-10 w-(--anchor-width)">
          <Combobox.Popup className="max-h-[min(var(--available-height),20rem)] overflow-y-auto rounded-lg border bg-surface py-1 shadow-lg">
            <Combobox.Empty className="px-3 py-2 text-muted empty:hidden">{noMatchesText}</Combobox.Empty>
            <Combobox.List>
              {(option: SearchSelectOption) => (
                <Combobox.Item
                  key={option.value}
                  value={option}
                  className="cursor-pointer px-3 py-2 data-highlighted:bg-accent-subtle"
                >
                  {option.label}
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
};
