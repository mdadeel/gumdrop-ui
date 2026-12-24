import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Toggle, ToggleGroup } from "./toggle";

describe("Toggle", () => {
  it("toggles aria-pressed on click, forwards ref, and sets data attributes", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLButtonElement>();
    const onPressedChange = vi.fn();
    render(
      <Toggle
        ref={ref}
        variant="outline"
        size="sm"
        aria-label="Bold"
        onPressedChange={onPressedChange}
      />,
    );
    const btn = screen.getByRole("button", { name: "Bold" });
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(btn).toHaveAttribute("data-slot", "toggle");
    expect(btn).toHaveAttribute("data-variant", "outline");
    expect(btn).toHaveAttribute("data-size", "sm");
    expect(btn).toHaveAttribute("aria-pressed", "false");
    await user.click(btn);
    expect(onPressedChange).toHaveBeenCalledWith(true, expect.anything());
    expect(btn).toHaveAttribute("aria-pressed", "true");
  });
});

describe("ToggleGroup", () => {
  it("allows several items to be pressed, forwards ref, and has no axe violations", async () => {
    const user = userEvent.setup();
    const groupRef = createRef<HTMLDivElement>();
    const { container } = render(
      <ToggleGroup ref={groupRef} aria-label="Text style" multiple>
        <Toggle value="bold" aria-label="Bold">B</Toggle>
        <Toggle value="italic" aria-label="Italic">I</Toggle>
      </ToggleGroup>,
    );
    expect(groupRef.current).toBeInstanceOf(HTMLDivElement);
    expect(groupRef.current).toHaveAttribute("data-slot", "toggle-group");
    await user.click(screen.getByRole("button", { name: "Bold" }));
    await user.click(screen.getByRole("button", { name: "Italic" }));
    expect(screen.getByRole("button", { name: "Bold" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Italic" })).toHaveAttribute("aria-pressed", "true");
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
