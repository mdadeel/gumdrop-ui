import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";

/** Keyboard key hint, such as ⌘K. Decorative text, so it is read as plain text. */
export const Kbd = forwardRef<HTMLElement, ComponentPropsWithoutRef<"kbd">>(
  function Kbd({ className, ...props }, ref) {
    return <kbd ref={ref} data-slot="kbd" className={cn("gd-kbd", className)} {...props} />;
  },
);
Kbd.displayName = "Kbd";
