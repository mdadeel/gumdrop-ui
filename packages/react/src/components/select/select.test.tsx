import { createRef, useState } from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import { Field } from "../field/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";

const REGIONS = [
  { value: "eu", label: "Europe" },
  { value: "us", label: "United States" },
  { value: "bd", label: "Bangladesh" },
];

function RegionSelect({ onChange }: { onChange?: (v: string | null) => void }) {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Select
      items={REGIONS}
      value={value}
      onValueChange={(v) => {
        setValue(v as string);
        onChange?.(v as string);
      }}
    >
      <SelectTrigger aria-label="Region">
        <SelectValue placeholder="Choose a region" />
      </SelectTrigger>
      <SelectContent>
        {REGIONS.map((r) => (
          <SelectItem key={r.value} value={r.value}>
            {r.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

describe("Select", () => {
  it("shows the placeholder, then opens as a listbox on click", async () => {
    const user = userEvent.setup();
    render(<RegionSelect />);
    const trigger = screen.getByRole("combobox", { name: "Region" });
    expect(trigger).toHaveClass("gd-select__trigger");
    expect(trigger).toHaveTextContent("Choose a region");
    await user.click(trigger);
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
  });

  it("selects an option by click and shows its label", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<RegionSelect onChange={onChange} />);
    await user.click(screen.getByRole("combobox", { name: "Region" }));
    await user.click(await screen.findByRole("option", { name: "Bangladesh" }));
    await waitFor(() =>
      expect(screen.getByRole("combobox", { name: "Region" })).toHaveTextContent("Bangladesh"),
    );
    expect(onChange).toHaveBeenCalledWith("bd");
  });

  it("supports keyboard navigation and selection", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<RegionSelect onChange={onChange} />);
    const trigger = screen.getByRole("combobox", { name: "Region" });
    trigger.focus();
    await user.keyboard("{ArrowDown}");
    expect(await screen.findByRole("listbox")).toBeInTheDocument();
    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => expect(onChange).toHaveBeenCalled());
  });

  it("forwards refs and integrates with Field context", async () => {
    const user = userEvent.setup();
    const triggerRef = createRef<HTMLButtonElement>();
    const contentRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLDivElement>();
    render(
      <Field label="Region" description="Primary region." error="Required.">
        <Select items={REGIONS}>
          <SelectTrigger ref={triggerRef}>
            <SelectValue placeholder="Choose" />
          </SelectTrigger>
          <SelectContent ref={contentRef}>
            <SelectItem ref={itemRef} value="eu">
              Europe
            </SelectItem>
          </SelectContent>
        </Select>
      </Field>,
    );
    const trigger = screen.getByRole("combobox", { name: "Region" });
    expect(triggerRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAccessibleDescription("Primary region. Required.");
    await user.click(trigger);
    await screen.findByRole("listbox");
    expect(contentRef.current).toHaveAttribute("data-slot", "select-content");
    expect(itemRef.current).toHaveAttribute("data-slot", "select-item");
  });

  it("has no axe violations while open", async () => {
    const user = userEvent.setup();
    render(<RegionSelect />);
    await user.click(screen.getByRole("combobox", { name: "Region" }));
    await screen.findByRole("listbox");
    const results = await axe.run(document.body, {
      rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
    });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
