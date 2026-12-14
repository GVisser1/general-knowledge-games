import clsx from "clsx";
import type { ComponentProps } from "react";

type ButtonVariant = "primary" | "secondary";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
};

const VARIANT_CLASS_NAMES: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border bg-surface hover:bg-surface-raised",
};

export const Button = ({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps): React.JSX.Element => (
  <button
    type={type}
    className={clsx(
      "cursor-pointer rounded-lg px-4 py-2 font-medium disabled:cursor-not-allowed disabled:opacity-50",
      VARIANT_CLASS_NAMES[variant],
      className,
    )}
    {...props}
  />
);
