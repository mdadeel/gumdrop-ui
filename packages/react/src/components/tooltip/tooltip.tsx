import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

interface TooltipContextValue {
  popupId: string;
  open: boolean;
}

const TooltipContext = createContext<TooltipContextValue | null>(null);

type TooltipRootProps = ComponentPropsWithoutRef<typeof BaseTooltip.Root>;

/**
 * Short hint shown on hover and keyboard focus. Use it for supplementary
 * text only. Never put essential information or actions in a tooltip.
 *
 * Base UI handles open/close timing and positioning. This wrapper adds the
 * link a screen reader needs: the trigger is described by the popup while
 * the popup is open.
 *
 * @example
 * <Tooltip>
 *   <TooltipTrigger render={<Button variant="ghost" size="sm">Copy</Button>} />
 *   <TooltipContent>Copy invite link</TooltipContent>
 * </Tooltip>
 */
export function Tooltip({ onOpenChange, open: controlledOpen, defaultOpen, ...props }: TooltipRootProps) {
  const popupId = `gd-tooltip-${useId().replace(/:/g, "")}`;
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen ?? false);
  const open = controlledOpen ?? uncontrolledOpen;

  return (
    <TooltipContext.Provider value={{ popupId, open }}>
      <BaseTooltip.Root
        {...props}
        open={controlledOpen}
        defaultOpen={defaultOpen}
        onOpenChange={(nextOpen, details) => {
          setUncontrolledOpen(nextOpen);
          onOpenChange?.(nextOpen, details);
        }}
      />
    </TooltipContext.Provider>
  );
}

export const TooltipTrigger = forwardRef<
  HTMLButtonElement,
  StaticClass<typeof BaseTooltip.Trigger>
>(function TooltipTrigger(props, ref) {
  const ctx = useContext(TooltipContext);
  return (
    <BaseTooltip.Trigger
      ref={ref}
      data-slot="tooltip-trigger"
      aria-describedby={ctx?.open ? ctx.popupId : undefined}
      {...props}
    />
  );
});
TooltipTrigger.displayName = "TooltipTrigger";

export const TooltipContent = forwardRef<
  ComponentRef<typeof BaseTooltip.Popup>,
  StaticClass<typeof BaseTooltip.Popup> & {
    sideOffset?: number;
    side?: "top" | "bottom" | "left" | "right";
  }
>(function TooltipContent({ className, sideOffset = 6, side, children, ...props }, ref) {
  const root = useGumdropRoot();
  const ctx = useContext(TooltipContext);
  return (
    <BaseTooltip.Portal container={root ?? undefined}>
      <BaseTooltip.Positioner
        data-slot="tooltip-positioner"
        className="gd-tooltip__positioner"
        sideOffset={sideOffset}
        side={side}
      >
        <BaseTooltip.Popup
          ref={ref}
          id={ctx?.popupId}
          role="tooltip"
          data-slot="tooltip-content"
          className={cn("gd-tooltip", className)}
          {...props}
        >
          {children}
        </BaseTooltip.Popup>
      </BaseTooltip.Positioner>
    </BaseTooltip.Portal>
  );
});
TooltipContent.displayName = "TooltipContent";
