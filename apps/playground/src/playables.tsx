import type { ComponentType } from "react";
import * as gd from "@gumdrop-ui/react";
import generated from "./generated/props.json";
import type { Item } from "./site";

export type PropRow = { name: string; type: string; options?: string[]; defaultValue: string; description: string; own: boolean };
const byModule = generated as unknown as Record<string, Record<string, PropRow[]>>;
const pascal = (id: string) => id.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase());

/** Prop tables for every part of a component. Shared modules (choice) list only the matching part. */
export function propsFor(item: Item): [string, PropRow[]][] {
  const parts = Object.entries(byModule[item.source ?? `${item.id}/${item.id}`] ?? {});
  return item.source ? parts.filter(([name]) => name === pascal(item.id)) : parts;
}

type Playable = { props?: Record<string, unknown>; children?: string; extra?: string[] };
/** Components that make sense as a single tag. Their controls come from the generated prop rows. */
const playables: Record<string, Playable> = {
  button: { children: "Save changes", extra: ["disabled"] },
  badge: { children: "New" },
  input: { props: { placeholder: "you@example.com", "aria-label": "Email" }, extra: ["disabled"] },
  textarea: { props: { placeholder: "Write a note", "aria-label": "Note" }, extra: ["disabled"] },
  switch: { props: { label: "Sounds", defaultChecked: true }, extra: ["disabled"] },
  checkbox: { props: { label: "Show balloons", defaultChecked: true }, extra: ["disabled"] },
  slider: { props: { label: "Volume", defaultValue: 64 }, extra: ["disabled"] },
  progress: { props: { label: "Copying", value: 64 } },
  spinner: {},
  toggle: { children: "Bold", extra: ["disabled"] },
  link: { props: { href: "#" }, children: "Read the guide" },
  rating: { props: { defaultValue: 3 } },
  "number-input": { props: { defaultValue: 4, "aria-label": "Quantity" }, extra: ["disabled"] },
  "password-input": { props: { defaultValue: "platinum", "aria-label": "Password" }, extra: ["disabled"] },
};

export function playableFor(item: Item) {
  const playable = playables[item.id];
  if (!playable) return null;
  const name = pascal(item.id);
  const rows = propsFor(item)[0]?.[1] ?? [];
  const controls = rows.filter((row) => row.own && (row.options || row.type === "boolean"));
  for (const extra of playable.extra ?? []) controls.push({ name: extra, type: "boolean", defaultValue: "false", description: "", own: false });
  return { ...playable, name, controls, Component: (gd as unknown as Record<string, ComponentType<Record<string, unknown>>>)[name]! };
}

/** `<Button variant="danger">Save changes</Button>`, leaving out anything still at its default. */
export function toJsx(name: string, props: Record<string, unknown>, children: string | undefined, rows: PropRow[]): string {
  const attrs = Object.entries(props).flatMap(([key, value]) => {
    const fallback = rows.find((row) => row.name === key)?.defaultValue;
    if (value === undefined || JSON.stringify(value) === fallback || (value === false && !fallback)) return [];
    return value === true ? [key] : [`${key}=${typeof value === "string" ? `"${value}"` : `{${JSON.stringify(value)}}`}`];
  });
  const open = [name, ...attrs].join(" ");
  return `import { ${name} } from "@gumdrop-ui/react";\n\n${children ? `<${open}>${children}</${name}>` : `<${open} />`}`;
}
