import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ElementType } from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";
import { useFieldContext } from "../field/field";
import type { InputSize } from "../input/input";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Search-as-you-type picker. Filtering, keyboard navigation, and screen-reader
 * announcements come from Base UI. Put it inside a <Field> for the label and error.
 *
 * @example
 * <Combobox items={teams} itemToStringLabel={(t) => t.label}>
 *   <Field label="Team">
 *     <ComboboxInput placeholder="Search teams" />
 *   </Field>
 *   <ComboboxContent>
 *     <ComboboxEmpty>No team matches that search.</ComboboxEmpty>
 *     <ComboboxList>
 *       {(team) => <ComboboxItem key={team.value} value={team}>{team.label}</ComboboxItem>}
 *     </ComboboxList>
 *   </ComboboxContent>
 * </Combobox>
 */
export const Combobox = BaseCombobox.Root;

export interface ComboboxInputProps extends Omit<StaticClass<typeof BaseCombobox.Input>, "size"> {
  /** Visual size. Matches Input sizes. */
  size?: InputSize;
  /** Marks the input invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

export const ComboboxInput = forwardRef<
  ComponentRef<typeof BaseCombobox.Input>,
  ComboboxInputProps
>(function ComboboxInput({ size = "md", invalid, className, id, ...props }, ref) {
  const field = useFieldContext();
  const isInvalid = invalid ?? field?.invalid ?? false;
  const describedBy =
    [props["aria-describedby"], field?.descriptionId, field?.errorId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div data-slot="combobox-control" className="gd-combobox__control">
      <BaseCombobox.Input
        ref={ref}
        data-slot="combobox-input"
        data-size={size}
        data-invalid={isInvalid || undefined}
        className={cn("gd-input", `gd-input--${size}`, "gd-combobox__input", className)}
        {...props}
        id={id ?? field?.id}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
      />
      <BaseCombobox.Trigger
        data-slot="combobox-trigger"
        className="gd-combobox__trigger"
        aria-label="Show options"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </BaseCombobox.Trigger>
    </div>
  );
});

ComboboxInput.displayName = "ComboboxInput";

type ComboboxPositionerProps = ComponentPropsWithoutRef<typeof BaseCombobox.Positioner>;

export interface ComboboxContentProps extends StaticClass<typeof BaseCombobox.Popup> {
  side?: ComboboxPositionerProps["side"];
  align?: ComboboxPositionerProps["align"];
  sideOffset?: number;
}

export const ComboboxContent = forwardRef<
  ComponentRef<typeof BaseCombobox.Popup>,
  ComboboxContentProps
>(function ComboboxContent({ className, side, align, sideOffset = 6, children, ...props }, ref) {
  const root = useGumdropRoot();
  return (
    <BaseCombobox.Portal container={root ?? undefined}>
      <BaseCombobox.Positioner
        data-slot="combobox-positioner"
        className="gd-popover__positioner"
        side={side}
        align={align}
        sideOffset={sideOffset}
      >
        <BaseCombobox.Popup
          ref={ref}
          data-slot="combobox-content"
          className={cn("gd-combobox__popup", className)}
          {...props}
        >
          {children}
        </BaseCombobox.Popup>
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
});

ComboboxContent.displayName = "ComboboxContent";

export const ComboboxList = forwardRef<
  ComponentRef<typeof BaseCombobox.List>,
  StaticClass<typeof BaseCombobox.List>
>(function ComboboxList({ className, ...props }, ref) {
  return (
    <BaseCombobox.List
      ref={ref}
      data-slot="combobox-list"
      className={cn("gd-combobox__list", className)}
      {...props}
    />
  );
});

ComboboxList.displayName = "ComboboxList";

export const ComboboxItem = forwardRef<
  ComponentRef<typeof BaseCombobox.Item>,
  StaticClass<typeof BaseCombobox.Item>
>(function ComboboxItem({ className, children, ...props }, ref) {
  return (
    <BaseCombobox.Item
      ref={ref}
      data-slot="combobox-item"
      className={cn("gd-combobox__item", className)}
      {...props}
    >
      <span data-slot="combobox-item-label" className="gd-combobox__item-label">
        {children}
      </span>
      <BaseCombobox.ItemIndicator data-slot="combobox-item-indicator" className="gd-combobox__check">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.5 6.5 11.5 12.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
});

ComboboxItem.displayName = "ComboboxItem";

export const ComboboxEmpty = forwardRef<
  ComponentRef<typeof BaseCombobox.Empty>,
  StaticClass<typeof BaseCombobox.Empty>
>(function ComboboxEmpty({ className, ...props }, ref) {
  return (
    <BaseCombobox.Empty
      ref={ref}
      data-slot="combobox-empty"
      className={cn("gd-combobox__empty", className)}
      {...props}
    />
  );
});

ComboboxEmpty.displayName = "ComboboxEmpty";
