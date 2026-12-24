import { forwardRef, type ComponentPropsWithoutRef, type MouseEvent } from "react";
import { cn } from "../../lib/cn";

export type CarouselProps = ComponentPropsWithoutRef<"section"> & {
  /** Optional label for the carousel region. */
  label?: string;
};

/**
 * Root carousel container. Wraps a scroll-snap viewport with Previous/Next buttons.
 * Uses CSS scroll-snap for smooth native scrolling; no JS animation dependencies.
 *
 * @example
 * <Carousel>
 *   <CarouselContent>
 *     <CarouselItem>Slide 1</CarouselItem>
 *     <CarouselItem>Slide 2</CarouselItem>
 *   </CarouselContent>
 *   <CarouselPrevious />
 *   <CarouselNext />
 * </Carousel>
 */
export const Carousel = forwardRef<HTMLElement, CarouselProps>(
  function Carousel({ className, label, children, ...props }, ref) {
    return (
      // An unlabeled <section> is not a landmark; force the region role so it always is.
      // eslint-disable-next-line jsx-a11y/no-redundant-roles
      <section
        ref={ref}
        data-slot="carousel"
        className={cn("gd-carousel", className)}
        aria-label={label}
        role="region"
        {...props}
      >
        {children}
      </section>
    );
  },
);
Carousel.displayName = "Carousel";

/** Scroll-snap viewport containing the slide items. */
export const CarouselContent = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CarouselContent({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="carousel-content"
        className={cn("gd-carousel__content", className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CarouselContent.displayName = "CarouselContent";

/** Individual slide item. Flex-shrink-0 ensures each item snaps to viewport width. */
export const CarouselItem = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function CarouselItem({ className, children, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="carousel-item"
        className={cn("gd-carousel__item", className)}
        {...props}
      >
        {children}
      </div>
    );
  },
);
CarouselItem.displayName = "CarouselItem";

/** Without a contentRef, a button drives the viewport of the carousel it sits in. */
function viewportFor(button: HTMLElement) {
  return button.closest('[data-slot="carousel"]')?.querySelector('[data-slot="carousel-content"]');
}

/** Previous button: scrolls the content viewport one "page" left. */
export const CarouselPrevious = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<"button"> & { contentRef?: React.RefObject<HTMLDivElement | null> }
>(function CarouselPrevious({ className, contentRef, disabled, ...props }, ref) {
  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    const content = contentRef?.current ?? viewportFor(event.currentTarget);
    if (!content) return;
    const scrollAmount = content.clientWidth;
    content.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  return (
    <button
      ref={ref}
      type="button"
      data-slot="carousel-previous"
      className={cn("gd-carousel__previous", className)}
      disabled={disabled}
      aria-label="Previous slide"
      onClick={onClick}
      {...props}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M15 18l-6-6 6-6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="gd-sr-only">Previous</span>
    </button>
  );
});
CarouselPrevious.displayName = "CarouselPrevious";

/** Next button: scrolls the content viewport one "page" right. */
export const CarouselNext = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<"button"> & { contentRef?: React.RefObject<HTMLDivElement | null> }
>(function CarouselNext({ className, contentRef, disabled, ...props }, ref) {
  const onClick = (event: MouseEvent<HTMLButtonElement>) => {
    const content = contentRef?.current ?? viewportFor(event.currentTarget);
    if (!content) return;
    const scrollAmount = content.clientWidth;
    content.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <button
      ref={ref}
      type="button"
      data-slot="carousel-next"
      className={cn("gd-carousel__next", className)}
      disabled={disabled}
      aria-label="Next slide"
      onClick={onClick}
      {...props}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M9 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="gd-sr-only">Next</span>
    </button>
  );
});
CarouselNext.displayName = "CarouselNext";