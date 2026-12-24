import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends useRender.ComponentProps<"button"> {
  /** Visual emphasis. `primary` uses the theme accent. */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner, disables the button, and sets aria-busy. Label stays in place. */
  loading?: boolean;
  /** Stretches to the full width of its container. */
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    loading = false,
    fullWidth = false,
    disabled,
    type,
    render,
    className,
    children,
    ...props
  },
  ref,
) {
  const defaultProps = {
    type: type ?? (render ? undefined : "button"),
    disabled: disabled || loading,
    "aria-busy": loading || undefined,
    "data-slot": "button",
    "data-variant": variant,
    "data-size": size,
    "data-loading": loading || undefined,
    className: cn(
      "gd-button",
      `gd-button--${variant}`,
      `gd-button--${size}`,
      fullWidth && "gd-button--full",
      className,
    ),
    children: (
      <>
        {loading ? <span className="gd-button__spinner" aria-hidden="true" /> : null}
        <span className="gd-button__label">{children}</span>
      </>
    ),
  };

  return useRender({
    defaultTagName: "button",
    render,
    ref,
    props: mergeProps<"button">(defaultProps, props),
  });
});

Button.displayName = "Button";
