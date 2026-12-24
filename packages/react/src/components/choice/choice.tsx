import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { Switch as BaseSwitch } from "@base-ui/react/switch";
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

/** Base UI props with a plain-string className (we merge classes ourselves). */
type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

interface ChoiceLabelProps {
  label?: ReactNode;
  description?: ReactNode;
  id: string;
  descriptionId: string;
}

function ChoiceText({ label, description, id, descriptionId }: ChoiceLabelProps) {
  if (!label && !description) return null;
  return (
    <div data-slot="choice-text" className="gd-choice__text">
      {label ? (
        <label data-slot="choice-label" htmlFor={id} className="gd-choice__label">
          {label}
        </label>
      ) : null}
      {description ? (
        <p id={descriptionId} data-slot="choice-description" className="gd-choice__description">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export interface CheckboxProps extends StaticClass<typeof BaseCheckbox.Root> {
  /** Text shown next to the box. Clicking it toggles the checkbox. */
  label?: ReactNode;
  /** Secondary text under the label. */
  description?: ReactNode;
  /** Marks the checkbox invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

/**
 * Checkbox with an optional label and description. Keyboard (Space) and
 * screen-reader behavior come from Base UI. `className` styles the outer `.gd-choice` container.
 */
export const Checkbox = forwardRef<ComponentRef<typeof BaseCheckbox.Root>, CheckboxProps>(
  function Checkbox({ label, description, invalid, className, id, ...props }, ref) {
    const field = useFieldContext();
    const generated = useId().replace(/:/g, "");
    const boxId = id ?? field?.id ?? `gd-checkbox-${generated}`;
    const descriptionId = `${boxId}-description`;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const describedBy =
      [
        props["aria-describedby"],
        description ? descriptionId : undefined,
        field?.descriptionId,
        field?.errorId,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div data-slot="choice" className={cn("gd-choice", className)}>
        <BaseCheckbox.Root
          ref={ref}
          id={boxId}
          data-slot="checkbox"
          data-invalid={isInvalid || undefined}
          className="gd-checkbox"
          {...props}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
        >
          <BaseCheckbox.Indicator
            data-slot="checkbox-indicator"
            className="gd-checkbox__indicator"
          >
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3.5 8.5 6.5 11.5 12.5 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
        <ChoiceText label={label} description={description} id={boxId} descriptionId={descriptionId} />
      </div>
    );
  },
);

Checkbox.displayName = "Checkbox";

export interface SwitchProps extends StaticClass<typeof BaseSwitch.Root> {
  label?: ReactNode;
  description?: ReactNode;
  /** Marks the switch invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

/**
 * On/off switch. Role "switch" with the checked state exposed to assistive tech.
 * The thumb moves with transform only. `className` styles the outer `.gd-choice` container.
 */
export const Switch = forwardRef<ComponentRef<typeof BaseSwitch.Root>, SwitchProps>(
  function Switch({ label, description, invalid, className, id, ...props }, ref) {
    const field = useFieldContext();
    const generated = useId().replace(/:/g, "");
    const switchId = id ?? field?.id ?? `gd-switch-${generated}`;
    const descriptionId = `${switchId}-description`;
    const isInvalid = invalid ?? field?.invalid ?? false;
    const describedBy =
      [
        props["aria-describedby"],
        description ? descriptionId : undefined,
        field?.descriptionId,
        field?.errorId,
      ]
        .filter(Boolean)
        .join(" ") || undefined;

    return (
      <div data-slot="choice" className={cn("gd-choice", className)}>
        <BaseSwitch.Root
          ref={ref}
          id={switchId}
          data-slot="switch"
          data-invalid={isInvalid || undefined}
          className="gd-switch"
          {...props}
          aria-invalid={isInvalid || undefined}
          aria-describedby={describedBy}
        >
          <BaseSwitch.Thumb data-slot="switch-thumb" className="gd-switch__thumb" />
        </BaseSwitch.Root>
        <ChoiceText
          label={label}
          description={description}
          id={switchId}
          descriptionId={descriptionId}
        />
      </div>
    );
  },
);

Switch.displayName = "Switch";
