import { Accordion as BaseAccordion } from "@base-ui/react/accordion";
import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ComponentRef,
  type ElementType,
} from "react";
import { cn } from "../../lib/cn";

type StaticClass<T extends ElementType> = Omit<ComponentPropsWithoutRef<T>, "className"> & {
  className?: string;
};

/**
 * Stacked, collapsible sections. Each item needs a unique `value`.
 * Keyboard support (arrows, Home, End, Enter, Space) comes from Base UI.
 *
 * @example
 * <Accordion>
 *   <AccordionItem value="billing">
 *     <AccordionTrigger>Billing</AccordionTrigger>
 *     <AccordionPanel>Invoices go to the owner.</AccordionPanel>
 *   </AccordionItem>
 * </Accordion>
 */
export const Accordion = forwardRef<
  ComponentRef<typeof BaseAccordion.Root>,
  StaticClass<typeof BaseAccordion.Root>
>(function Accordion({ className, ...props }, ref) {
  return (
    <BaseAccordion.Root
      ref={ref}
      data-slot="accordion"
      className={cn("gd-accordion", className)}
      {...props}
    />
  );
});
Accordion.displayName = "Accordion";

export const AccordionItem = forwardRef<
  ComponentRef<typeof BaseAccordion.Item>,
  StaticClass<typeof BaseAccordion.Item>
>(function AccordionItem({ className, ...props }, ref) {
  return (
    <BaseAccordion.Item
      ref={ref}
      data-slot="accordion-item"
      className={cn("gd-accordion__item", className)}
      {...props}
    />
  );
});
AccordionItem.displayName = "AccordionItem";

/** The clickable heading. It wraps the trigger in a heading element for screen readers. */
export const AccordionTrigger = forwardRef<
  ComponentRef<typeof BaseAccordion.Trigger>,
  StaticClass<typeof BaseAccordion.Trigger>
>(function AccordionTrigger({ className, children, ...props }, ref) {
  return (
    <BaseAccordion.Header data-slot="accordion-header" className="gd-accordion__header">
      <BaseAccordion.Trigger
        ref={ref}
        data-slot="accordion-trigger"
        className={cn("gd-accordion__trigger", className)}
        {...props}
      >
        {children}
        <svg
          className="gd-accordion__chevron"
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
});
AccordionTrigger.displayName = "AccordionTrigger";

export const AccordionPanel = forwardRef<
  ComponentRef<typeof BaseAccordion.Panel>,
  StaticClass<typeof BaseAccordion.Panel>
>(function AccordionPanel({ className, ...props }, ref) {
  return (
    <BaseAccordion.Panel
      ref={ref}
      data-slot="accordion-panel"
      className={cn("gd-accordion__panel", className)}
      {...props}
    />
  );
});
AccordionPanel.displayName = "AccordionPanel";
