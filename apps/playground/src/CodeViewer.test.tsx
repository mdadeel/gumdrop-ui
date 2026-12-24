import { afterEach, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import CodeViewer from "./CodeViewer";
import { SiteFrame } from "./site";
import buttonSource from "./examples/button.tsx?raw";

afterEach(cleanup);

it("preserves exact source text, including blank lines, while highlighting", () => {
  render(<SiteFrame><CodeViewer code={buttonSource.replace(/\r\n/g, "\n")} title="Button example source" /></SiteFrame>);
  const source = screen.getByLabelText("Button example source");
  expect(source.textContent).toBe(buttonSource.replace(/\r\n/g, "\n"));
  expect(source.querySelector(".token")).not.toBeNull();
});
