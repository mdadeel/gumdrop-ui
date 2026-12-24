import { Tabs, TabsList, TabsPanel, TabsTab } from "@gumdrop-ui/react";
import { addCommand, Code, Command, Window } from "./site";

const usage = (from: string) => `import { Button } from "${from}/button";
import { GumdropProvider } from "${from}/gumdrop-provider";

export function App() {
  return (
    <GumdropProvider accent="#7446b8" radius="lg">
      <Button>Save changes</Button>
    </GumdropProvider>
  );
}`;
const packageUsage = `import "@gumdrop-ui/react/styles.css";
import { Button, GumdropProvider } from "@gumdrop-ui/react";

export function App() {
  return (
    <GumdropProvider accent="#7446b8" radius="lg">
      <Button>Save changes</Button>
    </GumdropProvider>
  );
}`;

export function Install() {
  const origin = window.location.origin;
  return (
    <div className="prose-page">
      <header className="docs__head"><h1>Install</h1><p>Two ways in. Take the source if you plan to change the components. Take the package if you would rather get updates.</p></header>
      <Window title="Add to your project">
        <Tabs defaultValue="source" className="docs__tabs">
          <TabsList aria-label="Install method"><TabsTab value="source">Copy the source</TabsTab><TabsTab value="package">Use the package</TabsTab></TabsList>
          <TabsPanel value="source"><div className="steps">
            <p>Works in any React project with a <code>components.json</code>. If you do not have one yet, run <code>npx shadcn@latest init</code> first.</p>
            <Command command={addCommand("button")} />
            <p>The files land in <code>components/ui/gumdrop</code>, styles included. Import and use them.</p>
            <Code code={usage("@/components/ui/gumdrop")} title="Usage from source" />
            <p>To use short names such as <code>@gumdrop-ui/button</code>, and to let AI tools find the components, add this to <code>components.json</code>.</p>
            <Code code={`"registries": {\n  "@gumdrop-ui": "${origin}/r/{name}.json"\n}`} title="Registry setting" language="json" />
          </div></TabsPanel>
          <TabsPanel value="package"><div className="steps">
            <p>React 18.2 or newer. Tailwind is not required.</p>
            <Command command={`npm install ${origin}/gumdrop-react.tgz`} />
            <p>Import the stylesheet once, then wrap your app.</p>
            <Code code={packageUsage} title="Usage from the package" />
            <p>To update, run the same command again.</p>
          </div></TabsPanel>
        </Tabs>
      </Window>
      <section><h2>Dark mode</h2><p>Follows the system by default. To choose yourself, put <code>class="dark"</code> or <code>class="light"</code> on your <code>html</code> element, or pass <code>theme</code> to the provider. If your site is light only, set <code>light</code> so the controls do not switch on their own.</p></section>
      <section><h2>Next.js</h2><p>Every file is marked <code>"use client"</code>, so you can import components straight into server pages.</p></section>
      <section><h2>Typeface</h2><p>Gumdrop does not download fonts. This site uses Commissioner. Load it yourself, or pass <code>fontFamily</code> to the provider. Without either, your system font is used.</p></section>
      <section><h2>Work on Gumdrop itself</h2><Code code={"git clone https://github.com/mdadeel/gumdrop-ui.git\ncd gumdrop-ui\npnpm install\npnpm dev"} title="Repository setup" language="bash" /></section>
    </div>
  );
}
