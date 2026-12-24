import { createRef } from "react";
import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { Checkbox, Switch } from "../choice/choice";
import { Input } from "../input/input";
import { Radio, RadioGroup } from "../radio/radio";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select";
import { Slider } from "../slider/slider";
import { Field } from "./field";

describe("Field", () => {
  it("renders label, description, error, and data-slot attributes", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Field ref={ref} label="Username" description="Public handle." error="Already taken.">
        <Input />
      </Field>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute("data-slot", "field");
    expect(ref.current).toHaveAttribute("data-invalid", "true");
    const input = screen.getByLabelText("Username");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAccessibleDescription("Public handle. Already taken.");
    expect(screen.getByRole("alert")).toHaveTextContent("Already taken.");
  });

  it("supports invalid without an error message", () => {
    render(
      <Field label="Code" invalid>
        <Input />
      </Field>,
    );
    const input = screen.getByLabelText("Code");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("data-invalid", "true");
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("wires SelectTrigger, Checkbox, Switch, RadioGroup, and Slider via context", () => {
    render(
      <div>
        <Field label="Region" description="Pick one." error="Required.">
          <Select items={[{ value: "us", label: "US" }]}>
            <SelectTrigger>
              <SelectValue placeholder="Choose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="us">US</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field description="Consent needed." error="Must accept.">
          <Checkbox label="Accept terms" />
        </Field>
        <Field description="Email alerts." error="Toggle failed.">
          <Switch label="Notifications" />
        </Field>
        <Field label="Plan" description="Billing tier." error="Choose a tier.">
          <RadioGroup aria-label="Plan">
            <Radio value="free" label="Free" />
          </RadioGroup>
        </Field>
        <Field label="Volume" description="0 to 100." error="Too loud.">
          <Slider defaultValue={80} />
        </Field>
      </div>,
    );

    const selectTrigger = screen.getByRole("combobox", { name: "Region" });
    expect(selectTrigger).toHaveAttribute("aria-invalid", "true");
    expect(selectTrigger).toHaveAccessibleDescription("Pick one. Required.");

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(checkbox).toHaveAttribute("aria-invalid", "true");
    expect(checkbox).toHaveAccessibleDescription("Consent needed. Must accept.");

    const sw = screen.getByRole("switch", { name: "Notifications" });
    expect(sw).toHaveAttribute("aria-invalid", "true");
    expect(sw).toHaveAccessibleDescription("Email alerts. Toggle failed.");

    const radioGroup = screen.getByRole("radiogroup", { name: "Plan" });
    expect(radioGroup).toHaveAttribute("aria-invalid", "true");
    expect(radioGroup).toHaveAccessibleDescription("Billing tier. Choose a tier.");

    const sliderRoot = document.querySelector("[data-slot='slider']");
    expect(sliderRoot).toHaveAttribute("aria-invalid", "true");
    expect(sliderRoot).toHaveAttribute("data-invalid", "true");
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <Field label="Email" description="Work email." error="Required.">
        <Input type="email" />
      </Field>,
    );
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
