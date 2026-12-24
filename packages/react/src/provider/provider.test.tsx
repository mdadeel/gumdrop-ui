import { createRef } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GumdropProvider, useGumdropRoot } from "./gumdrop-provider";

describe("GumdropProvider", () => {
  it("wraps children in the gd-root scope", () => {
    const { container } = render(
      <GumdropProvider>
        <span>child</span>
      </GumdropProvider>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveClass("gd-root");
    expect(root.textContent).toBe("child");
  });

  it("forwards ref while still providing root context", () => {
    const ref = createRef<HTMLDivElement>();
    let ctxRoot: HTMLElement | null = null;
    function Probe() {
      ctxRoot = useGumdropRoot();
      return null;
    }

    const { container } = render(
      <GumdropProvider ref={ref}>
        <Probe />
      </GumdropProvider>,
    );
    const root = container.firstElementChild as HTMLDivElement;
    expect(ref.current).toBe(root);
    expect(ctxRoot).toBe(root);
  });

  it("derives accent, accent-foreground, and ring from a hex accent and updates dynamically", () => {
    const { container, rerender } = render(<GumdropProvider accent="#2563EB" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--gd-color-accent")).toBe("#2563eb");
    expect(root.style.getPropertyValue("--gd-color-accent-fg")).toMatch(/^#(ffffff|0a0a0a)$/);
    expect(root.style.getPropertyValue("--gd-color-ring")).toContain("#2563eb");

    rerender(<GumdropProvider accent="#e11d48" />);
    expect(root.style.getPropertyValue("--gd-color-accent")).toBe("#e11d48");
    expect(root.style.getPropertyValue("--gd-color-ring")).toContain("#e11d48");
  });

  it("maps radius and font to variables", () => {
    const { container } = render(<GumdropProvider radius="lg" fontFamily="Inter, sans-serif" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--gd-radius-base")).toBe("var(--gd-radius-lg)");
    expect(root.style.getPropertyValue("--gd-font-sans")).toBe("Inter, sans-serif");
  });

  it("sets data-theme only when theme is provided", () => {
    const { container, rerender } = render(<GumdropProvider />);
    expect((container.firstElementChild as HTMLElement).hasAttribute("data-theme")).toBe(false);

    rerender(<GumdropProvider theme="dark" />);
    expect((container.firstElementChild as HTMLElement).getAttribute("data-theme")).toBe("dark");
  });

  it("lets consumer inline styles override derived variables", () => {
    const { container } = render(
      <GumdropProvider accent="#2563eb" style={{ "--gd-color-accent": "#ff0000" } as never} />,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.style.getPropertyValue("--gd-color-accent")).toBe("#ff0000");
  });

  it("warns and falls back to default accent on an invalid hex instead of crashing", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    try {
      const { container } = render(<GumdropProvider accent="blue" />);
      const root = container.firstElementChild as HTMLElement;
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("not a valid hex color"));
      expect(root.style.getPropertyValue("--gd-color-accent")).toBe("");
      expect(root.style.getPropertyValue("--gd-color-ring")).toBe("");
    } finally {
      warn.mockRestore();
    }
  });
});
