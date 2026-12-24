import { AspectRatio } from "@gumdrop-ui/react";

export default function Example() {
  return (
    <AspectRatio ratio={16 / 9} style={{ background: "var(--gd-color-surface-overlay)", boxShadow: "inset 0 0 0 1px var(--gd-color-border)", borderRadius: 8, display: "grid", placeItems: "center" }}><span>16 : 9</span></AspectRatio>
  );
}
