import { useState } from "react";
import { Calendar } from "@gumdrop-ui/react";

export default function Example() {
  const [date, setDate] = useState<Date | null>(new Date());
  return <Calendar value={date} onSelect={setDate} />;
}
