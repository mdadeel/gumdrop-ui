import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";

export interface LabelProps extends ComponentPropsWithoutRef<"label"> {
  /** Shows a required marker. Pair it with `required` on the control. */
  required?: boolean;
}

/** Standalone label for controls that are not inside a <Field>. Use Field when you can. */
export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { required, className, children, ...props },
  ref,
) {
  return (
    <label ref={ref} data-slot="label" className={cn("gd-label", className)} {...props}>
      {children}
      {required ? (
        <span className="gd-label__required" aria-hidden="true">
          *
        </span>
      ) : null}
    </label>
  );
});

Label.displayName = "Label";
