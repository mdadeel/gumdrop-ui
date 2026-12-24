import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";
import { useFieldContext } from "../field/field";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

export interface RadioGroupProps extends StaticClass<typeof BaseRadioGroup> {
  /** Marks the radio group invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

/**
 * Group of radios where exactly one value is chosen. Arrow keys move the
 * selection, as the ARIA radio pattern requires.
 */
export const RadioGroup = forwardRef<ComponentRef<typeof BaseRadioGroup>, RadioGroupProps>(
  function RadioGroup({ invalid, className, id, ...props }, ref) {
    const field = useFieldContext();
    const isInvalid = invalid ?? field?.invalid ?? false;
    const describedBy =
      [props["aria-describedby"], field?.descriptionId, field?.errorId].filter(Boolean).join(" ") ||
      undefined;

    return (
      <BaseRadioGroup
        ref={ref}
        id={id ?? field?.id}
        data-slot="radio-group"
        data-invalid={isInvalid || undefined}
        className={cn("gd-radio-group", className)}
        {...props}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
      />
    );
  },
);

RadioGroup.displayName = "RadioGroup";

export interface RadioProps extends StaticClass<typeof BaseRadio.Root> {
  label?: ReactNode;
  description?: ReactNode;
}

/**
 * One option inside a RadioGroup. Give each one a unique `value`.
 * `className` styles the outer `.gd-choice` container, matching `Checkbox` and `Switch`.
 */
export const Radio = forwardRef<ComponentRef<typeof BaseRadio.Root>, RadioProps>(function Radio(
  { label, description, className, id, ...props },
  ref,
) {
  const generated = useId().replace(/:/g, "");
  const radioId = id ?? `gd-radio-${generated}`;
  const descriptionId = `${radioId}-description`;
  const describedBy =
    [props["aria-describedby"], description ? descriptionId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  return (
    <div data-slot="choice" className={cn("gd-choice", className)}>
      <BaseRadio.Root
        ref={ref}
        id={radioId}
        data-slot="radio"
        className="gd-radio"
        {...props}
        aria-describedby={describedBy}
      >
        <BaseRadio.Indicator data-slot="radio-indicator" className="gd-radio__indicator" />
      </BaseRadio.Root>
      {label || description ? (
        <div data-slot="choice-text" className="gd-choice__text">
          {label ? (
            <label data-slot="choice-label" htmlFor={radioId} className="gd-choice__label">
              {label}
            </label>
          ) : null}
          {description ? (
            <p
              id={descriptionId}
              data-slot="choice-description"
              className="gd-choice__description"
            >
              {description}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});

Radio.displayName = "Radio";
