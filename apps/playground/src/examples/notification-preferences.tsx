import { Card, Switch } from "@gumdrop-ui/react";

export default function Example() {
  return (
    <Card style={{ gap: 14, width: "100%" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}><div><strong style={{ fontSize: 15 }}>Notifications</strong><p style={{ margin: "3px 0 0", color: "var(--gd-color-fg-muted)", fontSize: 12 }}>Choose what reaches your inbox.</p></div></div>
      <div style={{ height: 1, background: "var(--gd-color-border)" }} />
      <Switch label="Project updates" description="When something needs your attention." defaultChecked />
      <Switch label="Weekly digest" description="A summary every Monday." />
      <p style={{ margin: 0, color: "var(--gd-color-fg-muted)", fontSize: 12 }}>Changes are local to this preview.</p>
    </Card>
  );
}
