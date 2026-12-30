// Runs before `typecheck` and `test` (pretypecheck/pretest), so they work on a fresh clone.
//
// The site resolves @gumdrop-ui/react through its built dist/ and imports the generated prop
// tables. Each step runs only when its output is missing, so CI, which builds first, pays nothing.
// After changing the library, run `pnpm build` (or `pnpm dev`) to refresh these outputs.

import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const root = path.resolve(appDir, "../..");

const steps = [
  {
    name: "library and tokens",
    outputs: [
      "packages/tokens/dist/tokens.css",
      "packages/react/dist/index.js",
      "packages/react/dist/index.d.ts",
      "packages/react/dist/styles.css",
    ],
    command: "pnpm --filter @gumdrop-ui/react run build",
  },
  {
    name: "prop tables",
    outputs: ["apps/playground/src/generated/props.json"],
    command: "node apps/playground/scripts/props.mjs",
  },
];

for (const step of steps) {
  const missing = step.outputs.filter((file) => !existsSync(path.join(root, file)));
  if (missing.length === 0) continue;
  console.log(`ensure-built: building ${step.name} (missing ${missing.join(", ")})`);
  execSync(step.command, { cwd: root, stdio: "inherit" });
}
