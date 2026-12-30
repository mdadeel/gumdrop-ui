import { useEffect, useMemo, useRef, useState } from "react";
import { Accordion, AccordionItem, AccordionPanel, AccordionTrigger, Badge, Button, Checkbox, Empty, Input, Kbd, Progress, Slider, Switch } from "@gumdrop-ui/react";
import faq from "./faq.json";
import { ThemePanel } from "./ThemePanel";
import { categories, Command, addCommand, controls, exampleFor, items, Window, type Item } from "./site";

const favoritesKey = "gumdrop-favorites";
function readFavorites(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(favoritesKey) || "[]");
    return Array.isArray(value) ? value.filter((id) => items.some((item) => item.id === id)) : [];
  } catch { return []; }
}

function Tile({ item, saved, onSave }: { item: Item; saved: boolean; onSave: () => void }) {
  const Example = exampleFor(item.id);
  return (
    <article className="tile" data-pattern={item.category === "Blocks" || undefined}>
      {/* A picture of the component: the link below is the only thing to reach by keyboard. */}
      {/* eslint-disable-next-line react-hooks/static-components -- exampleFor returns a module-level component from an eager import.meta.glob, so it is the same component on every render. */}
      <div className="stage" inert><div className="stage__inner"><Example /></div></div>
      <div className="tile__caption">
        <h3><a href={`/components/${item.id}/`}>{item.title}</a></h3>
        <p>{item.description}</p>
      </div>
      <button type="button" className="tile__save" aria-pressed={saved} aria-label={`Save ${item.title}`} onClick={onSave}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z" /></svg>
      </button>
    </article>
  );
}

function Sampler() {
  const [volume, setVolume] = useState(64);
  return (
    <Window title="Sampler" as="p" className="sampler">
      <div className="sampler__body">
        <Slider label="Volume" showValue value={volume} onValueChange={(value) => setVolume(value as number)} />
        <Progress label="Copying 40 items" value={volume} showValue />
        <div className="sampler__row"><Switch label="Sounds" defaultChecked /><Checkbox label="Show balloons" defaultChecked /></div>
        <div className="sampler__row"><Button>Save changes</Button><Button variant="secondary">Cancel</Button><Badge variant="accent">New</Badge></div>
      </div>
    </Window>
  );
}

export function Home() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useState(readFavorites);
  const search = useRef<HTMLInputElement>(null);
  useEffect(() => { try { localStorage.setItem(favoritesKey, JSON.stringify(saved)); } catch { /* Browsing still works without storage. */ } }, [saved]);
  useEffect(() => {
    const focusSearch = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); search.current?.focus(); } };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => (category === "All" || (category === "Saved" ? saved.includes(item.id) : item.category === category)) && `${item.title} ${item.description} ${item.category}`.toLowerCase().includes(q))
      // Controls first: they are what most people come for.
      .sort((a, b) => Number(a.category === "Blocks") - Number(b.category === "Blocks"));
  }, [category, query, saved]);
  const count = (name: string) => name === "All" ? items.length : name === "Saved" ? saved.length : items.filter((item) => item.category === name).length;

  return <>
    <section className="hero">
      <div className="hero__copy">
        <h1>Buttons worth pressing.</h1>
        <p>{controls.length} React controls with the gloss and click of a turn-of-the-century desktop. Copy the source or install the package. Pick a color here and this whole site changes with it.</p>
        <div className="hero__actions"><Button size="lg" render={<a href="#collection">Browse components</a>} /><Button size="lg" variant="secondary" render={<a href="/getting-started/">Install</a>} /></div>
      </div>
      <div className="hero__desk">
        <Window title="Control panel" as="p"><ThemePanel /></Window>
        <Sampler />
      </div>
    </section>

    <Window title="Components" className="browser" tools={<span className="window__meta" role="status">{shown.length} of {items.length}</span>}>
      <div className="browser__body" id="collection">
        <div className="browser__side">
          <label className="search"><span className="sr-only">Search components</span>
            <Input ref={search} type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} /><Kbd aria-hidden="true">Ctrl K</Kbd>
          </label>
          <div className="source-list" role="group" aria-label="Component categories">
            {["All", ...categories, "Saved"].map((name) => (
              <button key={name} type="button" aria-pressed={category === name} onClick={() => setCategory(name)}>{name}<span>{count(name)}</span></button>
            ))}
          </div>
        </div>
        {shown.length ? (
          <div className="tiles">
            {shown.map((item) => <Tile key={item.id} item={item} saved={saved.includes(item.id)} onSave={() => setSaved((now) => now.includes(item.id) ? now.filter((id) => id !== item.id) : [...now, item.id])} />)}
          </div>
        ) : (
          <Empty title={category === "Saved" && !query ? "No saved components" : "Nothing matches"} description={category === "Saved" && !query ? "Use the bookmark on any component to keep it here." : "Try a shorter word, or look through everything."}
            action={<Button variant="secondary" onClick={() => { setQuery(""); setCategory("All"); }}>Show all components</Button>} />
        )}
      </div>
    </Window>

    <section className="columns">
      <div>
        <h2>Take one, or take the lot</h2>
        <p>Add a single component as source you own. It brings its own styles and needs no Tailwind classes.</p>
        <Command command={addCommand("button")} />
        <p>Or install the package and get updates the usual way. <a href="/getting-started/">See both routes</a></p>
      </div>
      <section aria-labelledby="faq-title">
        <h2 id="faq-title">Questions, answered</h2>
        <Accordion>{faq.map((entry) => <AccordionItem key={entry.question} value={entry.question}><AccordionTrigger>{entry.question}</AccordionTrigger><AccordionPanel>{entry.answer}</AccordionPanel></AccordionItem>)}</Accordion>
      </section>
    </section>
  </>;
}
