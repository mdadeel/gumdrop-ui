import { createContext, lazy, Suspense, useContext, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { Button, GumdropProvider, ToastProvider } from "@gumdrop-ui/react";
import catalog from "./catalog.json";
import { SiteHeader } from "./SiteHeader";
import { providerProps, readPreviewTheme, savePreviewTheme, type PreviewTheme } from "./previewTheme";

export type Item = { id: string; title: string; description: string; category: string; source?: string; guidance: string; size?: string };
export const items = catalog as Item[];
export const controls = items.filter((item) => item.category !== "Blocks");
export const patterns = items.filter((item) => item.category === "Blocks");
export const categories = [...new Set([...controls, ...patterns].map((item) => item.category))];
export const repository = "https://github.com/mdadeel/gumdrop-ui";

const modules = import.meta.glob<{ default: ComponentType }>("./examples/*.tsx", { eager: true });
const sources = import.meta.glob<string>("./examples/*.tsx", { eager: true, query: "?raw", import: "default" });
export const exampleFor = (id: string) => modules[`./examples/${id}.tsx`]!.default;
export const exampleSource = (id: string) => sources[`./examples/${id}.tsx`]!;
export const addCommand = (id: string) => `npx shadcn@latest add ${window.location.origin}/r/${id}.json`;

const ThemeContext = createContext<[PreviewTheme, (patch: Partial<PreviewTheme>) => void] | null>(null);
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error("useTheme needs SiteFrame");
  return value;
}

/** The site is a customer of its own library: one provider themes every page, chrome included. */
export function SiteFrame({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(readPreviewTheme);
  useEffect(() => { document.documentElement.style.colorScheme = theme.mode; }, [theme.mode]);
  const change = (patch: Partial<PreviewTheme>) => { setTheme((now) => ({ ...now, ...patch })); savePreviewTheme(patch); };
  return (
    <ThemeContext.Provider value={[theme, change]}>
      <GumdropProvider {...providerProps(theme)} className="site">
        <ToastProvider>
          <a className="skip-link" href="#content">Skip to content</a>
          <SiteHeader />
          <main id="content" tabIndex={-1}>{children}</main>
          <footer className="site-footer">
            <span>Gumdrop is free and MIT licensed.</span>
            <a href={repository}>Source on GitHub</a>
            <a href={`${repository}/issues`}>Report a problem</a>
          </footer>
        </ToastProvider>
      </GumdropProvider>
    </ThemeContext.Provider>
  );
}

/** A desktop window. The title bar is the site's one recurring ornament. */
export function Window({ title, tools, className = "", children, as: Title = "h2" }: { title: string; tools?: ReactNode; className?: string; children: ReactNode; as?: "h2" | "h3" | "p" }) {
  return (
    <section className={`window ${className}`} aria-label={title}>
      <div className="window__bar"><Title className="window__title">{title}</Title>{tools}</div>
      {children}
    </section>
  );
}

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  // Reset when the text changes, during render rather than in an effect (no extra render).
  const [copiedText, setCopiedText] = useState(text);
  if (copiedText !== text) { setCopiedText(text); setStatus("idle"); }
  async function copy() {
    try { await navigator.clipboard.writeText(text); setStatus("copied"); } catch { setStatus("error"); }
  }
  return <>
    <Button size="sm" variant="secondary" onClick={copy}>{status === "copied" ? "Copied" : label}</Button>
    <span className="sr-only" role="status">{status === "copied" ? "Copied to clipboard" : ""}</span>
    {status === "error" && <span className="copy-error" role="alert">Copying is blocked. Select the code instead.</span>}
  </>;
}

const CodeViewer = lazy(() => import("./CodeViewer"));
export function Code({ code, title, language = "tsx" }: { code: string; title: string; language?: string }) {
  const text = code.replace(/\r\n/g, "\n");
  return <div className="code">
    <div className="code__copy"><CopyButton text={text} label="Copy code" /></div>
    {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The code block scrolls, so it must be keyboard focusable. */}
    <Suspense fallback={<pre tabIndex={0} aria-label={title}><code>{text}</code></pre>}><CodeViewer code={text} title={title} language={language} /></Suspense>
  </div>;
}

/** One line to paste into a terminal. */
export function Command({ command }: { command: string }) {
  // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- A long command scrolls sideways, so it must be keyboard focusable.
  return <div className="command"><code tabIndex={0}>{command}</code><CopyButton text={command} /></div>;
}
