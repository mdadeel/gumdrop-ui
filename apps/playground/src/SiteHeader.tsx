import { Button } from "@gumdrop-ui/react";
import { resolveRoute } from "./routing";
import { repository, useTheme } from "./site";

const links = [["/", "Components"], ["/blocks/", "Blocks"], ["/playground/", "Themes"], ["/getting-started/", "Install"]] as const;

/** The menu bar. */
export function SiteHeader() {
  const [theme, setTheme] = useTheme();
  const route = resolveRoute(window.location.pathname, window.location.hash);
  const current = route.type === "component" || route.type === "home" ? "/" : `/${route.type}/`;
  return (
    <header className="menubar">
      <a className="menubar__brand" href="/" aria-label="Gumdrop home"><span className="gumdrop" aria-hidden="true" />Gumdrop</a>
      <nav aria-label="Main navigation">
        {links.map(([href, label]) => <a key={href} href={href} aria-current={current === href ? "page" : undefined}>{label}</a>)}
      </nav>
      <div className="menubar__end">
        <a className="menubar__repo" href={repository}>GitHub</a>
        <Button size="sm" variant="ghost" onClick={() => setTheme({ mode: theme.mode === "dark" ? "light" : "dark" })}>{theme.mode === "dark" ? "Light" : "Dark"}<span className="sr-only"> mode</span></Button>
      </div>
    </header>
  );
}
