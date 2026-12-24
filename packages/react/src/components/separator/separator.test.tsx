import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Separator } from "./separator";

describe("Separator", () => {
  it("renders a hairline with the gd class", () => {
    const { container } = render(<Separator />);
    expect(container.firstElementChild).toHaveClass("gd-separator");
  });

  it("supports vertical orientation", () => {
    const { container } = render(<Separator orientation="vertical" />);
    expect(container.firstElementChild).toHaveAttribute("aria-orientation", "vertical");
  });
});
