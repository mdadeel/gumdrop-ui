import { getAccentPalette, isHexColor, type GumdropDensity, type GumdropFinish, type GumdropRadius, type GumdropTheme } from "@gumdrop-ui/react";

export type PreviewTheme = { accent?: string; radius: GumdropRadius; font: "default" | "system"; mode: GumdropTheme; finish: GumdropFinish; density: GumdropDensity };

const pageMode: GumdropTheme = globalThis.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
export const defaultPreviewTheme: PreviewTheme = { accent: undefined, radius: "md", font: "default", mode: pageMode, finish: "gel", density: "default" };
export const themeStorageKey = "gumdrop-preview-theme";
export const systemFont = "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
export const defaultAccent = "#0a7690";

export const options = {
  radius: ["none", "sm", "md", "lg", "full"],
  finish: ["gel", "flat"],
  density: ["compact", "default", "comfortable"],
  font: ["default", "system"],
  mode: ["light", "dark"],
} as const satisfies { [K in Exclude<keyof PreviewTheme, "accent">]: readonly PreviewTheme[K][] };

function readStored(): Record<string, unknown> {
  try {
    const saved = JSON.parse(localStorage.getItem(themeStorageKey) || "null");
    return saved && typeof saved === "object" ? saved : {};
  } catch { return {}; }
}

export function readPreviewTheme(): PreviewTheme {
  const theme = { ...defaultPreviewTheme };
  const saved = readStored();
  if (typeof saved.accent === "string" && isHexColor(saved.accent)) theme.accent = saved.accent;
  for (const key of Object.keys(options) as (keyof typeof options)[])
    if ((options[key] as readonly unknown[]).includes(saved[key])) Object.assign(theme, { [key]: saved[key] });
  return theme;
}

/** Stores only what the visitor chose, so the color mode keeps following the system until they pick one. */
export function savePreviewTheme(patch: Partial<PreviewTheme>) {
  try { localStorage.setItem(themeStorageKey, JSON.stringify({ ...readStored(), ...patch })); } catch { /* Preview still works without storage. */ }
}

export const providerProps = (theme: PreviewTheme) => ({
  accent: theme.accent, radius: theme.radius, finish: theme.finish, density: theme.density, theme: theme.mode,
  fontFamily: theme.font === "system" ? systemFont : undefined,
});

/** The provider tag for a theme, listing only what differs from the defaults. */
export function themeAsReact(theme: PreviewTheme): string {
  const props = [
    theme.accent && `accent="${theme.accent}"`,
    theme.radius !== "md" && `radius="${theme.radius}"`,
    theme.finish !== "gel" && `finish="${theme.finish}"`,
    theme.density !== "default" && `density="${theme.density}"`,
    theme.font === "system" && `fontFamily="${systemFont}"`,
    `theme="${theme.mode}"`,
  ].filter(Boolean);
  return `<GumdropProvider\n${props.map((p) => `  ${p}`).join("\n")}\n>\n  <App />\n</GumdropProvider>`;
}

const densityScale = { compact: "0.86", default: "1", comfortable: "1.14" };
/** The same theme as plain CSS, for projects that would rather not use the provider. */
export function themeAsCss(theme: PreviewTheme): string {
  const vars = [`--gd-radius-base: var(--gd-radius-${theme.radius});`, `--gd-density: ${densityScale[theme.density]};`];
  if (theme.accent) {
    const p = getAccentPalette(theme.accent);
    vars.unshift(`--gd-color-accent: ${p.accent};`, `--gd-color-accent-fg: ${p.accentForeground};`, `--gd-color-accent-hover: ${p.accentHover};`, `--gd-color-ring: color-mix(in oklab, ${p.accent} var(--gd-accent-mix), var(--gd-color-fg));`);
  }
  if (theme.font === "system") vars.push(`--gd-font-sans: ${systemFont};`);
  return `/* On your html element: class="${theme.mode}"${theme.finish === "flat" ? ' data-finish="flat"' : ""} */\nhtml:root {\n${vars.map((v) => `  ${v}`).join("\n")}\n}`;
}
