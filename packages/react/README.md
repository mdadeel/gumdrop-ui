# @gumdrop-ui/react

Accessible React components with a tactile, themeable finish. Built on Base UI. No Tailwind required.

```tsx
import "@gumdrop-ui/react/styles.css";
import { Button, GumdropProvider } from "@gumdrop-ui/react";

export function App() {
  return (
    <GumdropProvider accent="#7446b8" radius="lg" finish="gel" density="default">
      <Button>Save changes</Button>
    </GumdropProvider>
  );
}
```

Documentation: https://gumdrop-ui.mdadeel125.workers.dev/
