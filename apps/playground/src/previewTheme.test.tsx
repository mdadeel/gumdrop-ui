import { afterEach, beforeEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "./App";
import { defaultAccent, defaultPreviewTheme, readPreviewTheme, themeAsCss, themeAsReact, themeStorageKey } from "./previewTheme";

beforeEach(() => { localStorage.clear(); window.history.replaceState(null, "", "/playground/"); });
afterEach(() => { cleanup(); localStorage.clear(); window.history.replaceState(null, "", "/"); });

it("themes the whole site, remembers the choice on other pages, and resets", async () => {
  const user = userEvent.setup();
  const first = render(<App />);
  await user.click(await screen.findByRole("button", { name: "Grape" }));
  for (const name of ["Flat", "Roomy", "Dark"]) await user.click(screen.getByRole("button", { name }));
  expect(readPreviewTheme()).toMatchObject({ accent: "#7446b8", finish: "flat", density: "comfortable", mode: "dark" });
  first.unmount();

  window.history.replaceState(null, "", "/components/button/");
  const second = render(<App />);
  const root = document.querySelector(".site")!;
  expect(root).toHaveAttribute("data-theme", "dark");
  expect(root).toHaveAttribute("data-finish", "flat");
  second.unmount();

  window.history.replaceState(null, "", "/playground/");
  render(<App />);
  await user.click(await screen.findByRole("button", { name: "Reset theme" }));
  expect(readPreviewTheme()).toEqual(defaultPreviewTheme);
}, 30_000);

it("follows the system color mode until one is picked", async () => {
  render(<App />);
  await userEvent.click(await screen.findByRole("button", { name: "Grape" }));
  expect(JSON.parse(localStorage.getItem(themeStorageKey)!)).toEqual({ accent: "#7446b8" });
});

it("ignores corrupt or invalid stored settings", () => {
  localStorage.setItem(themeStorageKey, "not-json");
  expect(readPreviewTheme()).toEqual(defaultPreviewTheme);
  localStorage.setItem(themeStorageKey, JSON.stringify({ accent: "invalid", radius: "huge", mode: "sepia", font: "unknown" }));
  expect(readPreviewTheme()).toEqual(defaultPreviewTheme);
});

it("exports only what differs from the defaults", () => {
  const theme = { ...defaultPreviewTheme, accent: "#7446b8", finish: "flat" as const };
  expect(themeAsReact(theme)).toContain('accent="#7446b8"');
  expect(themeAsReact(theme)).not.toContain("density");
  expect(themeAsCss(theme)).toContain("--gd-color-accent: #7446b8;");
  expect(themeAsCss(theme)).toContain('data-finish="flat"');
});

it("keeps the hex field in step with the accent picked elsewhere and with reset", async () => {
  const user = userEvent.setup();
  render(<App />);
  const hex = await screen.findByRole("textbox", { name: "Hex value" });
  await user.click(screen.getByRole("button", { name: "Grape" }));
  expect(hex).toHaveValue("#7446b8");
  await user.click(screen.getByRole("button", { name: "Reset theme" }));
  expect(hex).toHaveValue(defaultAccent);
}, 30_000);
