import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { buildRegistry } from "./registry.mjs";

test("every registry item is self-contained", async () => {
  const dir = await mkdtemp(path.join(os.tmpdir(), "gumdrop-registry-"));
  try {
    await buildRegistry(dir);
    const catalog = JSON.parse(await readFile(new URL("../src/catalog.json", import.meta.url), "utf8"));
    for (const { id } of catalog) {
      const item = JSON.parse(await readFile(path.join(dir, `${id}.json`), "utf8"));
      const targets = new Set(item.files.map((file) => file.target.replace(/\.tsx?$/, "")));
      assert.equal(targets.size, item.files.length, `${id}: two files share a target`);
      assert.ok(item.files.some((file) => file.content.includes("--gd-color-accent:")), `${id}: tokens are missing`);
      for (const file of item.files) {
        if (file.target.endsWith(".tsx")) assert.ok(file.content.startsWith('"use client";'), `${id}: ${file.target}`);
        assert.doesNotMatch(file.content, /from "@gumdrop-ui\//, `${id}: ${file.target} needs the package`);
        for (const [, spec] of file.content.matchAll(/^(?:import|export)[^;]*?"(\.[^"]+)";/gm))
          assert.ok(targets.has(path.posix.join(path.posix.dirname(file.target), spec)), `${id}: ${file.target} imports missing ${spec}`);
      }
    }
  } finally { await rm(dir, { recursive: true, force: true }); }
});
