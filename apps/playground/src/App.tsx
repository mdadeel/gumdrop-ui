import { lazy, Suspense, useEffect, useState } from "react";
import { ComponentPage } from "./ComponentPage";
import { Home } from "./Home";
import { Install } from "./Install";
import { legacyDestination, resolveRoute } from "./routing";
import { items, SiteFrame } from "./site";

const ThemePage = lazy(() => import("./ThemePage").then((m) => ({ default: m.ThemePage })));
const BlocksPage = lazy(() => import("./blocks").then((m) => ({ default: m.BlocksPage })));

function Page() {
  const [route, setRoute] = useState(() => resolveRoute(window.location.pathname, window.location.hash));
  useEffect(() => {
    const destination = legacyDestination(window.location.pathname, window.location.hash);
    if (destination) window.location.replace(destination);
  }, [route]);
  useEffect(() => {
    const onChange = () => setRoute(resolveRoute(window.location.pathname, window.location.hash));
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => { window.removeEventListener("hashchange", onChange); window.removeEventListener("popstate", onChange); };
  }, []);
  if (route.type === "home") return <Home />;
  if (route.type === "getting-started") return <Install />;
  if (route.type === "playground") return <ThemePage />;
  if (route.type === "blocks") return <BlocksPage />;
  const item = route.type === "component" && items.find((entry) => entry.id === route.id);
  if (item) return <ComponentPage key={item.id} item={item} />;
  return <div className="prose-page"><header className="docs__head"><h1>Page not found</h1><p>That address does not match a component or page. <a href="/">Browse the components</a></p></header></div>;
}

export function App() {
  return <SiteFrame><Suspense fallback={<p className="loading" role="status">Loading</p>}><Page /></Suspense></SiteFrame>;
}
