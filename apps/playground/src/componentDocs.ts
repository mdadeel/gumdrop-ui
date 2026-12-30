/** Hand-written notes. Prop tables are generated from the types; see scripts/props.mjs. */
export type ComponentDoc = {
  anatomy: string;
  accessibility: string;
  minimal?: string;
};

export const componentDocs: Record<string, ComponentDoc> = {
  badge: {
    anatomy: "Badge is a compact span for a short status or label.",
    accessibility: "Make status understandable from the text, not color alone.",
  },
  alert: {
    anatomy: "Compose Alert with AlertTitle and AlertDescription for an inline message.",
    accessibility: "Use role=alert only for messages that need immediate attention. Decorative icons should be hidden from assistive technology.",
  },
  progress: {
    anatomy: "Progress displays determinate or indeterminate progress through Base UI.",
    accessibility: "Give progress a descriptive label; do not rely on the bar alone to communicate status.",
  },
  slider: {
    anatomy: "Slider wraps the Base UI slider for selecting a value within a range.",
    accessibility: "Give the slider a label. Arrow keys, Page Up/Down, Home, and End operate the thumb.",
  },
  pagination: {
    anatomy: "Pagination is controlled: keep the current page in state and update it with onPageChange.",
    accessibility: "The navigation and page controls have accessible names; the current page is identified to assistive technology.",
  },
  textarea: {
    anatomy: "Textarea is a native multiline input. Field can provide label, description, and error associations.",
    accessibility: "Always provide an accessible label. Within a Field, descriptions and errors are associated automatically.",
  },
  avatar: {
    anatomy: "Compose Avatar with AvatarImage and AvatarFallback. The fallback is shown until the image loads or if it fails.",
    accessibility: "Provide appropriate alternative text on AvatarImage and a meaningful fallback.",
  },
  spinner: {
    anatomy: "Spinner is an indeterminate loading indicator.",
    accessibility: "Its label is announced in a status region; describe the operation rather than relying on the animation alone.",
  },
  toggle: {
    anatomy: "Toggle is a button that stays pressed, suitable for filters or formatting controls.",
    accessibility: "Give the toggle a clear label. Its pressed state is exposed to assistive technology.",
  },
  card: {
    anatomy: "Compose Card with CardHeader, CardTitle, CardDescription, CardContent, and CardFooter as needed.",
    accessibility: "Choose a meaningful heading level for the context and keep related content together.",
  },
  button: {
    anatomy: "Button renders a native button. Use its variant for emphasis and its size to fit the context.",
    accessibility: "The visible label is the accessible name. Loading disables the button and sets aria-busy; use disabled when an action is unavailable.",
    minimal: 'import { Button } from "@gumdrop-ui/react";\n\nexport default function Example() {\n  return <Button>Get started</Button>;\n}\n',
  },
  input: {
    anatomy: "Input is a native text input. Field can supply the label, description, and error associations.",
    accessibility: "Always provide an accessible label. Within a Field, descriptions and errors are associated automatically; invalid sets aria-invalid.",
    minimal: 'import { Input } from "@gumdrop-ui/react";\n\nexport default function Example() {\n  return <Input aria-label="Email" type="email" />;\n}\n',
  },
  switch: {
    anatomy: "Switch wraps the Base UI switch and can render its own label and description.",
    accessibility: "Give the switch a descriptive label. Its checked state is exposed to assistive technology; Space toggles it.",
    minimal: 'import { Switch } from "@gumdrop-ui/react";\n\nexport default function Example() {\n  return <Switch label="Notifications" defaultChecked />;\n}\n',
  },
  checkbox: {
    anatomy: "Checkbox wraps the Base UI checkbox and can render its own label and description.",
    accessibility: "Use a clear label for each choice. The label is associated with the control, and Space toggles it.",
  },
  dialog: {
    anatomy: "Compose Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, and DialogClose. Use DialogFooter to group actions.",
    accessibility: "Include a title and description. The modal traps focus, supports Escape, and returns focus to the trigger.",
  },
  tabs: {
    anatomy: "Compose Tabs with a TabsList, TabsTab for each choice, and a matching TabsPanel for each value.",
    accessibility: "Give TabsList an accessible name. Arrow-key navigation and roving focus are provided by Base UI.",
  },
  select: {
    anatomy: "Compose Select, SelectTrigger, SelectValue, SelectContent, and SelectItem. Pass items to the root so the trigger can display labels.",
    accessibility: "Give the trigger an accessible name. Keyboard interaction and typeahead come from Base UI.",
  },
  calendar: {
    anatomy: "Calendar shows a single-month day grid with a labelled header and Previous/Next month buttons.",
    accessibility: "Each day is a labelled button with the full localized date; the displayed month is announced politely, and out-of-range days are disabled.",
  },
  carousel: {
    anatomy: "Compose Carousel with CarouselContent, a CarouselItem per slide, and Previous/Next buttons. Sliding uses CSS scroll-snap; buttons scroll one viewport width.",
    accessibility: "The section renders as a labelled region; Previous and Next buttons have accessible names and can be disabled at the track ends.",
  },
  "number-input": {
    anatomy: "NumberInput pairs a native number input with labeled increment and decrement steppers. Inside a Field, it shares the label, description, and error wiring of Input.",
    accessibility: "The steppers have accessible names and aria-controls; they clamp to min/max and disable at the bounds. The input sets aria-invalid when invalid.",
  },
  "password-input": {
    anatomy: "PasswordInput renders a masked input plus a reveal toggle that swaps the input's type, so focus stays on the same element.",
    accessibility: "The toggle exposes its state with aria-pressed and swaps its accessible name between Show and Hide. Inside a Field, label, description, and error are associated automatically.",
  },
  rating: {
    anatomy: "Rating renders `max` star buttons as a single radiogroup; stars up to the current value are filled.",
    accessibility: "The group is a labelled radiogroup with roving focus. ArrowLeft/ArrowRight (or ArrowDown/ArrowUp), Home, and End move the selection and focus together; only the selected star is checked. Enter or Space selects the focused star. readOnly disables the stars.",
  },
};
