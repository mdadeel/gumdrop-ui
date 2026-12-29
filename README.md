# Gumdrop

React components with the gloss and click of a turn-of-the-century desktop. Built on [Base UI](https://base-ui.com), styled with plain CSS and design tokens, and yours to copy or install.

[Components](https://gumdrop-ui.mdadeel125.workers.dev/) | [Blocks](https://gumdrop-ui.mdadeel125.workers.dev/blocks/) | [Themes](https://gumdrop-ui.mdadeel125.workers.dev/playground/) | [Install](https://gumdrop-ui.mdadeel125.workers.dev/getting-started/)

![Home page](docs/images/discover.png)

| Component page | Themes | Blocks |
| :---: | :---: | :---: |
| ![Component page](docs/images/calendar-detail.png) | ![Themes](docs/images/playground.png) | ![Blocks](docs/images/blocks.png) |

## Use it

Copy one component into your project, styles included:

```bash
npx shadcn@latest add https://gumdrop-ui.mdadeel125.workers.dev/r/button.json
```

Or install the whole package:

```bash
npm install https://gumdrop-ui.mdadeel125.workers.dev/gumdrop-react.tgz
```

```tsx
import "@gumdrop-ui/react/styles.css";
import { Button, GumdropProvider } from "@gumdrop-ui/react";

export function App() {
  return (
    <GumdropProvider accent="#7446b8" radius="lg" finish="gel" density="default">
      <Button>Save changes</Button>
    </GumdropProvider>
  );
}
```

| Provider prop | Values | Default |
| --- | --- | --- |
| `accent` | any hex color | lagoon `#0a7690` |
| `radius` | `none` `sm` `md` `lg` `full` | `md` |
| `finish` | `gel` `flat` | `gel` |
| `density` | `compact` `default` `comfortable` | `default` |
| `theme` | `light` `dark` | follows the system |
| `fontFamily` | any CSS font stack | Commissioner if loaded, then system |

Every value is also a CSS variable, so you can theme without the provider.

## Repository

```
packages/tokens   Design tokens (DTCG JSON) compiled to CSS variables
packages/react    @gumdrop-ui/react: components, provider and styles
apps/playground   The website, plus the scripts that build the registry, prop docs and package download
docs/             Plans and decisions. Start with REDESIGN.md
```

## Development

Requirements: Node.js 20.19 or newer, and pnpm 9.15.9 (run `corepack enable` once and the version in `package.json` is used).

```bash
pnpm install       # Install monorepo dependencies
pnpm dev           # Build library packages and start the website
pnpm build         # Production build (tokens, ESM/CJS library, playground)
pnpm test          # Run unit and accessibility tests (Vitest + Testing Library)
pnpm lint          # Run ESLint over the library, the website and the build scripts
pnpm typecheck     # Verify strict TypeScript types across workspaces
```

`pnpm typecheck` and `pnpm test` build the library and the site's generated prop tables first when they are missing, so both work on a fresh clone. After changing the library, run `pnpm build` (or keep `pnpm dev` running) so the site sees the change.

## Contributing

Please read our [Contributing Guide](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) before submitting pull requests.

## Security

For security vulnerability reporting, please review our [Security Policy](SECURITY.md).

## License

MIT License © 2026 Shahnawas Adeel. See [LICENSE](LICENSE).
