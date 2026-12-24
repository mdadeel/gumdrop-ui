import { Menu as BaseMenu } from "@base-ui/react/menu";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Action menu opened from a button. Arrow keys move through items, Escape
 * closes it, and focus returns to the trigger. Use it for actions, not for
 * navigation or form values.
 *
 * @example
 * <DropdownMenu>
 *   <DropdownMenuTrigger render={<Button variant="secondary">More</Button>} />
 *   <DropdownMenuContent>
 *     <DropdownMenuGroup>
 *       <DropdownMenuItem>Rename</DropdownMenuItem>
 *       <DropdownMenuSeparator />
 *       <DropdownMenuItem>Delete</DropdownMenuItem>
 *     </DropdownMenuGroup>
 *   </DropdownMenuContent>
 * </DropdownMenu>
 */
export const DropdownMenu = BaseMenu.Root;

export const DropdownMenuTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof BaseMenu.Trigger>
>(function DropdownMenuTrigger(props, ref) {
  return <BaseMenu.Trigger ref={ref} data-slot="dropdown-menu-trigger" {...props} />;
});
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

export const DropdownMenuContent = forwardRef<
  ComponentRef<typeof BaseMenu.Popup>,
  StaticClass<typeof BaseMenu.Popup> & { sideOffset?: number; align?: "start" | "center" | "end" }
>(function DropdownMenuContent({ className, children, sideOffset = 6, align = "end", ...props }, ref) {
  const root = useGumdropRoot();
  return (
    <BaseMenu.Portal container={root ?? undefined}>
      <BaseMenu.Positioner
        data-slot="dropdown-menu-positioner"
        className="gd-menu__positioner"
        sideOffset={sideOffset}
        align={align}
      >
        <BaseMenu.Popup
          ref={ref}
          data-slot="dropdown-menu-content"
          className={cn("gd-menu", className)}
          {...props}
        >
          {children}
        </BaseMenu.Popup>
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
});
DropdownMenuContent.displayName = "DropdownMenuContent";

export const DropdownMenuItem = forwardRef<
  ComponentRef<typeof BaseMenu.Item>,
  StaticClass<typeof BaseMenu.Item>
>(function DropdownMenuItem({ className, ...props }, ref) {
  return (
    <BaseMenu.Item
      ref={ref}
      data-slot="dropdown-menu-item"
      className={cn("gd-menu__item", className)}
      {...props}
    />
  );
});
DropdownMenuItem.displayName = "DropdownMenuItem";

export const DropdownMenuCheckboxItem = forwardRef<
  ComponentRef<typeof BaseMenu.CheckboxItem>,
  StaticClass<typeof BaseMenu.CheckboxItem>
>(function DropdownMenuCheckboxItem({ className, children, ...props }, ref) {
  return (
    <BaseMenu.CheckboxItem
      ref={ref}
      data-slot="dropdown-menu-checkbox-item"
      className={cn("gd-menu__item", "gd-menu__item--check", className)}
      {...props}
    >
      <span data-slot="dropdown-menu-indicator" className="gd-menu__indicator">
        <BaseMenu.CheckboxItemIndicator>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3.5 8.5 6.5 11.5 12.5 4.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </BaseMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseMenu.CheckboxItem>
  );
});
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

export const DropdownMenuLabel = forwardRef<
  ComponentRef<typeof BaseMenu.GroupLabel>,
  StaticClass<typeof BaseMenu.GroupLabel>
>(function DropdownMenuLabel({ className, ...props }, ref) {
  return (
    <BaseMenu.GroupLabel
      ref={ref}
      data-slot="dropdown-menu-label"
      className={cn("gd-menu__label", className)}
      {...props}
    />
  );
});
DropdownMenuLabel.displayName = "DropdownMenuLabel";

export const DropdownMenuGroup = forwardRef<
  ComponentRef<typeof BaseMenu.Group>,
  StaticClass<typeof BaseMenu.Group>
>(function DropdownMenuGroup({ className, ...props }, ref) {
  return (
    <BaseMenu.Group
      ref={ref}
      data-slot="dropdown-menu-group"
      className={cn("gd-menu__group", className)}
      {...props}
    />
  );
});
DropdownMenuGroup.displayName = "DropdownMenuGroup";

export const DropdownMenuSeparator = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function DropdownMenuSeparator({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        role="separator"
        data-slot="dropdown-menu-separator"
        className={cn("gd-menu__separator", className)}
        {...props}
      />
    );
  },
);
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";
