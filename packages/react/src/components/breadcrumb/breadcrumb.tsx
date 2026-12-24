import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { cn } from "../../lib/cn";

/** Location trail. Mark the last item with `BreadcrumbCurrent` so it is announced as the current page. */
export const Breadcrumb = forwardRef<HTMLElement, ComponentPropsWithoutRef<"nav">>(
  function Breadcrumb({ className, ...props }, ref) {
    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        data-slot="breadcrumb"
        className={cn("gd-breadcrumb", className)}
        {...props}
      />
    );
  },
);
Breadcrumb.displayName = "Breadcrumb";

export const BreadcrumbList = forwardRef<HTMLOListElement, ComponentPropsWithoutRef<"ol">>(
  function BreadcrumbList({ className, ...props }, ref) {
    return (
      <ol
        ref={ref}
        data-slot="breadcrumb-list"
        className={cn("gd-breadcrumb__list", className)}
        {...props}
      />
    );
  },
);
BreadcrumbList.displayName = "BreadcrumbList";

export const BreadcrumbItem = forwardRef<HTMLLIElement, ComponentPropsWithoutRef<"li">>(
  function BreadcrumbItem({ className, ...props }, ref) {
    return (
      <li
        ref={ref}
        data-slot="breadcrumb-item"
        className={cn("gd-breadcrumb__item", className)}
        {...props}
      />
    );
  },
);
BreadcrumbItem.displayName = "BreadcrumbItem";

export type BreadcrumbLinkProps = useRender.ComponentProps<"a">;

export const BreadcrumbLink = forwardRef<HTMLAnchorElement, BreadcrumbLinkProps>(
  function BreadcrumbLink({ render, className, ...props }, ref) {
    return useRender({
      defaultTagName: "a",
      render,
      ref,
      props: mergeProps<"a">(
        {
          className: cn("gd-breadcrumb__link", className),
          ...({ "data-slot": "breadcrumb-link" } as Record<string, unknown>),
        },
        props,
      ),
    });
  },
);
BreadcrumbLink.displayName = "BreadcrumbLink";

export const BreadcrumbCurrent = forwardRef<
  HTMLSpanElement,
  ComponentPropsWithoutRef<"span"> & { children?: ReactNode }
>(function BreadcrumbCurrent({ className, children, ...props }, ref) {
  return (
    <span
      ref={ref}
      aria-current="page"
      data-slot="breadcrumb-current"
      className={cn("gd-breadcrumb__current", className)}
      {...props}
    >
      {children}
    </span>
  );
});
BreadcrumbCurrent.displayName = "BreadcrumbCurrent";

/** Decorative divider between items. Hidden from assistive tech. */
export const BreadcrumbSeparator = forwardRef<HTMLSpanElement, ComponentPropsWithoutRef<"span">>(
  function BreadcrumbSeparator({ className, children = "/", ...props }, ref) {
    return (
      <span
        ref={ref}
        data-slot="breadcrumb-separator"
        className={cn("gd-breadcrumb__separator", className)}
        aria-hidden="true"
        {...props}
      >
        {children}
      </span>
    );
  },
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";
