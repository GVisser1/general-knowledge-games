import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

const ICON_SIZE = 20;

const Icon = ({ className, children }: IconProps & { children: ReactNode }): React.JSX.Element => (
  <svg
    width={ICON_SIZE}
    height={ICON_SIZE}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
    className={className}
  >
    {children}
  </svg>
);

export const PlusIcon = (props: IconProps): React.JSX.Element => (
  <Icon {...props}>
    <path d="M12 5v14M5 12h14" />
  </Icon>
);

export const MinusIcon = (props: IconProps): React.JSX.Element => (
  <Icon {...props}>
    <path d="M5 12h14" />
  </Icon>
);

export const ResetIcon = (props: IconProps): React.JSX.Element => (
  <Icon {...props}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </Icon>
);

export const ExpandIcon = (props: IconProps): React.JSX.Element => (
  <Icon {...props}>
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </Icon>
);

export const CloseIcon = (props: IconProps): React.JSX.Element => (
  <Icon {...props}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Icon>
);
