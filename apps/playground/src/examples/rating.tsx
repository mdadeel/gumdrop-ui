import { useState } from "react";
import { Rating } from "@gumdrop-ui/react";

export default function Example() {
  const [value, setValue] = useState(3);
  return <Rating aria-label="Your rating" value={value} onChange={setValue} />;
}
