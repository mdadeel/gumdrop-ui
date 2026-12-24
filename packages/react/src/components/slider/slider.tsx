import { Slider as BaseSlider } from "@base-ui/react/slider";
import { forwardRef, type ComponentPropsWithoutRef, type ComponentRef, type ElementType } from "react";
import { cn } from "../../lib/cn";
import { useFieldContext } from "../field/field";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

export interface SliderProps extends StaticClass<typeof BaseSlider.Root> {
  /** Visible label and accessible name for the slider thumb(s). */
  label?: string;
  /** Show the current value next to the label. */
  showValue?: boolean;
  /** Marks the slider invalid. Inside a Field, this is inherited. */
  invalid?: boolean;
}

/**
 * Pick a number or range inside bounds. Arrow keys, Page Up/Down, Home, and End work on
 * each thumb. Pass `value` / `defaultValue` as an array for multi-thumb range sliders.
 */
export const Slider = forwardRef<ComponentRef<typeof BaseSlider.Root>, SliderProps>(
  function Slider({ label, showValue = false, invalid, className, id, children, ...props }, ref) {
    const field = useFieldContext();
    const isInvalid = invalid ?? field?.invalid ?? false;
    const describedBy =
      [props["aria-describedby"], field?.descriptionId, field?.errorId].filter(Boolean).join(" ") ||
      undefined;

    const values = props.value ?? props.defaultValue;
    const thumbCount = Array.isArray(values) ? Math.max(1, values.length) : 1;

    return (
      <BaseSlider.Root
        ref={ref}
        id={id ?? field?.id}
        data-slot="slider"
        data-invalid={isInvalid || undefined}
        className={cn("gd-slider", className)}
        {...props}
        aria-invalid={isInvalid || undefined}
        aria-describedby={describedBy}
      >
        {label || showValue ? (
          <div data-slot="slider-meta" className="gd-slider__meta">
            {label ? (
              <BaseSlider.Label data-slot="slider-label" className="gd-slider__label">
                {label}
              </BaseSlider.Label>
            ) : null}
            {showValue ? <BaseSlider.Value data-slot="slider-value" className="gd-slider__value" /> : null}
          </div>
        ) : null}
        <BaseSlider.Control data-slot="slider-control" className="gd-slider__control">
          <BaseSlider.Track data-slot="slider-track" className="gd-slider__track">
            <BaseSlider.Indicator data-slot="slider-indicator" className="gd-slider__indicator" />
          </BaseSlider.Track>
          {children ??
            Array.from({ length: thumbCount }, (_, i) => (
              <BaseSlider.Thumb
                key={i}
                index={thumbCount > 1 ? i : undefined}
                data-slot="slider-thumb"
                className="gd-slider__thumb"
                aria-label={thumbCount > 1 && label ? `${label} (${i + 1})` : label}
              />
            ))}
        </BaseSlider.Control>
      </BaseSlider.Root>
    );
  },
);

Slider.displayName = "Slider";
