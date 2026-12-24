import { createRef, type ChangeEvent } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Field } from "../field/field";
import { PasswordInput } from "./password-input";

describe("PasswordInput", () => {
  it("renders a masked input by default with a show toggle", () => {
    render(<PasswordInput aria-label="Password" />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveClass("gd-password-input__input");
    expect(input).toHaveAttribute("type", "password");
    const toggle = screen.getByRole("button", { name: "Show password" });
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("reveals and hides the value, updating the type and aria-pressed", async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Password" defaultValue="hunter2" />);
    const input = screen.getByLabelText("Password");
    const toggle = screen.getByRole("button", { name: "Show password" });

    await user.click(toggle);
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveValue("hunter2");
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Hide password" })).toBe(toggle);

    await user.click(screen.getByRole("button", { name: "Hide password" }));
    expect(input).toHaveAttribute("type", "password");
    expect(toggle).toHaveAttribute("aria-pressed", "false");
  });

  it("keeps a controlled value in sync with the parent and reports edits through onChange", async () => {
    const user = userEvent.setup();
    const reported: string[] = [];
    const onChange = vi.fn((e: ChangeEvent<HTMLInputElement>) => reported.push(e.target.value));
    const { rerender } = render(
      <PasswordInput aria-label="API key" value="sk-live" onChange={onChange} />,
    );
    const input = screen.getByLabelText("API key");
    await user.type(input, "x");
    expect(reported.at(-1)).toBe("sk-livex");
    expect(input).toHaveValue("sk-live");

    rerender(<PasswordInput aria-label="API key" value="sk-livex" onChange={onChange} />);
    expect(input).toHaveValue("sk-livex");
  });

  it("respects disabled on input and toggle", () => {
    render(<PasswordInput aria-label="Password" disabled />);
    expect(screen.getByLabelText("Password")).toBeDisabled();
    expect(screen.getByRole("button", { name: "Show password" })).toBeDisabled();
  });

  it("forwards refs", () => {
    const ref = createRef<HTMLInputElement>();
    render(<PasswordInput ref={ref} aria-label="Ref" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("is labelled by its Field and described by the description", () => {
    render(
      <Field label="Password" description="At least 8 characters.">
        <PasswordInput />
      </Field>,
    );
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAccessibleDescription("At least 8 characters.");
  });

  it("marks invalid when the Field has an error", () => {
    render(
      <Field label="Password" error="Password is required.">
        <PasswordInput />
      </Field>,
    );
    expect(screen.getByLabelText("Password")).toHaveAttribute("aria-invalid", "true");
  });

  it("has no axe violations in a labelled field", async () => {
    const { container } = render(
      <Field label="Password" description="You can reveal it with the toggle.">
        <PasswordInput />
      </Field>,
    );
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
