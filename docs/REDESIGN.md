# Redesign: gaps, decisions, plan

> Gumdrop UI began as a redesign of EasyUI and is now its own project. This is the original plan, so it still says EasyUI.

Written from the point of view of a developer choosing a component library, not the person who made it.

## Why people pick the others

| Library | Why they go there | What annoys them |
|---|---|---|
| shadcn/ui | One command puts readable source in their repo. They own it, and AI tools can install it too. | Sites end up looking alike, and changing colors alone does not fix that. Copied code is theirs to maintain. |
| React Bits | It looks like nothing else. Every demo has live prop controls. Installs through the same CLI. | Mostly effects, not the everyday controls an app needs. |
| Package libraries (Mantine and similar) | `npm install`, upgrades, full prop tables. | Hard to restyle past the theme options. |

## What EasyUI was missing

| # | Problem | Evidence | Fix |
|---|---|---|---|
| 1 | Nobody outside this repo could install it | Not on npm; `@easyui/react` depended on the private `@easyui/tokens`; the guide said to clone the monorepo | Self-contained package, a downloadable tarball, and a shadcn registry at `/r/*.json` |
| 2 | Breaks in the Next.js App Router | No `"use client"` in the bundle or sources | Added to the bundle and every registry file |
| 3 | No identity | Neutral shapes; only color, radius and font could change | A tactile finish carried by tokens, so it can be retuned or switched off |
| 4 | Shallow customization | No height, density or finish control; the playground never gave you code | `finish` and `density` on the provider; theme code to copy everywhere |
| 5 | Demos were look-only | No prop controls | Live controls generated from the real TypeScript props |
| 6 | API docs missing for many components | Pages said "not yet available" | Prop tables generated from the types, so they cannot drift |
| 7 | Dark mode ignored the usual convention | Only `data-theme` worked, not `.dark` | Tokens answer to both |
| 8 | Browsing was slow | Cards opened a modal; no component list on detail pages | Cards are links; every component page has the full list |
| 9 | Bugs | Carousel used `--eui-space-4`, which did not exist; success alerts used the brand color | Fixed |

## Design direction: platinum and candy

Turn-of-the-century desktop: platinum chrome, pinstripes, title bars, and controls molded from
translucent colored plastic. No logos, product names or artwork from any company are used.

- **Color:** platinum `#eeeff2`, paper `#ffffff`, graphite ink `#1c1c21`, lagoon accent; blueberry, grape, tangerine, lime, strawberry and graphite as presets.
- **Type:** EB Garamond for headlines, Commissioner for the interface, Geist Mono for code.
- **Signature:** the control panel in the hero. It re-molds the whole site, because the site is built from the library.
- **Contrast rule:** gloss stays inside the control's padding and never passes behind the label, so a label has the same contrast as it would on a flat fill.

## Plan

1. Tokens: palette, `finish.*`, density, `.dark` alias.
2. Component CSS on those tokens.
3. Provider: `finish`, `density`.
4. Packaging: bundle tokens, `"use client"`, registry, tarball.
5. Site: shell, home, component page, theme page, blocks, install guide.
6. Tests, a real install into a fresh project, browser check in light, dark and mobile.

## Not included

Publishing to npm (needs the owner's account), JavaScript/Tailwind variants of the source, a block builder.
