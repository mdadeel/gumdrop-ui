import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementType,
  type JSX,
  type ReactNode,
} from "react";
import { cn } from "../../lib/cn";

/** Surface for grouping related content. A hairline ring instead of a heavy shadow. */
export const Card = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function Card({ className, ...props }, ref) {
    return <div ref={ref} data-slot="card" className={cn("gd-card", className)} {...props} />;
  },
);
Card.displayName = "Card";

export const CardHeader = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardHeader({ className, ...props }, ref) {
    return (
      <div ref={ref} data-slot="card-header" className={cn("gd-card__header", className)} {...props} />
    );
  },
);
CardHeader.displayName = "CardHeader";

export type CardTitleProps = useRender.ComponentProps<"h3"> & {
  as?: ElementType;
};

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle({ render, as, className, ...props }, ref) {
    const CustomTag = as && typeof as !== "string" ? as : undefined;
    return useRender({
      defaultTagName: typeof as === "string" ? (as as keyof JSX.IntrinsicElements) : "h3",
      render: render ?? (CustomTag ? <CustomTag /> : undefined),
      ref,
      props: mergeProps<"h3">(
        {
          className: cn("gd-card__title", className),
          ...({ "data-slot": "card-title" } as Record<string, unknown>),
        },
        props,
      ),
    });
  },
);
CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<HTMLParagraphElement, ComponentPropsWithoutRef<"p">>(
  function CardDescription({ className, ...props }, ref) {
    return (
      <p
        ref={ref}
        data-slot="card-description"
        className={cn("gd-card__description", className)}
        {...props}
      />
    );
  },
);
CardDescription.displayName = "CardDescription";

export const CardContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CardContent({ className, ...props }, ref) {
    return (
      <div ref={ref} data-slot="card-content" className={cn("gd-card__content", className)} {...props} />
    );
  },
);
CardContent.displayName = "CardContent";

export const CardFooter = forwardRef<
  HTMLDivElement,
  ComponentPropsWithoutRef<"div"> & { children?: ReactNode }
>(function CardFooter({ className, children, ...props }, ref) {
  return (
    <div ref={ref} data-slot="card-footer" className={cn("gd-card__footer", className)} {...props}>
      {children}
    </div>
  );
});
CardFooter.displayName = "CardFooter";
