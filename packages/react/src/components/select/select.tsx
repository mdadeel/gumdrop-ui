import { Select as BaseSelect } from "@base-ui/react/select";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ElementType } from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";
import { useFieldContext } from "../field/field";

/** Base UI props with a plain-string className (we merge classes ourselves). */
type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Single-value select. Keyboard, typeahead, and screen-reader behavior come from Base UI.
 * Pass `items` to the root so the trigger can show the selected label.
 *
 * @example
 * <Select items={regions} value={region} onValueChange={setRegion}>
 *   <SelectTrigger aria-label="Region">
 *     <SelectValue placeholder="Choose a region" />
 *   </SelectTrigger>
 *   <SelectContent>
 *     {regions.map((r) => (
 *       <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
 *     ))}
 *   </SelectContent>
 * </Select>
 */
export const Select = BaseSelect.Root;
export const SelectValue = BaseSelect.Value;

export interface SelectTriggerProps extends StaticClass<typeof BaseSelect.Trigger> {
  /** Marks the trigger invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

export const SelectTrigger = forwardRef<ComponentRef<typeof BaseSelect.Trigger>, SelectTriggerProps>(
  function SelectTrigger({ invalid, className, id, children, ...props }, ref) {
    const field = useFieldContext();
    const isInvalid = invalid ?? field?.invalid ?? false;
    const describedBy =
      [props["aria-describedby"], field?.descriptionId, field?.errorId].filter(Boolean).join(" ") ||
      undefined;

    return (
      <BaseSelect.Trigger
        ref={ref}
        data-slot="select-trigger"
        data-invalid={isInvalid || undefined}
        className={cn("gd-select__trigger", className)}
        {...props}
        id={id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
      >
        {children}
        <svg
          className="gd-select__chevron"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 6.25 8 9.75l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </BaseSelect.Trigger>
    );
  },
);

SelectTrigger.displayName = "SelectTrigger";

type PositionerProps = ComponentPropsWithoutRef<typeof BaseSelect.Positioner>;

export interface SelectContentProps extends StaticClass<typeof BaseSelect.Popup> {
  side?: PositionerProps["side"];
  align?: PositionerProps["align"];
  sideOffset?: number;
  alignItemWithTrigger?: boolean;
}

export const SelectContent = forwardRef<ComponentRef<typeof BaseSelect.Popup>, SelectContentProps>(
  function SelectContent(
    {
      className,
      side,
      align,
      sideOffset = 6,
      alignItemWithTrigger = false,
      children,
      ...props
    },
    ref,
  ) {
    const root = useGumdropRoot();
    return (
      <BaseSelect.Portal container={root ?? undefined}>
        <BaseSelect.Positioner
          data-slot="select-positioner"
          className="gd-select__positioner"
          side={side}
          align={align}
          sideOffset={sideOffset}
          alignItemWithTrigger={alignItemWithTrigger}
        >
          <BaseSelect.Popup
            ref={ref}
            data-slot="select-content"
            className={cn("gd-select__popup", className)}
            {...props}
          >
            {children}
          </BaseSelect.Popup>
        </BaseSelect.Positioner>
      </BaseSelect.Portal>
    );
  },
);

SelectContent.displayName = "SelectContent";

export const SelectItem = forwardRef<
  ComponentRef<typeof BaseSelect.Item>,
  StaticClass<typeof BaseSelect.Item>
>(function SelectItem({ className, children, ...props }, ref) {
  return (
    <BaseSelect.Item
      ref={ref}
      data-slot="select-item"
      className={cn("gd-select__item", className)}
      {...props}
    >
      <BaseSelect.ItemText data-slot="select-item-text" className="gd-select__item-text">
        {children}
      </BaseSelect.ItemText>
      <BaseSelect.ItemIndicator
        data-slot="select-item-indicator"
        className="gd-select__indicator"
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
});

SelectItem.displayName = "SelectItem";
