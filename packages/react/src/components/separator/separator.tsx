import { Separator as BaseSeparator } from "@base-ui/react/separator";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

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
