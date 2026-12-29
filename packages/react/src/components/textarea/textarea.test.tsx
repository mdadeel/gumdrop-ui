import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Field } from "../field/field";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders a textarea with the gd classes", () => {
    render(<Textarea aria-label="Message" />);
    const el = screen.getByRole("textbox", { name: "Message" });
    expect(el.tagName).toBe("TEXTAREA");
    expect(el).toHaveClass("gd-input", "gd-textarea");
  });

  it("accepts multi-line input", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" />);
    const el = screen.getByRole("textbox", { name: "Notes" });
    await user.type(el, "line one{Enter}line two");
    expect(el).toHaveValue("line one\nline two");
  });

  it("marks itself invalid when the parent Field is invalid", () => {
    render(
      <Field label="Bio" error="Too short" invalid>
        <Textarea />
      </Field>,
    );
    const el = screen.getByLabelText("Bio");
    expect(el).toHaveAttribute("aria-invalid", "true");
    expect(el).toHaveAccessibleDescription("Too short");
  });

  it("keeps the Field's description and error when the consumer adds aria-describedby", () => {
    render(
      <>
        <p id="bio-hint">Markdown is supported.</p>
        <Field label="Bio" description="Shown on your profile." error="Too short">
          <Textarea aria-describedby="bio-hint" />
        </Field>
      </>,
    );
    const el = screen.getByLabelText("Bio");
    const ids = el.getAttribute("aria-describedby")?.split(" ") ?? [];
    expect(ids[0]).toBe("bio-hint");
    expect(ids).toHaveLength(3);
    expect(el).toHaveAccessibleDescription("Markdown is supported. Shown on your profile. Too short");
  });
});
