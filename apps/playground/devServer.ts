import type { ServerOptions } from "vite";

/**
 * Network options for the dev and preview servers, read from the environment.
 *
 * By default nothing is returned, so Vite keeps its safe defaults: it listens on localhost only
 * and rejects requests whose Host header is not localhost or an IP address (this blocks
 * DNS-rebinding reads of the dev server). Opt in only when you need another machine or a proxy
 * to reach it:
 *
 *   GUMDROP_DEV_HOST=0.0.0.0                        listen on every interface
 *   GUMDROP_ALLOWED_HOSTS=preview.example.com,a.b   accept these Host headers
 *   GUMDROP_ALLOWED_HOSTS=true                      accept any Host header (turns the check off)
 */
export function devServerOptions(
  env: Record<string, string | undefined>,
): Pick<ServerOptions, "host" | "allowedHosts"> {
  const options: Pick<ServerOptions, "host" | "allowedHosts"> = {};
  const host = env.GUMDROP_DEV_HOST?.trim();
  if (host) options.host = host === "true" ? true : host;
  const allowed = env.GUMDROP_ALLOWED_HOSTS?.trim();
  if (allowed) {
    options.allowedHosts =
      allowed === "true" ? true : allowed.split(",").map((name) => name.trim()).filter(Boolean);
  }
  return options;
}
