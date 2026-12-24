import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";

/** Base UI props with a plain-string className (we merge classes ourselves). */
type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Modal dialog. Focus is trapped while open, Escape closes it, and focus
 * returns to the trigger. Built on Base UI for the accessibility behavior.
 *
 * @example
 * <Dialog>
 *   <DialogTrigger render={<Button variant="secondary">Delete</Button>} />
 *   <DialogContent>
 *     <DialogTitle>Delete project?</DialogTitle>
 *     <DialogDescription>This cannot be undone.</DialogDescription>
 *     <DialogFooter>
 *       <DialogClose render={<Button variant="ghost">Cancel</Button>} />
 *       <Button variant="danger">Delete</Button>
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 */
export const Dialog = BaseDialog.Root;

export const DialogTrigger = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof BaseDialog.Trigger>
>(function DialogTrigger(props, ref) {
  return <BaseDialog.Trigger ref={ref} data-slot="dialog-trigger" {...props} />;
});
DialogTrigger.displayName = "DialogTrigger";

export const DialogClose = forwardRef<
  ComponentRef<typeof BaseDialog.Close>,
  ComponentPropsWithoutRef<typeof BaseDialog.Close>
>(function DialogClose(props, ref) {
  return <BaseDialog.Close ref={ref} data-slot="dialog-close" {...props} />;
});
DialogClose.displayName = "DialogClose";

export const DialogContent = forwardRef<
  ComponentRef<typeof BaseDialog.Popup>,
  StaticClass<typeof BaseDialog.Popup>
>(function DialogContent({ className, children, ...props }, ref) {
  const root = useGumdropRoot();
  return (
    <BaseDialog.Portal container={root ?? undefined}>
      <BaseDialog.Backdrop data-slot="dialog-backdrop" className="gd-dialog__backdrop" />
      <BaseDialog.Popup
        ref={ref}
        data-slot="dialog-content"
        className={cn("gd-dialog", className)}
        {...props}
      >
        {children}
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
});
DialogContent.displayName = "DialogContent";

export const DialogTitle = forwardRef<
  ComponentRef<typeof BaseDialog.Title>,
  StaticClass<typeof BaseDialog.Title>
>(function DialogTitle({ className, ...props }, ref) {
  return (
    <BaseDialog.Title
      ref={ref}
      data-slot="dialog-title"
      className={cn("gd-dialog__title", className)}
      {...props}
    />
  );
});
DialogTitle.displayName = "DialogTitle";

export const DialogDescription = forwardRef<
  ComponentRef<typeof BaseDialog.Description>,
  StaticClass<typeof BaseDialog.Description>
>(function DialogDescription({ className, ...props }, ref) {
  return (
    <BaseDialog.Description
      ref={ref}
      data-slot="dialog-description"
      className={cn("gd-dialog__description", className)}
      {...props}
    />
  );
});
DialogDescription.displayName = "DialogDescription";

export const DialogFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function DialogFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="dialog-footer"
        className={cn("gd-dialog__footer", className)}
        {...props}
      />
    );
  },
);
DialogFooter.displayName = "DialogFooter";
