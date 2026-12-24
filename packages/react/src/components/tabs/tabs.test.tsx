import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./tabs";

function Sections() {
  return (
    <Tabs defaultValue="overview">
      <TabsList aria-label="Project sections">
        <TabsTab value="overview">Overview</TabsTab>
        <TabsTab value="members">Members</TabsTab>
        <TabsTab value="billing">Billing</TabsTab>
      </TabsList>
      <TabsPanel value="overview">Overview body</TabsPanel>
      <TabsPanel value="members">Members body</TabsPanel>
      <TabsPanel value="billing">Billing body</TabsPanel>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("shows the default panel and marks its tab selected", () => {
    render(<Sections />);
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Overview body");
  });

  it("switches panels on click", async () => {
    const user = userEvent.setup();
    render(<Sections />);
    await user.click(screen.getByRole("tab", { name: "Members" }));
    expect(screen.getByRole("tab", { name: "Members" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Members body");
  });

  it("moves between tabs with the arrow keys", async () => {
    const user = userEvent.setup();
    render(<Sections />);
    act(() => {
      screen.getByRole("tab", { name: "Overview" }).focus();
    });
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tab", { name: "Members" })).toHaveFocus();
  });

  it("applies the gd classes", () => {
    render(<Sections />);
    expect(screen.getByRole("tablist")).toHaveClass("gd-tabs__list");
    expect(screen.getByRole("tab", { name: "Overview" })).toHaveClass("gd-tabs__tab");
  });

  it("forwards refs and sets data-slot attributes", () => {
    const rootRef = createRef<HTMLDivElement>();
    const listRef = createRef<HTMLDivElement>();
    const tabRef = createRef<HTMLButtonElement>();
    const panelRef = createRef<HTMLDivElement>();

    render(
      <Tabs ref={rootRef} defaultValue="a">
        <TabsList ref={listRef} aria-label="Test">
          <TabsTab ref={tabRef} value="a">
            Tab A
          </TabsTab>
        </TabsList>
        <TabsPanel ref={panelRef} value="a">
          Panel A
        </TabsPanel>
      </Tabs>,
    );

    expect(rootRef.current).toBeInstanceOf(HTMLDivElement);
    expect(rootRef.current).toHaveAttribute("data-slot", "tabs");
    expect(listRef.current).toBeInstanceOf(HTMLDivElement);
    expect(listRef.current).toHaveAttribute("data-slot", "tabs-list");
    expect(tabRef.current).toBeInstanceOf(HTMLButtonElement);
    expect(tabRef.current).toHaveAttribute("data-slot", "tabs-tab");
    expect(panelRef.current).toBeInstanceOf(HTMLDivElement);
    expect(panelRef.current).toHaveAttribute("data-slot", "tabs-panel");
  });

  it("has no axe violations", async () => {
    const { container } = render(<Sections />);
    await act(async () => {});
    const results = await axe.run(container, {
      rules: { "color-contrast": { enabled: false }, region: { enabled: false } },
    });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
