import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

export type BadgeVariant = "neutral" | "accent" | "outline" | "danger";

export interface BadgeProps extends useRender.ComponentProps<"span"> {
  variant?: BadgeVariant;
}

/** Small status or count label. Keep the text short: one or two words. */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { variant = "neutral", render, className, ...props },
  ref,
) {
  const defaultProps = {
    "data-slot": "badge",
    "data-variant": variant,
    className: cn("gd-badge", `gd-badge--${variant}`, className),
  };

  return useRender({
    defaultTagName: "span",
    render,
    ref,
    props: mergeProps<"span">(defaultProps, props),
  });
});

Badge.displayName = "Badge";
