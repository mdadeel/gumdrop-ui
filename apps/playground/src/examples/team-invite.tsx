import { useState, type ChangeEvent } from "react";
import { Button, Card, Field, Input } from "@gumdrop-ui/react";

export default function Example() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return (
    <Card style={{ width: "100%", gap: 14 }}>
      <div><strong style={{ fontSize: 17 }}>Invite a teammate</strong><p style={{ margin: "5px 0 0", color: "var(--gd-color-fg-muted)", fontSize: 13, lineHeight: 1.5 }}>They get access as soon as they accept.</p></div>
      <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} style={{ display: "grid", gap: 12 }}>
        <Field label="Email address"><Input type="email" placeholder="name@company.com" value={email} required onChange={(event: ChangeEvent<HTMLInputElement>) => { setEmail(event.target.value); setSubmitted(false); }} /></Field>
        <Button type="submit" fullWidth>Prepare invite</Button>
      </form>
      <span role="status" style={{ color: "var(--gd-color-fg-muted)", fontSize: 12 }}>{submitted ? `Demo ready for ${email}. No email was sent.` : "Demo only. No email will be sent."}</span>
    </Card>
  );
}
