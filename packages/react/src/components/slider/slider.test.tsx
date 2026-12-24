import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Slider } from "./slider";

describe("Slider", () => {
  it("moves with the arrow keys, forwards ref, and reports the new value", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    const onValueChange = vi.fn();
    render(
      <Slider
        ref={ref}
        label="Volume"
        defaultValue={50}
        min={0}
        max={100}
        onValueChange={onValueChange}
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute("data-slot", "slider");
    const thumb = screen.getByRole("slider", { name: "Volume" });
    thumb.focus();
    await user.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith(51, expect.anything());
  });

  it("renders multiple thumbs for array range values", () => {
    render(<Slider label="Price range" defaultValue={[20, 80]} min={0} max={100} />);
    const thumbs = screen.getAllByRole("slider");
    expect(thumbs).toHaveLength(2);
    expect(thumbs[0]).toHaveAttribute("aria-label", "Price range (1)");
    expect(thumbs[1]).toHaveAttribute("aria-label", "Price range (2)");
  });

  it("has no axe violations", async () => {
    const { container } = render(<Slider label="Brightness" defaultValue={30} />);
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
