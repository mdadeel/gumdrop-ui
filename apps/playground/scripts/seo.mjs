import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(await readFile(path.join(appDir, "src/catalog.json"), "utf8"));
const faq = JSON.parse(await readFile(path.join(appDir, "src/faq.json"), "utf8"));
/** Used when SITE_URL is not set, so every deploy gets canonical URLs, a sitemap and llms.txt. */
const defaultSite = "https://gumdrop-ui.mdadeel125.workers.dev";
const repo = "https://github.com/mdadeel/gumdrop-ui";
const aiBots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
const today = new Date().toISOString().slice(0, 10);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

/** SITE_URL must be the origin where this root-hosted build is deployed. */
export function normalizeSiteUrl(value) {
  if (!value) return null;
  let url;
  try { url = new URL(value); } catch { throw new Error("SITE_URL must be an absolute http(s) origin, e.g. https://example.com"); }
  if (!(["http:", "https:"].includes(url.protocol)) || url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("SITE_URL must be an http(s) origin without credentials, a path, query, or fragment");
  }
  return url.origin;
}

function nav() {
  return '<nav aria-label="Main navigation"><a href="/">Components</a> <a href="/blocks/">Blocks</a> <a href="/playground/">Themes</a> <a href="/getting-started/">Install</a></nav>';
}

const kindOf = (item) => item.category === "Blocks" ? "block" : "component";
const pages = [
  { url: "/", title: "Gumdrop: retro React components to copy or install", description: "Retro-styled React components with a tactile, glossy finish. Copy the source with the shadcn CLI or install the package, then set color, corners, finish and density.", kind: "home" },
  { url: "/getting-started/", title: "Install Gumdrop React components", description: "Add Gumdrop components as source with the shadcn CLI, or install the package. Covers dark mode, Next.js and fonts.", kind: "guide" },
  { url: "/playground/", title: "Theme editor for Gumdrop React components", description: "Set color, corners, finish, density and typeface on live Gumdrop components, then copy the theme as React or CSS.", kind: "playground" },
  { url: "/blocks/", title: "React UI blocks from Gumdrop", description: "Finished pieces of interface built with Gumdrop React components. Each one installs with the controls it uses.", kind: "blocks" },
  ...catalog.map((item) => ({ url: `/components/${item.id}/`, title: `${item.title}: Gumdrop React ${kindOf(item)}`, description: `${item.description} Try the ${item.title} React ${kindOf(item)}, read its usage notes, and copy the source.`, kind: "component", item })),
];

