import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { SiteFrame } from "./site";

afterEach(() => { cleanup(); window.history.replaceState(null, "", "/"); });

for (const [url, label] of [["/#playground", "Themes"], ["/playground/", "Themes"], ["/blocks/", "Blocks"], ["/components/button/", "Components"], ["/getting-started/", "Install"]] as const) {
  it(`marks ${label} as current at ${url}`, () => {
    window.history.replaceState(null, "", url);
    render(<SiteFrame>{null}</SiteFrame>);
    expect(screen.getAllByRole("link", { current: "page" })).toEqual([screen.getByRole("link", { name: label })]);
  });
}
