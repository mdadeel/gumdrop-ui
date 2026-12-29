import { useEffect, useMemo, useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsList, TabsPanel, TabsTab } from "@gumdrop-ui/react";
import { componentDocs } from "./componentDocs";
import { playableFor, propsFor, toJsx } from "./playables";
import { addCommand, categories, Code, Command, exampleFor, exampleSource, items, repository, Window, type Item } from "./site";

const librarySource = import.meta.glob<string>(["../../../packages/react/src/components/*/*.tsx", "!**/*.test.tsx"], { query: "?raw", import: "default" });

function ComponentList({ current }: { current: string }) {
  return (
    <nav className="component-list" aria-label="Components">
      {categories.map((category) => (
        <div key={category}><h2>{category}</h2>
          {items.filter((item) => item.category === category).map((item) => <a key={item.id} href={`/components/${item.id}/`} aria-current={item.id === current ? "page" : undefined}>{item.title}</a>)}
        </div>
      ))}
    </nav>
  );
}

function Customizer({ playable }: { playable: NonNullable<ReturnType<typeof playableFor>> }) {
  const { Component, controls, children, name } = playable;
  const [props, setProps] = useState<Record<string, unknown>>(playable.props ?? {});
  const set = (key: string, value: unknown) => setProps((now) => ({ ...now, [key]: value }));
  const read = (fallback: string) => fallback.replace(/^"|"$/g, "");
  return <>
    <div className="customizer">
      <div className="stage stage--live"><div className="stage__inner"><Component {...props}>{children}</Component></div></div>
      <div className="customizer__controls" role="group" aria-label={`${name} props`}>
        {controls.map((row) => row.options ? (
          <div className="prop" key={row.name}>
            <span>{row.name}</span>
            <Select value={(props[row.name] as string) ?? read(row.defaultValue)} onValueChange={(value) => set(row.name, value)}>
              <SelectTrigger aria-label={row.name}><SelectValue /></SelectTrigger>
              <SelectContent>{row.options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        ) : <Switch key={row.name} className="prop" label={row.name} checked={Boolean(props[row.name] ?? row.defaultValue === "true")} onCheckedChange={(value) => set(row.name, value)} />)}
      </div>
    </div>
    <Code code={toJsx(name, props, children, controls)} title={`${name} code`} />
  </>;
}

function LibrarySource({ item }: { item: Item }) {
  const [code, setCode] = useState("");
  const path = `${item.source ?? `${item.id}/${item.id}`}.tsx`;
  useEffect(() => { void librarySource[`../../../packages/react/src/components/${path}`]?.().then(setCode); }, [path]);
  return code ? <Code code={code} title={`${item.title} component source`} /> : <p className="loading" role="status">Loading source</p>;
}

export function ComponentPage({ item }: { item: Item }) {
  const Example = exampleFor(item.id);
  const playable = useMemo(() => playableFor(item), [item]);
  const doc = componentDocs[item.id];
  const isPattern = item.category === "Blocks";
  const tables = isPattern ? [] : propsFor(item);
  const at = items.indexOf(item);
  const neighbors = [items[at - 1], items[at + 1]];
  return (
    <div className="docs">
      <ComponentList current={item.id} />
      <div className="docs__main">
        <header className="docs__head"><h1>{item.title}</h1><p>{item.description}</p></header>

        <Window title={isPattern ? "Preview" : `Try ${item.title.toLowerCase()}`}>
          <Tabs defaultValue={playable ? "customize" : "example"} className="docs__tabs">
            <TabsList aria-label={`${item.title} views`}>
              {playable && <TabsTab value="customize">Customize</TabsTab>}
              <TabsTab value="example">Example</TabsTab>
              <TabsTab value="code">Example code</TabsTab>
              {!isPattern && <TabsTab value="source">Component source</TabsTab>}
            </TabsList>
            {playable && <TabsPanel value="customize"><Customizer playable={playable} /></TabsPanel>}
            {/* eslint-disable-next-line react-hooks/static-components -- exampleFor returns a module-level component from an eager import.meta.glob, so it is the same component on every render. */}
            <TabsPanel value="example"><div className="stage stage--live"><div className="stage__inner"><Example /></div></div></TabsPanel>
            <TabsPanel value="code"><Code code={exampleSource(item.id)} title={`${item.title} example source`} /></TabsPanel>
            {!isPattern && <TabsPanel value="source"><LibrarySource item={item} /></TabsPanel>}
          </Tabs>
        </Window>

        <section><h2>Install</h2>
          <p>Copies the source and its styles into your project.</p>
          <Command command={addCommand(item.id)} />
          <p>Using the package instead? It is already in there. <a href="/getting-started/">Set up the package</a></p>
        </section>

        <section><h2>Usage</h2><p>{item.guidance}</p>{doc && <p>{doc.anatomy}</p>}</section>
        {doc && <section><h2>Accessibility</h2><p>{doc.accessibility}</p></section>}

        {tables.length > 0 && <section><h2>Props</h2>
          <p>Each part also accepts <code>className</code>, <code>style</code>, <code>ref</code> and the attributes of the element it renders.</p>
          {tables.map(([name, rows]) => (
            <div key={name} className="props"><h3>{name}</h3>
              <Table aria-label={`${name} props`}><TableHeader><TableRow><TableHead>Prop</TableHead><TableHead>Type</TableHead><TableHead>Default</TableHead></TableRow></TableHeader>
                <TableBody>{rows.map((row) => <TableRow key={row.name}><TableCell><code>{row.name}</code>{row.description && <p>{row.description}</p>}</TableCell><TableCell><code>{row.type}</code></TableCell><TableCell>{row.defaultValue ? <code>{row.defaultValue}</code> : "None"}</TableCell></TableRow>)}</TableBody>
              </Table>
            </div>
          ))}
        </section>}

        <nav className="neighbors" aria-label="More components">
          {neighbors.map((next, i) => next ? <a key={next.id} href={`/components/${next.id}/`}><span>{i ? "Next" : "Previous"}</span>{next.title}</a> : <span key={i} />)}
        </nav>
        <p className="docs__edit"><a href={`${repository}/blob/main/${isPattern ? `apps/playground/src/examples/${item.id}` : `packages/react/src/components/${item.source ?? `${item.id}/${item.id}`}`}.tsx`}>View this file on GitHub</a></p>
      </div>
    </div>
  );
}
