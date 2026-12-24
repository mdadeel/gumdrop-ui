import { Popover as BasePopover } from "@base-ui/react/popover";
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
 * Non-modal floating panel anchored to a trigger. Use it for short, optional
 * detail (filters, a color picker, a preview). Use Dialog when the user must act first.
 *
 * @example
 * <Popover>
 *   <PopoverTrigger render={<Button variant="secondary">Filters</Button>} />
 *   <PopoverContent>
 *     <PopoverTitle>Filter projects</PopoverTitle>
 *   </PopoverContent>
 * </Popover>
 */
export const Popover = BasePopover.Root;

export const PopoverTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof BasePopover.Trigger>
>(function PopoverTrigger(props, ref) {
  return <BasePopover.Trigger ref={ref} data-slot="popover-trigger" {...props} />;
});
PopoverTrigger.displayName = "PopoverTrigger";

export const PopoverClose = forwardRef<
  ComponentRef<typeof BasePopover.Close>,
  ComponentPropsWithoutRef<typeof BasePopover.Close>
>(function PopoverClose(props, ref) {
  return <BasePopover.Close ref={ref} data-slot="popover-close" {...props} />;
});
PopoverClose.displayName = "PopoverClose";

export const PopoverTitle = forwardRef<
  ComponentRef<typeof BasePopover.Title>,
  ComponentPropsWithoutRef<typeof BasePopover.Title>
>(function PopoverTitle(props, ref) {
  return <BasePopover.Title ref={ref} data-slot="popover-title" {...props} />;
});
PopoverTitle.displayName = "PopoverTitle";

export const PopoverDescription = forwardRef<
  ComponentRef<typeof BasePopover.Description>,
  ComponentPropsWithoutRef<typeof BasePopover.Description>
>(function PopoverDescription(props, ref) {
  return <BasePopover.Description ref={ref} data-slot="popover-description" {...props} />;
});
PopoverDescription.displayName = "PopoverDescription";

export const PopoverContent = forwardRef<
  ComponentRef<typeof BasePopover.Popup>,
  StaticClass<typeof BasePopover.Popup> & {
    side?: "top" | "bottom" | "left" | "right";
    align?: "start" | "center" | "end";
    sideOffset?: number;
  }
>(function PopoverContent(
  { className, children, side = "bottom", align = "center", sideOffset = 8, ...props },
  ref,
) {
  const root = useGumdropRoot();
  return (
    <BasePopover.Portal container={root ?? undefined}>
      <BasePopover.Positioner
        data-slot="popover-positioner"
        className="gd-popover__positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <BasePopover.Popup
          ref={ref}
          data-slot="popover-content"
          className={cn("gd-popover", className)}
          {...props}
        >
          {children}
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
});
PopoverContent.displayName = "PopoverContent";
