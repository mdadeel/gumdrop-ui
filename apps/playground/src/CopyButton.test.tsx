import { expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CopyButton } from "./site";

it("shows Copied after a copy and resets when the text changes", async () => {
  const user = userEvent.setup();
  const { rerender } = render(<CopyButton text="pnpm add one" />);
  await user.click(screen.getByRole("button", { name: "Copy" }));
  expect(screen.getByRole("button", { name: "Copied" })).toBeInTheDocument();
  expect(screen.getByRole("status")).toHaveTextContent("Copied to clipboard");

  rerender(<CopyButton text="pnpm add two" />);
  expect(screen.getByRole("button", { name: "Copy" })).toBeInTheDocument();
  expect(screen.getByRole("status")).toBeEmptyDOMElement();
});
