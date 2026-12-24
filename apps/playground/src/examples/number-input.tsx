import { Field, NumberInput } from "@gumdrop-ui/react";

export default function Example() {
  return (
    <Field label="Seats per workspace" description="Between 1 and 25, in steps of 5.">
      <NumberInput min={1} max={25} step={5} defaultValue={10} />
    </Field>
  );
}
