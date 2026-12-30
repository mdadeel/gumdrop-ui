import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Field } from "../field/field";
import { NumberInput } from "./number-input";

describe("NumberInput", () => {
  it("renders a native number input with the gd classes and steppers", () => {
    render(<NumberInput aria-label="Quantity" min={0} max={10} defaultValue={1} />);
    const input = screen.getByRole("spinbutton", { name: "Quantity" });
    expect(input).toHaveClass("gd-number-input__input");
    expect(input).toHaveAttribute("inputmode", "decimal");
    expect(input).toHaveAttribute("min", "0");
    expect(input).toHaveAttribute("max", "10");
    expect(screen.getByRole("button", { name: "Increment by 1" })).toBeEnabled();
    expect(screen.getByRole("button", { name: "Decrement by 1" })).toBeEnabled();
  });

  it("increments and decrements via the steppers and reports the clamped value", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput
        aria-label="Quantity"
        min={0}
        max={10}
        step={2}
        defaultValue={3}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("spinbutton", { name: "Quantity" });

    await user.click(screen.getByRole("button", { name: "Increment by 2" }));
    expect(input).toHaveValue(5);
    expect(onValueChange).toHaveBeenLastCalledWith(5);

    await user.click(screen.getByRole("button", { name: "Decrement by 2" }));
    await user.click(screen.getByRole("button", { name: "Decrement by 2" }));
    expect(input).toHaveValue(1);
    expect(onValueChange).toHaveBeenLastCalledWith(1);
  });

  it("clamps at the bounds and disables the stepper that would go past them", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput
        aria-label="Seats"
        min={2}
        max={4}
        defaultValue={4}
        onValueChange={onValueChange}
      />,
    );
    const input = screen.getByRole("spinbutton", { name: "Seats" });
    expect(screen.getByRole("button", { name: "Increment by 1" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Decrement by 1" })).toBeEnabled();

    await user.click(screen.getByRole("button", { name: "Decrement by 1" }));
    expect(input).toHaveValue(3);
    await user.click(screen.getByRole("button", { name: "Decrement by 1" }));
    expect(input).toHaveValue(2);
    expect(onValueChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole("button", { name: "Decrement by 1" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Increment by 1" })).toBeEnabled();
  });

  it("works in controlled mode and does not move the value without the parent's help", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(
      <NumberInput aria-label="Slots" min={0} max={2} value={1} onValueChange={onValueChange} />,
    );
    const input = screen.getByRole("spinbutton", { name: "Slots" });

    await user.click(screen.getByRole("button", { name: "Increment by 1" }));
    expect(onValueChange).toHaveBeenLastCalledWith(2);
    // The parent has not updated value yet, so the input keeps showing 1.
    expect(input).toHaveValue(1);

    rerender(
      <NumberInput aria-label="Slots" min={0} max={2} value={2} onValueChange={onValueChange} />,
    );
    expect(input).toHaveValue(2);
    expect(screen.getByRole("button", { name: "Increment by 1" })).toBeDisabled();
  });

  it("forwards refs", () => {
    const ref = createRef<HTMLInputElement>();
    render(<NumberInput ref={ref} aria-label="Ref" defaultValue={0} />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("is labelled by its Field and described by the description", () => {
    render(
      <Field label="Budget" description="Annual, in thousands.">
        <NumberInput min={0} defaultValue={10} />
      </Field>,
    );
    const input = screen.getByLabelText("Budget");
    expect(input).toHaveAccessibleDescription("Annual, in thousands.");
    expect(screen.getByRole("button", { name: "Increment by 1" })).toHaveAttribute(
      "aria-controls",
      input.id,
    );
  });

  it("has no axe violations in a labelled field", async () => {
    const { container } = render(
      <Field label="Seats" description="Per workspace.">
        <NumberInput min={1} max={25} defaultValue={5} />
      </Field>,
    );
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  it("disables both steppers when the input is disabled", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput aria-label="Quantity" defaultValue={3} disabled onValueChange={onValueChange} />,
    );
    const increment = screen.getByRole("button", { name: "Increment by 1" });
    const decrement = screen.getByRole("button", { name: "Decrement by 1" });
    expect(screen.getByRole("spinbutton", { name: "Quantity" })).toBeDisabled();
    expect(increment).toBeDisabled();
    expect(decrement).toBeDisabled();
    await user.click(increment);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("spinbutton", { name: "Quantity" })).toHaveValue(3);
  });

  it("disables both steppers when the input is read-only", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <NumberInput aria-label="Quantity" defaultValue={3} readOnly onValueChange={onValueChange} />,
    );
    const increment = screen.getByRole("button", { name: "Increment by 1" });
    const decrement = screen.getByRole("button", { name: "Decrement by 1" });
    expect(increment).toBeDisabled();
    expect(decrement).toBeDisabled();
    await user.click(decrement);
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole("spinbutton", { name: "Quantity" })).toHaveValue(3);
  });
});
