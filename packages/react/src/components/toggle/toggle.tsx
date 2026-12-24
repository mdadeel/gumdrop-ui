import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ElementType } from "react";
import { cn } from "../../lib/cn";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

export type ToggleVariant = "default" | "outline";
export type ToggleSize = "sm" | "md";

export interface ToggleProps extends StaticClass<typeof BaseToggle> {
  variant?: ToggleVariant;
  size?: ToggleSize;
}

/**
 * A button that stays pressed. Use it for on/off formatting (bold, pinned) and
 * for filters. It exposes aria-pressed to assistive tech.
 */
export const Toggle = forwardRef<ComponentRef<typeof BaseToggle>, ToggleProps>(function Toggle(
  { variant = "default", size = "md", className, ...props },
  ref,
) {
  return (
    <BaseToggle
      ref={ref}
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      className={cn("gd-toggle", `gd-toggle--${variant}`, `gd-toggle--${size}`, className)}
      {...props}
    />
  );
});

Toggle.displayName = "Toggle";

export interface ToggleGroupProps extends StaticClass<typeof BaseToggleGroup> {
  /** Lays out the toggles in a joined bar. */
  joined?: boolean;
}

/** A set of toggles where one or many can be pressed. Arrow keys move between them. */
export const ToggleGroup = forwardRef<ComponentRef<typeof BaseToggleGroup>, ToggleGroupProps>(
  function ToggleGroup({ joined = true, className, ...props }, ref) {
    return (
      <BaseToggleGroup
        ref={ref}
        data-slot="toggle-group"
        className={cn("gd-toggle-group", joined && "gd-toggle-group--joined", className)}
        {...props}
      />
    );
  },
);

ToggleGroup.displayName = "ToggleGroup";
