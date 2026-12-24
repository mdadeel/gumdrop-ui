import { Progress as BaseProgress } from "@base-ui/react/progress";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

export interface ProgressProps extends StaticClass<typeof BaseProgress.Root> {
  /** Visible label above the bar, and the accessible name. */
  label?: string;
  /** Show the percentage on the right of the label. */
  showValue?: boolean;
}

/** Determinate progress bar. Pass `value` from 0 to 100, or leave it out for indeterminate. */
export const Progress = forwardRef<ComponentRef<typeof BaseProgress.Root>, ProgressProps>(
  function Progress({ label, showValue = false, className, value, ...props }, ref) {
    return (
      <BaseProgress.Root
        ref={ref}
        value={value}
        data-slot="progress"
        className={cn("gd-progress", className)}
        {...props}
      >
        {label || showValue ? (
          <div data-slot="progress-meta" className="gd-progress__meta">
            {label ? (
              <BaseProgress.Label data-slot="progress-label" className="gd-progress__label">
                {label}
              </BaseProgress.Label>
            ) : null}
            {showValue ? (
              <BaseProgress.Value data-slot="progress-value" className="gd-progress__value" />
            ) : null}
          </div>
        ) : null}
        <BaseProgress.Track data-slot="progress-track" className="gd-progress__track">
          <BaseProgress.Indicator data-slot="progress-indicator" className="gd-progress__indicator" />
        </BaseProgress.Track>
      </BaseProgress.Root>
    );
  },
);
Progress.displayName = "Progress";
