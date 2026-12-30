import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import axe from "axe-core";
import { Rating } from "./rating";

describe("Rating", () => {
  it("renders max star buttons in a radiogroup", () => {
    render(<Rating max={5} />);
    const group = screen.getByRole("radiogroup", { name: "Rating" });
    expect(group).toBeInTheDocument();

    const stars = screen.getAllByRole("radio", { name: /star/ });
    expect(stars).toHaveLength(5);
  });

  it("applies filled class to selected stars (uncontrolled)", () => {
    render(<Rating defaultValue={3} max={5} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });
    expect(stars[0]).toHaveClass("gd-rating__star--filled");
    expect(stars[1]).toHaveClass("gd-rating__star--filled");
    expect(stars[2]).toHaveClass("gd-rating__star--filled");
    expect(stars[3]).not.toHaveClass("gd-rating__star--filled");
    expect(stars[4]).not.toHaveClass("gd-rating__star--filled");
  });

  it("applies filled class to selected stars (controlled)", () => {
    render(<Rating value={4} max={5} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });
    expect(stars[0]).toHaveClass("gd-rating__star--filled");
    expect(stars[3]).toHaveClass("gd-rating__star--filled");
    expect(stars[4]).not.toHaveClass("gd-rating__star--filled");
  });

  it("marks only the selected star as checked", () => {
    render(<Rating defaultValue={2} max={5} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });
    expect(stars[0]).toHaveAttribute("aria-checked", "false");
    expect(stars[1]).toHaveAttribute("aria-checked", "true");
    expect(stars[2]).toHaveAttribute("aria-checked", "false");
    expect(screen.getAllByRole("radio", { checked: true })).toHaveLength(1);
    // The fill still shows every star up to the value.
    expect(stars[0]).toHaveAttribute("data-filled");
  });

  it("has no checked star when the value is 0", () => {
    render(<Rating max={5} />);
    expect(screen.queryAllByRole("radio", { checked: true })).toHaveLength(0);
  });

  it("moves focus to the newly selected star with arrow keys", () => {
    render(<Rating defaultValue={2} max={5} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[1].focus();
    fireEvent.keyDown(stars[1], { key: "ArrowRight" });
    expect(stars[2]).toHaveFocus();
    expect(stars[2]).toHaveAttribute("aria-checked", "true");
    expect(stars[2]).toHaveAttribute("tabindex", "0");

    fireEvent.keyDown(stars[2], { key: "ArrowLeft" });
    fireEvent.keyDown(document.activeElement!, { key: "ArrowLeft" });
    expect(stars[0]).toHaveFocus();
    expect(stars[0]).toHaveAttribute("aria-checked", "true");
  });

  it("handles ArrowUp and ArrowDown like ArrowRight and ArrowLeft", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={3} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[2].focus();
    fireEvent.keyDown(stars[2], { key: "ArrowUp" });
    expect(onChange).toHaveBeenLastCalledWith(4);
    expect(stars[3]).toHaveFocus();

    fireEvent.keyDown(stars[3], { key: "ArrowDown" });
    expect(onChange).toHaveBeenLastCalledWith(3);
    expect(stars[2]).toHaveFocus();
  });

  it("moves focus on Home and End", () => {
    render(<Rating defaultValue={3} max={5} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[2].focus();
    fireEvent.keyDown(stars[2], { key: "End" });
    expect(stars[4]).toHaveFocus();
    fireEvent.keyDown(stars[4], { key: "Home" });
    expect(stars[0]).toHaveFocus();
  });

  it("fires onChange and updates value on click (uncontrolled)", () => {
    const onChange = vi.fn();
    const { rerender } = render(<Rating defaultValue={0} max={5} onChange={onChange} />);

    fireEvent.click(screen.getAllByRole("radio", { name: /star/ })[2]);
    expect(onChange).toHaveBeenCalledWith(3);

    // Re-render to verify internal state updated
    rerender(<Rating defaultValue={0} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });
    expect(stars[0]).toHaveClass("gd-rating__star--filled");
    expect(stars[1]).toHaveClass("gd-rating__star--filled");
    expect(stars[2]).toHaveClass("gd-rating__star--filled");
  });

  it("fires onChange with controlled value", () => {
    const onChange = vi.fn();
    render(<Rating value={2} max={5} onChange={onChange} />);

    fireEvent.click(screen.getAllByRole("radio", { name: /star/ })[4]);
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it("keyboard ArrowRight increases value", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={2} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    // Focus the third star (index 2, value=3) which should be the first filled one's tab stop
    stars[2].focus();
    fireEvent.keyDown(stars[2], { key: "ArrowRight" });

    expect(onChange).toHaveBeenCalledWith(3);
  });

  it("keyboard ArrowLeft decreases value", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={3} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[2].focus();
    fireEvent.keyDown(stars[2], { key: "ArrowLeft" });

    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("keyboard Home sets to 1, End sets to max", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={3} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[2].focus();
    fireEvent.keyDown(stars[2], { key: "Home" });
    expect(onChange).toHaveBeenCalledWith(1);

    fireEvent.keyDown(stars[0], { key: "End" });
    expect(onChange).toHaveBeenCalledWith(5);
  });

  it("keyboard Enter or Space selects the focused star", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={0} max={5} onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    stars[3].focus();
    fireEvent.keyDown(stars[3], { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith(4);

    fireEvent.keyDown(stars[1], { key: " " });
    expect(onChange).toHaveBeenCalledWith(2);
  });

  it("readOnly ignores clicks and keyboard", () => {
    const onChange = vi.fn();
    render(<Rating defaultValue={2} max={5} readOnly onChange={onChange} />);
    const stars = screen.getAllByRole("radio", { name: /star/ });

    fireEvent.click(stars[4]);
    expect(onChange).not.toHaveBeenCalled();

    stars[1].focus();
    fireEvent.keyDown(stars[1], { key: "ArrowRight" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("forwards ref to the container div", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Rating ref={ref} max={5} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute("data-slot", "rating");
  });

  it("merges custom className with component classes", () => {
    render(<Rating className="custom-rating" max={5} />);
    expect(screen.getByRole("radiogroup", { name: "Rating" })).toHaveClass(
      "gd-rating",
      "custom-rating",
    );
  });

  it("defaults max to 5", () => {
    render(<Rating />);
    expect(screen.getAllByRole("radio", { name: /star/ })).toHaveLength(5);
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <div>
        <Rating max={5} />
        <Rating value={3} max={5} />
        <Rating defaultValue={2} max={5} readOnly />
      </div>,
    );
    const results = await axe.run(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results.violations).toEqual([]);
  });
});