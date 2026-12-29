import { forwardRef, useReducer, useRef, type InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { useFieldContext } from "../field/field";

export interface NumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue"> {
  min?: number;
  max?: number;
  /** Step used by the steppers. Defaults to 1. */
  step?: number;
  /** Initial value when uncontrolled. */
  defaultValue?: number;
  /** Controlled value. Omit for uncontrolled use. */
  value?: number;
  /** Called with the clamped value on a stepper press, or the parsed value on input. */
  onValueChange?: (value: number | undefined) => void;
  /** Marks the input invalid (red ring, aria-invalid). Inside a Field, this is inherited. */
  invalid?: boolean;
}

/**
 * Numeric input with increment/decrement steppers. The steppers clamp to
 * min/max and disable at the bounds, and when the input is disabled or
 * read-only. Inside a <Field>, it gets the same id, description, and error
 * wiring as Input.
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    min,
    max,
    step,
    defaultValue,
    value,
    onValueChange,
    invalid,
    className,
    id,
    "aria-describedby": describedByProp,
    onChange,
    ...props
  },
  ref,
) {
  const field = useFieldContext();
  const controlled = value !== undefined;
  // For uncontrolled use the native input is the source of truth; this ref
  // tracks the last parsed value so the steppers can increment from it.
  const latest = useRef<number>(defaultValue ?? 0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  // Uncontrolled use keeps the DOM as the source of truth; the tick just
  // forces a re-render so the stepper disabled state updates.
  const [, forceRender] = useReducer((x: number) => x + 1, 0);

  const setRef = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  // Round to 10 decimals to drop float artifacts (0.5 + 0.1), then clamp.
  const clamp = (next: number): number => {
    let result = Number(next.toFixed(10));
    if (max !== undefined && result > max) result = max;
    if (min !== undefined && result < min) result = min;
    return result;
  };

  const stepTo = (direction: 1 | -1) => {
    const base = controlled ? (value ?? 0) : latest.current;
    const next = clamp(base + direction * (step ?? 1));
    latest.current = next;
    if (!controlled) {
      if (inputRef.current) inputRef.current.value = String(next);
      forceRender();
    }
    onValueChange?.(next);
  };

  // Steppers read the live parsed value; the DOM is the source of truth for
  // uncontrolled use, so no state mirrors the typed value.
  const liveValue = () => {
    if (controlled) return value ?? 0;
    const el = inputRef.current;
    if (!el) return latest.current;
    const parsed = el.value === "" ? 0 : Number(el.value);
    return Number.isNaN(parsed) ? 0 : parsed;
  };

  const shown = liveValue();
  const atMin = min !== undefined && shown <= min;
  const atMax = max !== undefined && shown >= max;
  // disabled and readOnly reach the <input> through props; the steppers must honour them too.
  const locked = Boolean(props.disabled || props.readOnly);
  const canDecrement = !atMin && !locked;
  const canIncrement = !atMax && !locked;

  const isInvalid = invalid ?? field?.invalid ?? false;

  const describedBy =
    [describedByProp, field?.descriptionId, field?.errorId].filter(Boolean).join(" ") || undefined;
  const inputId = id ?? field?.id;

  return (
    <div
      className={cn("gd-number-input", className)}
      data-at-min={atMin || undefined}
      data-at-max={atMax || undefined}
    >
      <input
        ref={setRef}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={controlled ? (value ?? "") : undefined}
        defaultValue={controlled ? undefined : defaultValue}
        id={inputId}
        aria-invalid={(props["aria-invalid"] ?? isInvalid) || undefined}
        aria-describedby={describedBy}
        data-slot="number-input"
        data-invalid={isInvalid || undefined}
        className="gd-number-input__input gd-input gd-input--md"
        onChange={(e) => {
          const raw = e.target.value;
          const parsed = raw === "" ? 0 : Number(raw);
          if (!controlled) {
            latest.current = Number.isNaN(parsed) ? 0 : parsed;
            forceRender();
          }
          onChange?.(e);
          onValueChange?.(raw === "" ? undefined : Number(raw));
        }}
        {...props}
      />
      <button
        type="button"
        data-slot="number-input-decrement"
        data-disabled={!canDecrement}
        className="gd-number-input__step gd-button gd-button--ghost gd-button--md"
        disabled={!canDecrement}
        aria-label={`Decrement by ${step ?? 1}`}
        aria-controls={inputId}
        onClick={() => stepTo(-1)}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 12 12"
          width="12"
          height="12"
          fill="none"
        >
          <path d="M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      <button
        type="button"
        data-slot="number-input-increment"
        data-disabled={!canIncrement}
        className="gd-number-input__step gd-button gd-button--ghost gd-button--md"
        disabled={!canIncrement}
        aria-label={`Increment by ${step ?? 1}`}
        aria-controls={inputId}
        onClick={() => stepTo(1)}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 12 12"
          width="12"
          height="12"
          fill="none"
        >
          <path
            d="M6 2v8M2 6h8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );
});

NumberInput.displayName = "NumberInput";
