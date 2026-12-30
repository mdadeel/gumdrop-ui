import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { devServerOptions } from "./devServer.ts";

// .env files are read from the repo root, next to .env.example. Converted by hand because the
// site has no Node types; the replace turns "/C:/..." into "C:/..." on Windows.
const repoRoot = decodeURIComponent(new URL("../..", import.meta.url).pathname).replace(/^\/(?=[A-Za-z]:)/, "");

// Network exposure is opt-in: see devServer.ts and .env.example (GUMDROP_DEV_HOST,
// GUMDROP_ALLOWED_HOSTS). Without them Vite listens on localhost and checks the Host header.
export default defineConfig(({ mode }) => {
  const network = devServerOptions(loadEnv(mode, repoRoot, "GUMDROP_"));
  return {
    plugins: [react()],
    server: { port: 5173, strictPort: true, ...network },
    preview: { port: 4173, strictPort: true, ...network },
  };
});
