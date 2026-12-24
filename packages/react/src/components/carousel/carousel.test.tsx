import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import axe from "axe-core";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "./carousel";

describe("Carousel", () => {
  const renderCarousel = (props = {}) => {
    return render(
      <Carousel label="Demo carousel" {...props}>
        <CarouselContent>
          <CarouselItem>Slide 1</CarouselItem>
          <CarouselItem>Slide 2</CarouselItem>
          <CarouselItem>Slide 3</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>,
    );
  };

  it("renders a section with role=region and aria-label", () => {
    renderCarousel();
    const region = screen.getByRole("region", { name: "Demo carousel" });
    expect(region.tagName).toBe("SECTION");
    expect(region).toHaveAttribute("data-slot", "carousel");
  });

  it("renders content viewport with scroll-snap and items", () => {
    renderCarousel();
    const content = screen.getByRole("region").querySelector('[data-slot="carousel-content"]');
    expect(content).toHaveClass("gd-carousel__content");
    expect(content).toHaveAttribute("data-slot", "carousel-content");

    const items = screen.getByRole("region").querySelectorAll('[data-slot="carousel-item"]');
    expect(items).toHaveLength(3);
    items.forEach((item) => {
      expect(item).toHaveClass("gd-carousel__item");
      expect(item).toHaveAttribute("data-slot", "carousel-item");
    });
  });

  it("renders Previous and Next buttons with accessible labels", () => {
    renderCarousel();
    const prev = screen.getByRole("button", { name: "Previous slide" });
    const next = screen.getByRole("button", { name: "Next slide" });

    expect(prev).toHaveClass("gd-carousel__previous");
    expect(prev).toHaveAttribute("data-slot", "carousel-previous");
    expect(next).toHaveClass("gd-carousel__next");
    expect(next).toHaveAttribute("data-slot", "carousel-next");
  });

  it("Previous button scrolls content left when clicked", () => {
    const contentRef = createRef<HTMLDivElement>();
    const scrollByMock = vi.fn();

    render(
      <Carousel label="Demo carousel">
        <CarouselContent ref={contentRef}>
          <CarouselItem>Slide 1</CarouselItem>
          <CarouselItem>Slide 2</CarouselItem>
        </CarouselContent>
        <CarouselPrevious contentRef={contentRef} />
        <CarouselNext contentRef={contentRef} />
      </Carousel>,
    );

    const content = contentRef.current;
    expect(content).not.toBeNull();
    if (!content) return;

    Object.defineProperty(content, "scrollBy", { value: scrollByMock, writable: true });
    Object.defineProperty(content, "clientWidth", { value: 400, writable: true });

    const prev = screen.getByRole("button", { name: "Previous slide" });
    fireEvent.click(prev);

    expect(scrollByMock).toHaveBeenCalledWith({ left: -400, behavior: "smooth" });
  });

  it("Next button scrolls content right when clicked", () => {
    const contentRef = createRef<HTMLDivElement>();
    const scrollByMock = vi.fn();

    render(
      <Carousel label="Demo carousel">
        <CarouselContent ref={contentRef}>
          <CarouselItem>Slide 1</CarouselItem>
          <CarouselItem>Slide 2</CarouselItem>
        </CarouselContent>
        <CarouselPrevious contentRef={contentRef} />
        <CarouselNext contentRef={contentRef} />
      </Carousel>,
    );

    const content = contentRef.current;
    expect(content).not.toBeNull();
    if (!content) return;

    Object.defineProperty(content, "scrollBy", { value: scrollByMock, writable: true });
    Object.defineProperty(content, "clientWidth", { value: 400, writable: true });

    const next = screen.getByRole("button", { name: "Next slide" });
    fireEvent.click(next);

    expect(scrollByMock).toHaveBeenCalledWith({ left: 400, behavior: "smooth" });
  });

  it("buttons find their own viewport when no contentRef is given", () => {
    render(
      <Carousel label="Slides">
        <CarouselContent data-testid="viewport"><CarouselItem>One</CarouselItem></CarouselContent>
        <CarouselNext />
      </Carousel>,
    );
    const scrollBy = vi.fn();
    screen.getByTestId("viewport").scrollBy = scrollBy;
    fireEvent.click(screen.getByRole("button", { name: "Next slide" }));
    expect(scrollBy).toHaveBeenCalledOnce();
  });

  it("disabled Previous/Next buttons do not scroll", () => {
    const contentRef = createRef<HTMLDivElement>();
    const scrollByMock = vi.fn();

    render(
      <Carousel label="Demo">
        <CarouselContent ref={contentRef}>
          <CarouselItem>Slide 1</CarouselItem>
        </CarouselContent>
        <CarouselPrevious contentRef={contentRef} disabled />
        <CarouselNext contentRef={contentRef} disabled />
      </Carousel>,
    );

    const content = contentRef.current;
    expect(content).not.toBeNull();
    if (!content) return;

    Object.defineProperty(content, "scrollBy", { value: scrollByMock, writable: true });

    const prev = screen.getByRole("button", { name: "Previous slide" });
    const next = screen.getByRole("button", { name: "Next slide" });

    expect(prev).toBeDisabled();
    expect(next).toBeDisabled();

    fireEvent.click(prev);
    fireEvent.click(next);
    expect(scrollByMock).not.toHaveBeenCalled();
  });

  it("forwards refs to underlying elements", () => {
    const carouselRef = createRef<HTMLElement>();
    const contentRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLDivElement>();
    const prevRef = createRef<HTMLButtonElement>();
    const nextRef = createRef<HTMLButtonElement>();

    render(
      <Carousel ref={carouselRef}>
        <CarouselContent ref={contentRef}>
          <CarouselItem ref={itemRef}>Slide</CarouselItem>
        </CarouselContent>
        <CarouselPrevious ref={prevRef} />
        <CarouselNext ref={nextRef} />
      </Carousel>,
    );

    expect(carouselRef.current).toBeInstanceOf(HTMLElement);
    expect(contentRef.current).toBeInstanceOf(HTMLElement);
    expect(itemRef.current).toBeInstanceOf(HTMLElement);
    expect(prevRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(nextRef.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("merges custom className with component classes", () => {
    render(
      <Carousel className="custom-carousel">
        <CarouselContent className="custom-content">
          <CarouselItem className="custom-item">Slide</CarouselItem>
        </CarouselContent>
        <CarouselPrevious className="custom-prev" />
        <CarouselNext className="custom-next" />
      </Carousel>,
    );

    const region = screen.getByRole("region");
    expect(region).toHaveClass("gd-carousel", "custom-carousel");
    expect(region.querySelector('[data-slot="carousel-content"]')).toHaveClass("gd-carousel__content", "custom-content");
    expect(region.querySelector('[data-slot="carousel-item"]')).toHaveClass("gd-carousel__item", "custom-item");
    expect(screen.getByRole("button", { name: "Previous slide" })).toHaveClass("gd-carousel__previous", "custom-prev");
    expect(screen.getByRole("button", { name: "Next slide" })).toHaveClass("gd-carousel__next", "custom-next");
  });

  it("has no axe violations", async () => {
    const { container } = renderCarousel();
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });
});