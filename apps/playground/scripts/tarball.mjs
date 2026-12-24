// Packs @gumdrop-ui/react into public/gumdrop-react.tgz, so any project can install it from the site:
//   npm install <site>/gumdrop-react.tgz

import { execSync } from "node:child_process";
import { renameSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const appDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const libDir = path.resolve(appDir, "../../packages/react");
const packed = execSync("npm pack --silent --ignore-scripts", { cwd: libDir, encoding: "utf8" }).trim().split("\n").pop();
renameSync(path.join(libDir, packed), path.join(appDir, "public/gumdrop-react.tgz"));
console.log(`tarball: packed ${packed}`);
