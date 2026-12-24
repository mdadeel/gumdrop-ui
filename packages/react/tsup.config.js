import { readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts" },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  target: "es2020",
  external: ["react", "react-dom"],
  // CSS is built separately by scripts/build-styles.mjs.
  // Tree-shaking strips directives, so add the one the Next.js App Router needs afterwards.
  // Same line as the first statement, so the source maps stay correct.
  async onSuccess() {
    for (const file of ["dist/index.js", "dist/index.cjs"]) {
      writeFileSync(file, `"use client";${readFileSync(file, "utf8")}`);
    }
  },
});
