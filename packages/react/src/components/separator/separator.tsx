import { Separator as BaseSeparator } from "@base-ui/react/separator";
import { forwardRef, type ComponentRef } from "react";
import { cn } from "../../lib/cn";
import type { StaticClass } from "../../lib/types";

/** Hairline divider. Decorative by default, so it is not announced to screen readers. */
export const Separator = forwardRef<
  ComponentRef<typeof BaseSeparator>,
  StaticClass<typeof BaseSeparator>
>(function Separator({ className, ...props }, ref) {
  return (
    <BaseSeparator
      ref={ref}
      data-slot="separator"
      className={cn("gd-separator", className)}
      {...props}
    />
  );
});
Separator.displayName = "Separator";
