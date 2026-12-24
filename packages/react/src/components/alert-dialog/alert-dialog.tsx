import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";
import { useGumdropRoot } from "../../provider/gumdrop-provider";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Confirmation dialog for destructive or irreversible actions. Unlike Dialog,
 * a click on the backdrop does not dismiss it. The user must choose an action.
 * Styled like Dialog. Focus trap, Escape, and focus return come from Base UI.
 *
 * @example
 * <AlertDialog>
 *   <AlertDialogTrigger render={<Button variant="danger">Delete project</Button>} />
 *   <AlertDialogContent>
 *     <AlertDialogTitle>Delete this project?</AlertDialogTitle>
 *     <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
 *     <AlertDialogFooter>
 *       <AlertDialogClose render={<Button variant="ghost">Cancel</Button>} />
 *       <Button variant="danger">Delete</Button>
 *     </AlertDialogFooter>
 *   </AlertDialogContent>
 * </AlertDialog>
 */
export const AlertDialog = BaseAlertDialog.Root;

export const AlertDialogTrigger = forwardRef<
  ComponentRef<typeof BaseAlertDialog.Trigger>,
  ComponentPropsWithoutRef<typeof BaseAlertDialog.Trigger>
>(function AlertDialogTrigger(props, ref) {
  return <BaseAlertDialog.Trigger ref={ref} data-slot="alert-dialog-trigger" {...props} />;
});
AlertDialogTrigger.displayName = "AlertDialogTrigger";

export const AlertDialogClose = forwardRef<
  ComponentRef<typeof BaseAlertDialog.Close>,
  ComponentPropsWithoutRef<typeof BaseAlertDialog.Close>
>(function AlertDialogClose(props, ref) {
  return <BaseAlertDialog.Close ref={ref} data-slot="alert-dialog-close" {...props} />;
});
AlertDialogClose.displayName = "AlertDialogClose";

export const AlertDialogContent = forwardRef<
  ComponentRef<typeof BaseAlertDialog.Popup>,
  StaticClass<typeof BaseAlertDialog.Popup>
>(function AlertDialogContent({ className, children, ...props }, ref) {
  const root = useGumdropRoot();
  return (
    <BaseAlertDialog.Portal container={root ?? undefined}>
      <BaseAlertDialog.Backdrop
        data-slot="alert-dialog-backdrop"
        className="gd-dialog__backdrop"
      />
      <BaseAlertDialog.Popup
        ref={ref}
        role="alertdialog"
        data-slot="alert-dialog-content"
        className={cn("gd-dialog", className)}
        {...props}
      >
        {children}
      </BaseAlertDialog.Popup>
    </BaseAlertDialog.Portal>
  );
});
AlertDialogContent.displayName = "AlertDialogContent";

export const AlertDialogTitle = forwardRef<
  ComponentRef<typeof BaseAlertDialog.Title>,
  StaticClass<typeof BaseAlertDialog.Title>
>(function AlertDialogTitle({ className, ...props }, ref) {
  return (
    <BaseAlertDialog.Title
      ref={ref}
      data-slot="alert-dialog-title"
      className={cn("gd-dialog__title", className)}
      {...props}
    />
  );
});
AlertDialogTitle.displayName = "AlertDialogTitle";

export const AlertDialogDescription = forwardRef<
  ComponentRef<typeof BaseAlertDialog.Description>,
  StaticClass<typeof BaseAlertDialog.Description>
>(function AlertDialogDescription({ className, ...props }, ref) {
  return (
    <BaseAlertDialog.Description
      ref={ref}
      data-slot="alert-dialog-description"
      className={cn("gd-dialog__description", className)}
      {...props}
    />
  );
});
AlertDialogDescription.displayName = "AlertDialogDescription";

export const AlertDialogFooter = forwardRef<HTMLDivElement, ComponentPropsWithoutRef<"div">>(
  function AlertDialogFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        data-slot="alert-dialog-footer"
        className={cn("gd-dialog__footer", className)}
        {...props}
      />
    );
  },
);
AlertDialogFooter.displayName = "AlertDialogFooter";
