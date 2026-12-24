import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

describe("Card", () => {
  it("renders its parts with the gd classes and a semantic title heading", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Invite members</CardTitle>
          <CardDescription>Anyone with the link can join.</CardDescription>
        </CardHeader>
        <CardContent>Body</CardContent>
        <CardFooter>Footer</CardFooter>
      </Card>,
    );
    expect(screen.getByRole("heading", { level: 3, name: "Invite members" })).toHaveClass(
      "gd-card__title",
    );
    expect(screen.getByText("Anyone with the link can join.")).toHaveClass("gd-card__description");
    expect(screen.getByText("Footer")).toHaveClass("gd-card__footer");
  });

  it("lets the caller choose the heading level via as or render", () => {
    render(
      <>
        <CardTitle as="h2">Billing</CardTitle>
        {/* eslint-disable-next-line jsx-a11y/heading-has-content -- Content is provided via CardTitle children. */}
        <CardTitle render={<h4 />}>Usage</CardTitle>
      </>,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Billing" })).toHaveClass("gd-card__title");
    expect(screen.getByRole("heading", { level: 4, name: "Usage" })).toHaveClass("gd-card__title");
  });

  it("forwards refs and sets data-slot attributes", () => {
    const cardRef = createRef<HTMLDivElement>();
    const titleRef = createRef<HTMLHeadingElement>();
    const contentRef = createRef<HTMLDivElement>();

    render(
      <Card ref={cardRef}>
        <CardHeader>
          <CardTitle ref={titleRef}>Title</CardTitle>
        </CardHeader>
        <CardContent ref={contentRef}>Body</CardContent>
      </Card>,
    );

    expect(cardRef.current).toBeInstanceOf(HTMLDivElement);
    expect(cardRef.current).toHaveAttribute("data-slot", "card");
    expect(titleRef.current).toBeInstanceOf(HTMLHeadingElement);
    expect(titleRef.current).toHaveAttribute("data-slot", "card-title");
    expect(contentRef.current).toBeInstanceOf(HTMLDivElement);
    expect(contentRef.current).toHaveAttribute("data-slot", "card-content");
  });

  it("merges a custom className", () => {
    const { container } = render(<Card className="custom">x</Card>);
    expect(container.firstChild).toHaveClass("gd-card", "custom");
  });

  it("has no axe violations", async () => {
    const { container } = render(
      <Card>
        <CardHeader>
          <CardTitle>Plan</CardTitle>
          <CardDescription>Pro, billed monthly.</CardDescription>
        </CardHeader>
      </Card>,
    );
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
