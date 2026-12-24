import { useState } from "react";
import { Button, Card } from "@gumdrop-ui/react";

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card style={{ width: "100%", gap: 15, background: "var(--gd-color-accent)", color: "var(--gd-color-accent-fg)" }}>
      <span style={{ fontSize: 13 }}>New in version 2</span>
      <div><strong style={{ fontFamily: "Georgia, serif", fontWeight: 400, fontSize: 24, lineHeight: 1.15, display: "block" }}>Two windows, side by side.</strong><p style={{ fontSize: 13, lineHeight: 1.5, margin: "9px 0 0" }}>Drag one window beside another and work in both.</p></div>
      <Button size="sm" variant="secondary" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Show less" : "See what's new"}</Button>
      {expanded && <p style={{ fontSize: 12, margin: 0, lineHeight: 1.5 }}>Each window keeps its own scroll position and selection.</p>}
    </Card>
  );
}
