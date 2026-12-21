type SegmentedControlOption<T extends string> = {
  value: T;
  label: string;
};

type SegmentedControlProps<T extends string> = {
  label: string;
  /** Groups the radio buttons, so pick one per control on a page. */
  name: string;
  options: SegmentedControlOption<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** A choice of a few options side by side, as radio buttons. */
export const SegmentedControl = <T extends string>({
  label,
  name,
  options,
  value,
  onChange,
}: SegmentedControlProps<T>): React.JSX.Element => (
  <fieldset className="flex items-center gap-2">
    <legend className="sr-only">{label}</legend>
    <span aria-hidden className="text-small text-muted">
      {label}
    </span>
    <div className="flex rounded-lg border bg-surface p-0.5">
      {options.map((option) => (
        <label
          key={option.value}
          className="cursor-pointer rounded-md px-3 py-1 text-small has-checked:bg-accent has-checked:text-on-accent has-focus-visible:outline-2"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only"
          />
          {option.label}
        </label>
      ))}
    </div>
  </fieldset>
);
