import { Button, Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@gumdrop-ui/react";

export default function Example() {
  return (
    <Sheet>
      <SheetTrigger render={<Button variant="secondary">Open panel</Button>} />
      <SheetContent><SheetTitle>Workspace settings</SheetTitle><SheetDescription>Manage your workspace here.</SheetDescription><div><SheetClose render={<Button variant="secondary">Close</Button>} /></div></SheetContent>
    </Sheet>
  );
}
