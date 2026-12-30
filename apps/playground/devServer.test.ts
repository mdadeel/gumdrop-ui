import { describe, expect, it } from "vitest";
import { devServerOptions } from "./devServer";

describe("devServerOptions", () => {
  it("keeps Vite's localhost-only defaults when nothing is set", () => {
    expect(devServerOptions({})).toEqual({});
    expect(devServerOptions({ GUMDROP_DEV_HOST: " ", GUMDROP_ALLOWED_HOSTS: "" })).toEqual({});
  });

  it("binds to the given host only when asked", () => {
    expect(devServerOptions({ GUMDROP_DEV_HOST: "0.0.0.0" })).toEqual({ host: "0.0.0.0" });
    expect(devServerOptions({ GUMDROP_DEV_HOST: "true" })).toEqual({ host: true });
  });

  it("allows a list of hosts, or every host only when set to true", () => {
    expect(devServerOptions({ GUMDROP_ALLOWED_HOSTS: "a.example.com, b.example.com," })).toEqual({
      allowedHosts: ["a.example.com", "b.example.com"],
    });
    expect(devServerOptions({ GUMDROP_ALLOWED_HOSTS: "true" })).toEqual({ allowedHosts: true });
  });
});
