import { Tabs, TabsList, TabsPanel, TabsTab } from "@gumdrop-ui/react";
import { ThemePanel } from "./ThemePanel";
import { themeAsCss, themeAsReact } from "./previewTheme";
import { Code, exampleFor, useTheme, Window } from "./site";

const shown = ["button", "pricing-plan", "tabs", "input", "select", "project-overview", "slider", "switch", "table", "radio", "team-invite", "toggle", "alert", "dropdown-menu", "dialog", "pagination", "storage-usage", "accordion"];

export function ThemePage() {
  const [theme] = useTheme();
  return (
    <div className="themes">
      <div className="themes__side">
        <Window title="Control panel" as="p"><ThemePanel full /></Window>
        <Window title="Your theme" as="p">
          <Tabs defaultValue="react" className="docs__tabs">
            <TabsList aria-label="Theme format"><TabsTab value="react">React</TabsTab><TabsTab value="css">CSS</TabsTab></TabsList>
            <TabsPanel value="react"><Code code={themeAsReact(theme)} title="Theme as React" /></TabsPanel>
            <TabsPanel value="css"><Code code={themeAsCss(theme)} title="Theme as CSS" language="css" /></TabsPanel>
          </Tabs>
        </Window>
      </div>
      <div className="themes__main">
        <header className="docs__head"><h1>Themes</h1><p>Change the settings, try the controls, then copy the result into your project. Your theme is remembered on this device.</p></header>
        <div className="masonry">{shown.map((id) => { const Example = exampleFor(id); return <div key={id} className="masonry__item"><Example /></div>; })}</div>
      </div>
    </div>
  );
}
