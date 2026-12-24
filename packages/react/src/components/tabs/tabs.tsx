import { Tabs as BaseTabs } from "@base-ui/react/tabs";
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
 * Tabs with arrow-key navigation and roving focus from Base UI.
 *
 * @example
 * <Tabs defaultValue="overview">
 *   <TabsList aria-label="Project sections">
 *     <TabsTab value="overview">Overview</TabsTab>
 *     <TabsTab value="members">Members</TabsTab>
 *   </TabsList>
 *   <TabsPanel value="overview">…</TabsPanel>
 *   <TabsPanel value="members">…</TabsPanel>
 * </Tabs>
 */
export const Tabs = forwardRef<
  ComponentRef<typeof BaseTabs.Root>,
  StaticClass<typeof BaseTabs.Root>
>(function Tabs(props, ref) {
  return <BaseTabs.Root ref={ref} data-slot="tabs" {...props} />;
});
Tabs.displayName = "Tabs";

export const TabsList = forwardRef<
  ComponentRef<typeof BaseTabs.List>,
  StaticClass<typeof BaseTabs.List>
>(function TabsList({ className, ...props }, ref) {
  return (
    <BaseTabs.List
      ref={ref}
      data-slot="tabs-list"
      className={cn("gd-tabs__list", className)}
      {...props}
    />
  );
});
TabsList.displayName = "TabsList";

export const TabsTab = forwardRef<
  ComponentRef<typeof BaseTabs.Tab>,
  StaticClass<typeof BaseTabs.Tab>
>(function TabsTab({ className, ...props }, ref) {
  return (
    <BaseTabs.Tab
      ref={ref}
      data-slot="tabs-tab"
      className={cn("gd-tabs__tab", className)}
      {...props}
    />
  );
});
TabsTab.displayName = "TabsTab";

export const TabsPanel = forwardRef<
  ComponentRef<typeof BaseTabs.Panel>,
  StaticClass<typeof BaseTabs.Panel>
>(function TabsPanel({ className, ...props }, ref) {
  return (
    <BaseTabs.Panel
      ref={ref}
      data-slot="tabs-panel"
      className={cn("gd-tabs__panel", className)}
      {...props}
    />
  );
});
TabsPanel.displayName = "TabsPanel";
