import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";

export interface EmptyProps extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  /** Optional icon or illustration shown above the title. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Usually a Button that fixes the empty state, such as "Create project". */
  action?: ReactNode;
}

/** Placeholder for a view with no content yet. Give it one clear next step. */
export const Empty = forwardRef<HTMLDivElement, EmptyProps>(function Empty(
  { icon, title, description, action, className, ...props },
  ref,
) {
  return (
    <div ref={ref} data-slot="empty" className={cn("gd-empty", className)} {...props}>
      {icon ? (
        <div data-slot="empty-icon" className="gd-empty__icon">
          {icon}
        </div>
      ) : null}
      <p data-slot="empty-title" className="gd-empty__title">
        {title}
      </p>
      {description ? (
        <p data-slot="empty-description" className="gd-empty__description">
          {description}
        </p>
      ) : null}
      {action ? (
        <div data-slot="empty-action" className="gd-empty__action">
          {action}
        </div>
      ) : null}
    </div>
  );
});
Empty.displayName = "Empty";
