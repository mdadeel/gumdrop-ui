import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";

function Sample() {
  return (
    <Table>
      <TableCaption>Invoices</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>INV-001</TableCell>
          <TableCell>$250.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe("Table", () => {
  it("renders headers as column headers with the caption", () => {
    render(<Sample />);
    expect(screen.getByRole("table", { name: "Invoices" })).toBeInTheDocument();
    expect(screen.getAllByRole("columnheader")).toHaveLength(2);
    expect(screen.getByRole("cell", { name: "INV-001" })).toBeInTheDocument();
  });

  it("makes the scroll container keyboard focusable", () => {
    render(<Sample />);
    expect(screen.getByRole("region", { name: "Scrollable table" })).toHaveAttribute("tabindex", "0");
  });

  it("forwards refs and sets data-slot attributes", () => {
    const tableRef = createRef<HTMLTableElement>();
    const headRef = createRef<HTMLTableCellElement>();
    const cellRef = createRef<HTMLTableCellElement>();

    render(
      <Table ref={tableRef}>
        <TableHeader>
          <TableRow>
            <TableHead ref={headRef}>Col</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell ref={cellRef}>Val</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );

    expect(tableRef.current).toBeInstanceOf(HTMLTableElement);
    expect(tableRef.current).toHaveAttribute("data-slot", "table");
    expect(headRef.current).toBeInstanceOf(HTMLTableCellElement);
    expect(headRef.current).toHaveAttribute("data-slot", "table-head");
    expect(cellRef.current).toBeInstanceOf(HTMLTableCellElement);
    expect(cellRef.current).toHaveAttribute("data-slot", "table-cell");
  });

  it("has no axe violations", async () => {
    const { container } = render(<Sample />);
    const results = await axe.run(container, { rules: { "color-contrast": { enabled: false } } });
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
