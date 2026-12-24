import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/commissioner";
import "@fontsource-variable/eb-garamond";
import "@fontsource/geist-mono/400.css";
import "@gumdrop-ui/react/styles.css";
import "./site.css";
import { App } from "./App";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
