import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GumdropProvider } from "./gumdrop-provider";
import { getAccentPalette } from "../lib/color";

describe("GumdropProvider accent variables", () => {
  it("sets accent, accent text, and the hover shade from one color", () => {
    const { container } = render(<GumdropProvider accent="#f59e0b" />);
    const root = container.firstElementChild as HTMLElement;
    const palette = getAccentPalette("#f59e0b");
    expect(root.style.getPropertyValue("--gd-color-accent")).toBe(palette.accent);
    expect(root.style.getPropertyValue("--gd-color-accent-fg")).toBe(palette.accentForeground);
    expect(root.style.getPropertyValue("--gd-color-accent-hover")).toBe(palette.accentHover);
  });

  it("does not set accent variables when no accent is given", () => {
    const { container } = render(<GumdropProvider />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--gd-color-accent-hover")).toBe("");
  });

  it("carries finish and density to its subtree", () => {
    const { container } = render(<GumdropProvider finish="flat" density="compact" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("data-finish", "flat");
    expect(root.style.getPropertyValue("--gd-density")).toBe("0.86");
  });
});
