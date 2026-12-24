import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders the variant class, data attributes, and forwards ref", () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} variant="accent">
        New
      </Badge>,
    );
    const badge = screen.getByText("New");
    expect(badge).toHaveClass("gd-badge", "gd-badge--accent");
    expect(badge).toHaveAttribute("data-slot", "badge");
    expect(badge).toHaveAttribute("data-variant", "accent");
    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
  });

  it("defaults to neutral", () => {
    render(<Badge>Draft</Badge>);
    const badge = screen.getByText("Draft");
    expect(badge).toHaveClass("gd-badge--neutral");
    expect(badge).toHaveAttribute("data-variant", "neutral");
  });

  it("supports Base UI render prop polymorphism", () => {
    render(
      <Badge variant="outline" render={<a href="/releases" aria-label="v2.0" />}>
        v2.0
      </Badge>,
    );
    const link = screen.getByRole("link", { name: "v2.0" });
    expect(link).toHaveAttribute("href", "/releases");
    expect(link).toHaveClass("gd-badge", "gd-badge--outline");
    expect(link).toHaveAttribute("data-slot", "badge");
  });

  it("has no axe violations", async () => {
    const { container } = render(<Badge variant="danger">Failed</Badge>);
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
