import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { forwardRef } from "react";
import { cn } from "../../lib/cn";

export interface LinkProps extends useRender.ComponentProps<"a"> {
  /** When the underline shows. "hover" keeps body text calm. */
  underline?: "always" | "hover" | "none";
}

/**
 * Inline link. Uses the accent for color and an offset underline, so the
 * text stays readable on any brand color.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { underline = "always", render, className, ...props },
  ref,
) {
  const defaultProps = {
    "data-slot": "link",
    className: cn("gd-link", `gd-link--${underline}`, className),
  };

  return useRender({
    defaultTagName: "a",
    render,
    ref,
    props: mergeProps<"a">(defaultProps, props),
  });
});

Link.displayName = "Link";