function seoHead(page, origin) {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const canonical = origin ? `${origin}${page.url}` : null;
  const lines = [
    `<title>${title}</title>`, `<meta name="description" content="${description}" />`,
    '<meta name="robots" content="index, follow" />', '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Gumdrop" />', '<meta property="og:locale" content="en_US" />', `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`, `<meta name="twitter:card" content="${origin ? "summary_large_image" : "summary"}" />`,
    `<meta name="twitter:title" content="${title}" />`, `<meta name="twitter:description" content="${description}" />`,
  ];
  if (canonical) {
    const image = `${origin}/social-card.png`;
    lines.push(`<link rel="canonical" href="${escapeHtml(canonical)}" />`, `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
      `<meta property="og:image" content="${escapeHtml(image)}" />`, '<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />',
      '<meta property="og:image:alt" content="Gumdrop: retro React components to copy or install" />', `<meta name="twitter:image" content="${escapeHtml(image)}" />`);
    const graph = [{ "@type": "WebPage", "@id": canonical, url: canonical, name: page.title, description: page.description, isPartOf: { "@id": `${origin}/#website` } }];
    if (page.kind === "home") {
      graph.push({ "@type": "WebSite", "@id": `${origin}/#website`, url: `${origin}/`, name: "Gumdrop", description: page.description });
      graph.push({ "@type": "SoftwareSourceCode", "@id": `${origin}/#code`, name: "Gumdrop", description: page.description, url: repo, codeRepository: repo, programmingLanguage: "TypeScript", runtimePlatform: "React", license: "https://opensource.org/license/mit", author: { "@type": "Person", name: "mdadeel", url: "https://github.com/mdadeel" } });
      graph.push({ "@type": "FAQPage", mainEntity: faq.map((entry) => ({ "@type": "Question", name: entry.question, acceptedAnswer: { "@type": "Answer", text: entry.answer } })) });
    }
    if (page.kind === "guide") graph.push({ "@type": "HowTo", name: "Install Gumdrop React components", step: [
      { "@type": "HowToStep", name: "Add components as source", text: `Run npx shadcn@latest add ${origin}/r/button.json in a React project that has a components.json.` },
      { "@type": "HowToStep", name: "Or install the package", text: `Run npm install ${origin}/gumdrop-react.tgz, then import @gumdrop-ui/react/styles.css once.` },
      { "@type": "HowToStep", name: "Wrap your app", text: "Wrap your app in GumdropProvider and set accent, radius, finish, density and theme." },
    ] });
    if (page.kind === "component") graph.push({ "@type": "SoftwareSourceCode", name: `Gumdrop ${page.item.title}`, description: page.item.description, codeRepository: repo, programmingLanguage: "TypeScript", runtimePlatform: "React", isPartOf: { "@id": `${origin}/#code` } });
    if (page.kind === "component") graph.push({ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Components", item: `${origin}/` }, { "@type": "ListItem", position: 2, name: page.item.title, item: canonical }] });
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
    lines.push(`<script type="application/ld+json">${json}</script>`);
  }
  return `<!--seo:start-->\n    ${lines.join("\n    ")}\n    <!--seo:end-->`;
}

const list = (items) => `<ul class="seo-list">${items.map((item) => `<li><a href="/components/${escapeHtml(item.id)}/">${escapeHtml(item.title)}</a><span>${escapeHtml(item.description)}</span></li>`).join("\n")}</ul>`;

/** A short, link-first summary for AI assistants (llmstxt.org). */
function llmsTxt(origin) {
  const links = (items) => items.map((item) => `- [${item.title}](${origin}/components/${item.id}/): ${item.description}`).join("\n");
  return `# Gumdrop\n\n> Gumdrop is an open source (MIT) React component library with a glossy, retro desktop finish. Copy components as source with the shadcn CLI or install the package. It uses plain CSS, not Tailwind classes. Color, corners, finish, density, typeface and light or dark mode are set on one provider.\n\n## Start here\n\n- [Install](${origin}/getting-started/): both install routes, dark mode, Next.js and fonts\n- [Themes](${origin}/playground/): try every setting and copy the theme as React or CSS\n- [Blocks](${origin}/blocks/): finished interface pieces\n- [Source code](${repo}): MIT licensed\n- [Full text of this site](${origin}/llms-full.txt)\n\n## Components\n\n${links(catalog.filter((item) => kindOf(item) === "component"))}\n\n## Blocks\n\n${links(catalog.filter((item) => kindOf(item) === "block"))}\n`;
}

/** Every question and component in one file, so an assistant needs no further requests. */
function llmsFull(origin) {
  const answers = faq.map((entry) => `### ${entry.question}\n\n${entry.answer}`).join("\n\n");
  const parts = catalog.map((item) => `### ${item.title}\n\n${item.description} ${item.guidance}\n\nPage: ${origin}/components/${item.id}/\n\nInstall: npx shadcn@latest add ${origin}/r/${item.id}.json`).join("\n\n");
  return `# Gumdrop\n\n${llmsTxt(origin).split("\n\n")[1]}\n\n## Install\n\nAs source: npx shadcn@latest add ${origin}/r/button.json\n\nAs a package: npm install ${origin}/gumdrop-react.tgz, then import "@gumdrop-ui/react/styles.css" once and wrap your app in GumdropProvider.\n\n## Questions\n\n${answers}\n\n## Components and blocks\n\n${parts}\n`;
}

/** What crawlers and visitors without JavaScript get. React replaces it on load. */
async function fallbackContent(page, origin) {
  const add = (id) => origin ? `<pre><code>npx shadcn@latest add ${escapeHtml(origin)}/r/${escapeHtml(id)}.json</code></pre>` : "";
  let content;
  if (page.kind === "home") {
    const answers = faq.map((entry) => `<article><h3>${escapeHtml(entry.question)}</h3><p>${escapeHtml(entry.answer)}</p></article>`).join("\n");
    content = `<h1>Buttons worth pressing.</h1><p>${escapeHtml(page.description)}</p><h2>Components</h2>${list(catalog)}<section><h2>Questions, answered</h2>${answers}<p><a href="/getting-started/">Install Gumdrop</a></p></section>`;
  } else if (page.kind === "component") {
    const item = page.item;
    const source = await readFile(path.join(appDir, "src/examples", `${item.id}.tsx`), "utf8");
    content = `<h1>${escapeHtml(item.title)}</h1><p>${escapeHtml(item.description)}</p><h2>How do I install the ${escapeHtml(item.title)} component?</h2>${add(item.id)}<p><a href="/getting-started/">See every way to install</a></p><h2>How do I use ${escapeHtml(item.title)}?</h2><p>${escapeHtml(item.guidance)}</p><h2>Example source</h2><pre><code>${escapeHtml(source)}</code></pre>`;
  } else if (page.kind === "guide") {
    content = `<h1>Install</h1><h2>Copy the source</h2><p>Works in any React project with a components.json.</p>${add("button")}<h2>Use the package</h2>${origin ? `<pre><code>npm install ${escapeHtml(origin)}/gumdrop-react.tgz</code></pre>` : ""}<p>Import <code>@gumdrop-ui/react/styles.css</code> once and wrap your app in <code>GumdropProvider</code>.</p><h2>Work on Gumdrop itself</h2><pre><code>git clone https://github.com/mdadeel/gumdrop-ui.git\ncd gumdrop-ui\npnpm install\npnpm dev</code></pre>`;
  } else if (page.kind === "playground") {
    content = `<h1>Themes</h1><p>${escapeHtml(page.description)}</p><p>The theme editor needs JavaScript. <a href="/">Browse the components</a></p>`;
  } else {
    content = `<h1>Blocks</h1><p>${escapeHtml(page.description)}</p>${list(catalog.filter((item) => kindOf(item) === "block"))}`;
  }
  return `<div class="seo-fallback"><header><a href="/" class="seo-brand">Gumdrop</a>${nav()}</header><main>${content}</main><footer><a href="https://github.com/mdadeel/gumdrop-ui">Source on GitHub</a></footer></div>`;
}

const fallbackStyle = `<style>.seo-fallback{font:16px/1.6 system-ui,sans-serif;max-width:1100px;margin:auto;padding:24px}.seo-fallback header{display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap}.seo-fallback nav{display:flex;gap:16px;flex-wrap:wrap}.seo-brand{font-weight:700;text-decoration:none}.seo-fallback main{padding:36px 0}.seo-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;list-style:none;padding:0}.seo-list a,.seo-list span{display:block}.seo-fallback pre{overflow:auto}</style>`;

export async function generateSeo({ distDir = path.join(appDir, "dist"), siteUrl = process.env.SITE_URL ?? defaultSite } = {}) {
  const origin = normalizeSiteUrl(siteUrl);
  const template = await readFile(path.join(distDir, "index.html"), "utf8");
  if (!template.includes("<!--seo:start-->") || !template.includes('<div id="root"></div>')) throw new Error("Built HTML does not contain SEO placeholders");
  for (const page of pages) {
    const output = template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, seoHead(page, origin) + "\n    " + fallbackStyle)
      .replace('<div id="root"></div>', `<div id="root">${await fallbackContent(page, origin)}</div>`);
    const dir = page.url === "/" ? distDir : path.join(distDir, page.url.slice(1));
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), output);
  }
  const notFound = '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, follow"><title>Page not found: Gumdrop</title></head><body><main><h1>Page not found</h1><p>That page does not exist.</p><a href="/">Browse the components</a></main></body></html>';
  await writeFile(path.join(distDir, "404.html"), notFound);
  const rules = ["*", ...aiBots].map((bot) => `User-agent: ${bot}\nAllow: /\n`).join("\n");
  await writeFile(path.join(distDir, "robots.txt"), `${rules}${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ""}`);
  if (origin) {
    const urls = pages.map((page) => `  <url><loc>${escapeHtml(`${origin}${page.url}`)}</loc><lastmod>${today}</lastmod></url>`).join("\n");
    await writeFile(path.join(distDir, "llms.txt"), llmsTxt(origin));
    await writeFile(path.join(distDir, "llms-full.txt"), llmsFull(origin));
    await writeFile(path.join(distDir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  } else {
    await rm(path.join(distDir, "sitemap.xml"), { force: true });
    console.warn("SEO: SITE_URL is not set; canonical URLs and sitemap.xml were omitted.");
  }
  console.log(`SEO: generated ${pages.length} indexable pages${origin ? ` for ${origin}` : ""}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await generateSeo();
}
