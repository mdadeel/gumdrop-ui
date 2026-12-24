import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export type AlertVariant = "default" | "success" | "warning" | "danger";

export interface AlertProps extends ComponentPropsWithoutRef<"div"> {
  variant?: AlertVariant;
  /** Optional icon shown at the start. Decorative, so give it aria-hidden. */
  icon?: ReactNode;
}

/**
 * Inline message that stays on the page (unlike a Toast, which disappears).
 * Use `role="alert"` only for errors the user must notice right away.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  { variant = "default", icon, className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      data-slot="alert"
      data-variant={variant}
      data-tone={variant}
      className={cn("gd-alert", `gd-alert--${variant}`, className)}
      {...props}
    >
      {icon ? (
        <span data-slot="alert-icon" className="gd-alert__icon">
          {icon}
        </span>
      ) : null}
      <div data-slot="alert-body" className="gd-alert__body">
        {children}
      </div>
    </div>
  );
});
Alert.displayName = "Alert";

export const AlertTitle = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function AlertTitle({ className, ...props }, ref) {
    return (
      <p ref={ref} data-slot="alert-title" className={cn("gd-alert__title", className)} {...props} />
    );
  },
);
AlertTitle.displayName = "AlertTitle";

export const AlertDescription = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDescription({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="alert-description"
        className={cn("gd-alert__description", className)}
        {...props}
      />
    );
  },
);
AlertDescription.displayName = "AlertDescription";
