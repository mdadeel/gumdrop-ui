import { useState } from "react";
import { Badge, Button, Card, Progress } from "@gumdrop-ui/react";

export default function Example() {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card style={{ gap: 15, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}><strong style={{ fontSize: 15 }}>Startup disk</strong><Badge variant="outline">Storage</Badge></div>
      <div><strong style={{ fontSize: 25, letterSpacing: "-.04em" }}>6.8 <span style={{ color: "var(--gd-color-fg-muted)", fontSize: 14, fontWeight: 400, letterSpacing: 0 }}>of 10 GB</span></strong><p style={{ color: "var(--gd-color-fg-muted)", fontSize: 13, margin: "4px 0 0" }}>3.2 GB available</p></div>
      <Progress label="Storage used" value={68} showValue />
      <Button variant="secondary" size="sm" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>{expanded ? "Hide breakdown" : "See breakdown"}</Button>
      {expanded && <p style={{ margin: 0, color: "var(--gd-color-fg-muted)", fontSize: 12 }}>Files: 4.2 GB · Media: 2.6 GB</p>}
    </Card>
  );
}
