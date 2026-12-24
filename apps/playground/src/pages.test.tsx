import { afterEach, beforeEach, expect, it } from "vitest";
import { cleanup, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { items } from "./site";

const open = (url: string) => { window.history.replaceState(null, "", url); return render(<App />); };
beforeEach(() => localStorage.clear());
afterEach(() => { cleanup(); localStorage.clear(); window.history.replaceState(null, "", "/"); });

it("filters components by search and category, and recovers from no results", async () => {
  const user = userEvent.setup();
  open("/");
  const search = screen.getByRole("searchbox", { name: "Search components" });
  await user.type(search, "dialog");
  expect(screen.getByRole("link", { name: "Alert dialog" })).toHaveAttribute("href", "/components/alert-dialog/");
  expect(screen.queryByRole("link", { name: "Button" })).not.toBeInTheDocument();
  await user.clear(search);
  await user.type(search, "zzz");
  await user.click(screen.getByRole("button", { name: "Show all components" }));
  expect(screen.getByText(`${items.length} of ${items.length}`)).toBeInTheDocument();
  await user.click(within(screen.getByRole("group", { name: "Component categories" })).getByRole("button", { name: /^Blocks/ }));
  expect(screen.queryByRole("link", { name: "Button" })).not.toBeInTheDocument();
});

it("keeps saved components between visits", async () => {
  const user = userEvent.setup();
  const first = open("/");
  await user.click(screen.getByRole("button", { name: "Save Button" }));
  first.unmount();
  open("/");
  await user.click(screen.getByRole("button", { name: /^Saved/ }));
  expect(screen.getByRole("link", { name: "Button" })).toBeInTheDocument();
  expect(screen.queryByRole("link", { name: "Card" })).not.toBeInTheDocument();
});

it("lets visitors change props and writes the matching code", async () => {
  const user = userEvent.setup();
  open("/components/button/");
  expect(screen.getByRole("heading", { name: "Button", level: 1 })).toBeInTheDocument();
  await user.click(screen.getByRole("switch", { name: "disabled" }));
  expect(screen.getByRole("button", { name: "Save changes" })).toBeDisabled();
  await waitFor(() => expect(screen.getByLabelText("Button code")).toHaveTextContent("<Button disabled>Save changes</Button>"));
  expect(screen.getByText(/shadcn@latest add .*\/r\/button\.json/)).toBeInTheDocument();
  expect(within(screen.getByRole("table", { name: "Button props" })).getByText("loading")).toBeInTheDocument();
});

it("opens every component page", () => {
  for (const item of items) {
    const { unmount } = open(`/components/${item.id}/`);
    expect(screen.getByRole("heading", { name: item.title, level: 1 })).toBeInTheDocument();
    unmount();
  }
}, 60_000);

it("explains an unknown address", () => {
  open("/components/nope/");
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument();
});
