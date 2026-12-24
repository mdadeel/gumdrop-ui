import { Link } from "@gumdrop-ui/react";

export default function Example() {
  return (
    <div style={{ display: "flex", gap: 16 }}><Link href="https://github.com/mdadeel/gumdrop-ui">View repository</Link><Link href="https://github.com/mdadeel/gumdrop-ui" underline="hover">Learn more</Link></div>
  );
}
