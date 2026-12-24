import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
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

/**
 * Shows and hides one block of content. Use it for "show more" areas and
 * disclosure sections. For a list of related sections, use Accordion.
 */
export const Collapsible = forwardRef<
  ComponentRef<typeof BaseCollapsible.Root>,
  StaticClass<typeof BaseCollapsible.Root>
>(function Collapsible(props, ref) {
  return <BaseCollapsible.Root ref={ref} data-slot="collapsible" {...props} />;
});
Collapsible.displayName = "Collapsible";

export const CollapsibleTrigger = forwardRef<
  ComponentRef<typeof BaseCollapsible.Trigger>,
  StaticClass<typeof BaseCollapsible.Trigger>
>(function CollapsibleTrigger({ className, ...props }, ref) {
  return (
    <BaseCollapsible.Trigger
      ref={ref}
      data-slot="collapsible-trigger"
      className={cn("gd-collapsible__trigger", className)}
      {...props}
    />
  );
});
CollapsibleTrigger.displayName = "CollapsibleTrigger";

export const CollapsiblePanel = forwardRef<
  ComponentRef<typeof BaseCollapsible.Panel>,
  StaticClass<typeof BaseCollapsible.Panel>
>(function CollapsiblePanel({ className, ...props }, ref) {
  return (
    <BaseCollapsible.Panel
      ref={ref}
      data-slot="collapsible-panel"
      className={cn("gd-collapsible__panel", className)}
      {...props}
    />
  );
});
CollapsiblePanel.displayName = "CollapsiblePanel";
