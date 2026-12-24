// Writes the shadcn registry to public/r: one self-contained JSON file per component and pattern.
//
//   npx shadcn@latest add <site>/r/button.json
//
// Every item carries all the files it needs, so there is no second request and no site URL baked in.

import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const libDir = path.resolve(appDir, "../../packages/react");
const src = path.join(libDir, "src");
const read = (file) => readFile(file, "utf8").then((text) => text.replace(/\r\n/g, "\n"));
const target = (name) => `@ui/gumdrop/${name}`;

/** Installed files sit side by side in one folder, with helpers in lib/ and CSS in styles/. */
const flatten = (code, from = ".") =>
  code.replace(/(from\s+")(\.[^"]+)(")/g, (_, a, spec, b) =>
    a + (spec.includes("/lib/") || (from === "lib" && !spec.startsWith("..")) ? (from === "lib" ? "./" : "./lib/") : "./") + path.posix.basename(spec) + b);

const cssFiles = await Promise.all(
  (await readdir(path.join(src, "styles"))).filter((f) => f !== "base.css").map(async (name) => {
    const text = await read(path.join(src, "styles", name));
    return { name, text, classes: new Set([...text.matchAll(/^\.(gd-[a-z-]+(?:__[a-z-]+)?)/gm)].map((m) => m[1])) };
  }),
);
const theme = `${await read(path.join(libDir, "../tokens/dist/tokens.css"))}\n${await read(path.join(src, "styles/base.css"))}`;

/** Collects a module and everything it imports from this library. */
async function collect(file, files = new Map()) {
  const name = path.basename(file);
  const isLib = path.basename(path.dirname(file)) === "lib";
  const key = isLib ? `lib/${name}` : name;
  if (files.has(key)) return files;
  const code = await read(file);
  files.set(key, null);
  let head = "";
  if (!isLib) {
    const used = new Set([...code.matchAll(/gd-[a-z-]+(?:__[a-z-]+)?/g)].map((m) => m[0].replace(/-+$/, "")));
    const styles = cssFiles.filter((css) => [...used].some((c) => css.classes.has(c)));
    files.set("styles/theme.css", { type: "registry:file", content: theme });
    for (const css of styles) files.set(`styles/${css.name}`, { type: "registry:file", content: css.text });
    head = `"use client";\n\n${["theme.css", ...styles.map((s) => s.name)].map((s) => `import "./styles/${s}";\n`).join("")}`;
  }
  files.set(key, { type: isLib ? "registry:lib" : "registry:ui", content: head + flatten(code, isLib ? "lib" : ".") });
  for (const [, spec] of code.matchAll(/from\s+"(\.[^"]+)"/g)) {
    const base = path.resolve(path.dirname(file), spec);
    await collect(await read(`${base}.tsx`).then(() => `${base}.tsx`, () => `${base}.ts`), files);
  }
  return files;
}

/** Export name -> module path, read from the library's own entry file. */
async function exportMap() {
  const index = await read(path.join(src, "index.ts"));
  const map = new Map();
  for (const [, names, spec] of index.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}\s+from\s+"([^"]+)"/g))
    for (const name of names.split(",").map((n) => n.trim()).filter(Boolean)) map.set(name, spec);
  return map;
}

export async function buildRegistry(outDir = path.join(appDir, "public/r")) {
  const catalog = JSON.parse(await read(path.join(appDir, "src/catalog.json")));
  const { dependencies } = JSON.parse(await read(path.join(libDir, "package.json")));
  const exportsByName = await exportMap();
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const items = [];
  for (const entry of catalog) {
    const files = new Map();
    let type = "registry:ui";
    if (entry.category === "Blocks") {
      type = "registry:block";
      const code = await read(path.join(appDir, "src/examples", `${entry.id}.tsx`));
      const modules = new Map();
      const body = code.replace(/import \{([^}]+)\} from "@gumdrop-ui\/react";\n/, (_, names) => {
        for (const name of names.split(",").map((n) => n.trim()).filter(Boolean)) {
          const spec = exportsByName.get(name);
          if (!spec) throw new Error(`${entry.id}: "${name}" is not exported by @gumdrop-ui/react`);
          modules.set(spec, [...(modules.get(spec) ?? []), name]);
        }
        return [...modules].map(([spec, list]) => `import { ${list.join(", ")} } from "./${path.posix.basename(spec)}";\n`).join("");
      });
      for (const spec of modules.keys()) await collect(path.resolve(src, `${spec}.tsx`), files);
      files.set(`${entry.id}.tsx`, { type: "registry:component", content: `"use client";\n\n${body}` });
    } else {
      await collect(path.join(src, "components", `${entry.source ?? `${entry.id}/${entry.id}`}.tsx`), files);
    }
    // The provider is useful with every component, whether or not that component imports it.
    await collect(path.join(src, "provider/gumdrop-provider.tsx"), files);

    const all = [...files].map(([name, file]) => ({ path: `gumdrop/${name}`, target: target(name), ...file }));
    const item = {
      name: entry.id, type, title: entry.title, description: entry.description,
      dependencies: all.some((f) => f.content.includes("@base-ui/react")) ? [`@base-ui/react@${dependencies["@base-ui/react"]}`] : [],
    };
    await writeFile(path.join(outDir, `${entry.id}.json`), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry-item.json", ...item, files: all }));
    items.push({ ...item, files: all.map(({ path: p, type: t, target: to }) => ({ path: p, type: t, target: to })) });
  }
  await writeFile(path.join(outDir, "registry.json"), JSON.stringify({ $schema: "https://ui.shadcn.com/schema/registry.json", name: "gumdrop", homepage: "https://github.com/mdadeel/gumdrop-ui", items }));
  console.log(`registry: wrote ${items.length} items`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildRegistry();
