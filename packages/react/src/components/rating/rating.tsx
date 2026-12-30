import {
  forwardRef,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
} from "react";
import { cn } from "../../lib/cn";

type RatingBaseProps = Omit<ComponentPropsWithoutRef<"div">, "onChange">;

export interface RatingProps extends RatingBaseProps {
  /** The current value (controlled). */
  value?: number;
  /** The initial value (uncontrolled). */
  defaultValue?: number;
  /** Called when the selection changes. */
  onChange?: (value: number) => void;
  /** Maximum number of stars. Defaults to 5. */
  max?: number;
  /** If true, the rating cannot be changed by the user. */
  readOnly?: boolean;
}

/**
 * A star rating input. Renders `max` star buttons as a single radiogroup.
 * Arrow keys move the selection and focus with it; Enter or click selects a value.
 * Only the selected star is checked; the fill shows every star up to it.
 */
export const Rating = forwardRef<HTMLDivElement, RatingProps>(
  function Rating({ value, defaultValue = 0, onChange, max = 5, readOnly = false, className, ...props }, ref) {
    const isControlled = value !== undefined;
    const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
    const currentValue = isControlled ? value : uncontrolledValue;
    const generatedId = useId().replace(/:/g, "");
    const radiogroupId = `gd-rating-${generatedId}`;
    const starRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
      if (readOnly) return;

      let newValue = currentValue;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowUp":
          e.preventDefault();
          newValue = Math.min(currentValue + 1, max);
          break;
        case "ArrowLeft":
        case "ArrowDown":
          e.preventDefault();
          newValue = Math.max(currentValue - 1, 0);
          break;
        case "Home":
          e.preventDefault();
          newValue = 1;
          break;
        case "End":
          e.preventDefault();
          newValue = max;
          break;
        case "Enter":
        case " ":
          e.preventDefault();
          newValue = index + 1;
          break;
        default:
          return;
      }

      if (!isControlled) {
        setUncontrolledValue(newValue);
      }
      onChange?.(newValue);
      // Roving tabindex: focus follows the selection, so the new value is
      // announced and stays the tab stop. Value 0 keeps the first star.
      starRefs.current[Math.max(newValue, 1) - 1]?.focus();
    };

    const handleClick = (index: number) => {
      if (readOnly) return;
      const newValue = index + 1;
      if (!isControlled) {
        setUncontrolledValue(newValue);
      }
      onChange?.(newValue);
    };

    const stars = Array.from({ length: max }, (_, i) => {
      const starIndex = i + 1;
      const isFilled = starIndex <= currentValue;

      return (
        <button
          key={i}
          ref={(node) => {
            starRefs.current[i] = node;
          }}
          type="button"
          role="radio"
          id={`${radiogroupId}-star-${i}`}
          name={radiogroupId}
          aria-checked={starIndex === currentValue}
          aria-label={`${starIndex} star${starIndex > 1 ? "s" : ""}`}
          aria-posinset={starIndex}
          aria-setsize={max}
          tabIndex={currentValue === 0 && i === 0 ? 0 : currentValue === starIndex ? 0 : -1}
          disabled={readOnly}
          data-filled={isFilled || undefined}
          data-readonly={readOnly || undefined}
          className={cn("gd-rating__star", isFilled && "gd-rating__star--filled")}
          onClick={() => handleClick(i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
        >
          <svg
            className="gd-rating__star-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
          >
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </button>
      );
    });

    return (
      <div
        ref={ref}
        role="radiogroup"
        id={radiogroupId}
        aria-label="Rating"
        data-slot="rating"
        data-readonly={readOnly || undefined}
        className={cn("gd-rating", className)}
        {...props}
      >
        {stars}
      </div>
    );
  }
);

Rating.displayName = "Rating";