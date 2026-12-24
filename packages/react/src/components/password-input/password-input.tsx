import { forwardRef, useId, useState, type InputHTMLAttributes } from "react";
import { cn } from "../../lib/cn";
import { useFieldContext } from "../field/field";

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** Accessible name for the reveal toggle. Defaults to "Show password". */
  revealLabel?: string;
}

/**
 * Password input with a show/hide toggle. The toggle swaps the input's type
 * (same element, so focus is kept) and reports its state via aria-pressed.
 * Inside a <Field>, it gets the same id, description, and error wiring as
 * Input. Works the same controlled or uncontrolled way as a native input.
 */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput(
    { className, id, "aria-describedby": describedByProp, revealLabel = "Show password", ...props },
    ref,
  ) {
    const field = useFieldContext();
    const [revealed, setRevealed] = useState(false);
    const generated = useId().replace(/:/g, "");
    const inputId = id ?? field?.id ?? `gd-password-${generated}`;

    const describedBy =
      [describedByProp, field?.descriptionId, field?.errorId].filter(Boolean).join(" ") ||
      undefined;

    return (
      <div className={cn("gd-password-input", className)}>
        <input
          ref={ref}
          type={revealed ? "text" : "password"}
          id={inputId}
          aria-invalid={props["aria-invalid"] ?? field?.invalid ?? undefined}
          aria-describedby={describedBy}
          data-slot="password-input"
          data-revealed={revealed || undefined}
          className="gd-password-input__input gd-input gd-input--md"
          {...props}
        />
        <button
          type="button"
          data-slot="password-toggle"
          data-pressed={revealed || undefined}
          className="gd-password-input__toggle gd-button gd-button--ghost gd-button--md"
          disabled={props.disabled}
          aria-pressed={revealed}
          aria-label={revealed ? "Hide password" : revealLabel}
          onClick={() => setRevealed((v) => !v)}
        >
          {revealed ? <EyeOffIcon /> : <EyeIcon />}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";

function EyeIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3l18 18" />
      <path d="M10.6 10.6a3 3 0 0 0 4.2 4.2" />
      <path d="M9.9 4.6A9.6 9.6 0 0 1 12 4c6.5 0 10 8 10 8a17.4 17.4 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 8 10 8a9.5 9.5 0 0 0 4.4-1" />
    </svg>
  );
}
