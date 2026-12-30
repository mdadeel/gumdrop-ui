# Contributing to Gumdrop

First off, thank you for taking the time to contribute! Gumdrop is a themeable, production-grade React UI component library designed for high craft and robust accessibility.

## Code of Conduct

By participating in this project, you agree to abide by our [Code of Conduct](CODE_OF_CONDUCT.md).

## Getting Started

1. Install Node.js 20.19 or newer and run `corepack enable`, so pnpm 9.15.9 from `package.json` is used.
2. Fork and clone the repository.
3. Install dependencies using pnpm:
   ```bash
   pnpm install
   ```
4. Start the development playground:
   ```bash
   pnpm dev
   ```
   It listens on `http://localhost:5173` only. To open it from another device or through a proxy, set `GUMDROP_DEV_HOST` and `GUMDROP_ALLOWED_HOSTS` (see `.env.example`).
5. Run the test suite:
   ```bash
   pnpm test
   ```

## Development Workflow

- **Monorepo Structure**:
  - `packages/tokens`: Design tokens (DTCG JSON source -> CSS custom properties).
  - `packages/react`: `@gumdrop-ui/react` core components and styles.
  - `apps/playground`: The website and the scripts that build the registry, prop docs and package download.
- **Branch Naming**: Use `feature/`, `fix/`, or `refactor/` prefixes.
- **Testing**: Every new component or bug fix must include unit and accessibility tests using Vitest and Testing Library.
- **Type Safety**: Ensure strict TypeScript compliance (`pnpm typecheck`).
- **Linting**: Ensure code passes all ESLint rules (`pnpm lint`).

## Submitting Pull Requests

1. Open an issue describing the bug or feature proposal (use the bug or feature template).
2. Ensure all tests, type checks, and linters pass cleanly.
3. Submit a pull request with a clear description of changes.

## Dependency overrides

`package.json` has a few `pnpm.overrides` entries (`cross-spawn`, `undici`, `minimatch`, `semver`, `esbuild`). Each one forces a newer, patched release of a transitive dependency that another package still requests at an older range. When Dependabot updates the parent packages, check with `pnpm why <package>` whether the parent now depends on a patched version; if it does, remove the override, run `pnpm install` and confirm `pnpm audit --prod` is still clean.
