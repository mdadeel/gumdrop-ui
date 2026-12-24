import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Label } from "./label";

describe("Label", () => {
  it("names its control, forwards ref, and hides the required marker from assistive tech", () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <>
        <Label ref={ref} htmlFor="name" required>
          Name
        </Label>
        <input id="name" />
      </>,
    );
    // Accessible name ignores the aria-hidden asterisk; getByLabelText would match its text too.
    expect(screen.getByRole("textbox", { name: "Name" })).toBeInTheDocument();
    expect(document.querySelector(".gd-label__required")).toHaveAttribute("aria-hidden", "true");
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
    expect(ref.current).toHaveAttribute("data-slot", "label");
  });
});
