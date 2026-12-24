import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Link } from "./link";

describe("Link", () => {
  it("renders an anchor with the underline mode class", () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link ref={ref} href="/pricing" underline="hover">
        Pricing
      </Link>,
    );
    const link = screen.getByRole("link", { name: "Pricing" });
    expect(link).toHaveAttribute("href", "/pricing");
    expect(link).toHaveClass("gd-link", "gd-link--hover");
    expect(link).toHaveAttribute("data-slot", "link");
    expect(ref.current).toBeInstanceOf(HTMLAnchorElement);
  });

  it("supports Base UI render prop polymorphism", () => {
    render(
      <Link underline="none" render={<button type="button" />}>
        Action
      </Link>,
    );
    const btn = screen.getByRole("button", { name: "Action" });
    expect(btn).toHaveClass("gd-link", "gd-link--none");
    expect(btn).toHaveAttribute("data-slot", "link");
  });
});
