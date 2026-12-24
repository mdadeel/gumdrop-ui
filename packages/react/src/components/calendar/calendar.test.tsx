import { createRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Calendar } from "./calendar";

describe("Calendar", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date(2024, 5, 15) }); // June 15, 2024
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const june2024 = new Date(2024, 5, 1);
  const june10 = new Date(2024, 5, 10);
  const june5 = new Date(2024, 5, 5);
  const june20 = new Date(2024, 5, 20);

  // Helper to find day by date number (accessible name format: "Weekday, Month Day, Year")
  const dayName = (day: number, month = "June", year = 2024) =>
    new RegExp(`${month} ${day}, ${year}`, "i");

  it("renders a single month grid with 7 columns", () => {
    render(<Calendar month={june2024} />);
    const grid = screen.getByRole("grid");
    expect(grid).toBeInTheDocument();

    // 7 weekday headers
    const weekdays = screen.getAllByRole("columnheader");
    expect(weekdays).toHaveLength(7);

    // 42 day cells (6 weeks × 7 days)
    const days = screen.getAllByRole("gridcell");
    expect(days).toHaveLength(42);
  });

  it("shows correct month label", () => {
    render(<Calendar month={june2024} />);
    expect(screen.getByText("June 2024")).toBeInTheDocument();
  });

  it("highlights today with a dot indicator", () => {
    render(<Calendar month={june2024} />);
    const todayBtn = screen.getByRole("grid").querySelector(".gd-calendar__day--today");
    expect(todayBtn).toBeInTheDocument();
    expect(todayBtn).toHaveClass("gd-calendar__day--today");
  });

  it("selects a date and calls onSelect", () => {
    const onSelect = vi.fn();
    render(<Calendar month={june2024} onSelect={onSelect} />);

    const day15 = screen.getByRole("gridcell", { name: dayName(15) });
    fireEvent.click(day15);

    expect(onSelect).toHaveBeenCalledTimes(1);
    const calledDate = onSelect.mock.calls[0][0];
    expect(calledDate).toBeInstanceOf(Date);
    expect(calledDate.getDate()).toBe(15);
    expect(calledDate.getMonth()).toBe(5); // June
    expect(calledDate.getFullYear()).toBe(2024);
  });

  it("applies selected class to chosen date", () => {
    render(<Calendar month={june2024} value={june10} />);

    const day10 = screen.getByRole("gridcell", { name: dayName(10) });
    expect(day10).toHaveClass("gd-calendar__day--selected");
    expect(day10).toHaveAttribute("aria-selected", "true");
  });

  it("navigates to previous month", () => {
    const onMonthChange = vi.fn();
    render(<Calendar month={june2024} onMonthChange={onMonthChange} />);

    const prevBtn = screen.getByRole("button", { name: "Previous month" });
    fireEvent.click(prevBtn);

    expect(onMonthChange).toHaveBeenCalledTimes(1);
    const newMonth = onMonthChange.mock.calls[0][0];
    expect(newMonth.getMonth()).toBe(4); // May
    expect(newMonth.getFullYear()).toBe(2024);
  });

  it("navigates to next month", () => {
    const onMonthChange = vi.fn();
    render(<Calendar month={june2024} onMonthChange={onMonthChange} />);

    const nextBtn = screen.getByRole("button", { name: "Next month" });
    fireEvent.click(nextBtn);

    expect(onMonthChange).toHaveBeenCalledTimes(1);
    const newMonth = onMonthChange.mock.calls[0][0];
    expect(newMonth.getMonth()).toBe(6); // July
    expect(newMonth.getFullYear()).toBe(2024);
  });

  it("disables previous button when at min month", () => {
    render(<Calendar min={june2024} month={june2024} />);
    const prevBtn = screen.getByRole("button", { name: "Previous month" });
    expect(prevBtn).toBeDisabled();
  });

  it("disables next button when at max month", () => {
    render(<Calendar max={june2024} month={june2024} />);
    const nextBtn = screen.getByRole("button", { name: "Next month" });
    expect(nextBtn).toBeDisabled();
  });

  it("disables days before min date", () => {
    render(<Calendar month={june2024} min={june10} />);
    const day5 = screen.getByRole("gridcell", { name: dayName(5) });
    expect(day5).toBeDisabled();
    expect(day5).toHaveClass("gd-calendar__day--disabled");
  });

  it("disables days after max date", () => {
    render(<Calendar month={june2024} max={june10} />);
    const day15 = screen.getByRole("gridcell", { name: dayName(15) });
    expect(day15).toBeDisabled();
    expect(day15).toHaveClass("gd-calendar__day--disabled");
  });

  it("does not call onSelect for disabled days", () => {
    const onSelect = vi.fn();
    render(<Calendar month={june2024} min={june10} onSelect={onSelect} />);

    const day5 = screen.getByRole("gridcell", { name: dayName(5) });
    fireEvent.click(day5);

    expect(onSelect).not.toHaveBeenCalled();
  });

  it("disabled prop disables entire calendar", () => {
    render(<Calendar month={june2024} disabled />);

    const root = screen.getByRole("grid").parentElement;
    expect(root).toHaveAttribute("data-disabled", "true");

    const prevBtn = screen.getByRole("button", { name: "Previous month" });
    const nextBtn = screen.getByRole("button", { name: "Next month" });
    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeDisabled();

    const day15 = screen.getByRole("gridcell", { name: dayName(15) });
    expect(day15).toBeDisabled();
  });

  it("forwards ref to the container div", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Calendar ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("gd-calendar");
  });

  it("merges custom className with component classes", () => {
    render(<Calendar className="custom-class" />);
    expect(screen.getByRole("grid").parentElement).toHaveClass("gd-calendar", "custom-class");
  });

  it("shows out-of-month days with muted style", () => {
    // Use July 2024 (starts Monday) so we see trailing June days
    const july2024 = new Date(2024, 6, 1);
    render(<Calendar month={july2024} />);
    // June 30 should appear as out-of-month (last day of previous month)
    const day30 = screen.getByRole("gridcell", { name: /June 30, 2024/i });
    expect(day30).toHaveClass("gd-calendar__day--out-of-month");
  });

  it("uses Intl.DateTimeFormat for weekday headers", () => {
    render(<Calendar month={june2024} />);
    const weekdays = screen.getAllByRole("columnheader");
    // Should have 7 weekday abbreviations
    expect(weekdays.length).toBe(7);
    weekdays.forEach((wd) => {
      expect(wd.textContent?.length).toBeGreaterThan(0);
    });
  });

  it("controlled month prop overrides internal state", () => {
    const { rerender } = render(<Calendar month={new Date(2024, 0, 1)} />);
    expect(screen.getByText("January 2024")).toBeInTheDocument();

    rerender(<Calendar month={new Date(2024, 11, 1)} />);
    expect(screen.getByText("December 2024")).toBeInTheDocument();
  });

  it("value prop controls selection (controlled)", () => {
    const { rerender } = render(<Calendar month={june2024} value={june5} />);
    expect(screen.getByRole("gridcell", { name: dayName(5) })).toHaveClass(
      "gd-calendar__day--selected",
    );

    rerender(<Calendar month={june2024} value={june20} />);
    expect(screen.getByRole("gridcell", { name: dayName(5) })).not.toHaveClass(
      "gd-calendar__day--selected",
    );
    expect(screen.getByRole("gridcell", { name: dayName(20) })).toHaveClass(
      "gd-calendar__day--selected",
    );
  });

  it("renders without crashing when value is null", () => {
    render(<Calendar month={june2024} value={null} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });
});