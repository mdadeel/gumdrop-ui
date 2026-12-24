import { forwardRef, useMemo, useState } from "react";
import { cn } from "../../lib/cn";

export interface CalendarProps {
  /** Selected date (controlled). */
  value?: Date | null;
  /** Callback when a date is selected. */
  onSelect?: (date: Date) => void;
  /** Displayed month (controlled). Defaults to value or today. */
  month?: Date;
  /** Callback when displayed month changes. */
  onMonthChange?: (month: Date) => void;
  /** Earliest selectable date (inclusive). */
  min?: Date;
  /** Latest selectable date (inclusive). */
  max?: Date;
  /** Disables the entire calendar. */
  disabled?: boolean;
  /** Additional class names. */
  className?: string;
  /** Additional props spread to the container. */
  [key: string]: unknown;
}

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function endOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth() + 1, 0);
}

function addMonths(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth() + n, 1);
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isInRange(d: Date, min?: Date, max?: Date) {
  if (min && d < min) return false;
  if (max && d > max) return false;
  return true;
}

function getDayGrid(month: Date) {
  const first = startOfMonth(month);
  const last = endOfMonth(month);
  const startDay = first.getDay(); // 0 = Sun
  const daysInMonth = last.getDate();

  const cells: (Date | null)[] = [];
  // leading days from previous month (as buttons, marked out-of-month)
  const prevMonthLast = endOfMonth(addMonths(month, -1));
  for (let i = startDay - 1; i >= 0; i--) {
    cells.push(new Date(prevMonthLast.getFullYear(), prevMonthLast.getMonth(), prevMonthLast.getDate() - i));
  }
  // days of month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(month.getFullYear(), month.getMonth(), d));
  }
  // trailing days from next month (as buttons, marked out-of-month)
  let nextMonthDay = 1;
  while (cells.length < 42) {
    cells.push(new Date(month.getFullYear(), month.getMonth() + 1, nextMonthDay));
    nextMonthDay++;
  }
  return cells;
}

export const Calendar = forwardRef<HTMLDivElement, CalendarProps>(
  function Calendar(
    {
      value,
      onSelect,
      month: controlledMonth,
      onMonthChange,
      min,
      max,
      disabled = false,
      className,
      ...props
    }: CalendarProps,
    ref,
  ) {
    const defaultMonth = useMemo(
      () => (value ? startOfMonth(value) : startOfMonth(new Date())),
      [value],
    );

    const [internalMonth, setInternalMonth] = useState(defaultMonth);
    const displayMonth = controlledMonth ?? internalMonth;

    const handleMonthChange = (newMonth: Date) => {
      if (controlledMonth === undefined) {
        setInternalMonth(newMonth);
      }
      onMonthChange?.(newMonth);
    };

    const goPrev = () => handleMonthChange(addMonths(displayMonth, -1));
    const goNext = () => handleMonthChange(addMonths(displayMonth, 1));

    const grid = useMemo(() => getDayGrid(displayMonth), [displayMonth]);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const weekdays = useMemo(() => {
      const fmt = new Intl.DateTimeFormat(undefined, { weekday: "narrow" });
      // Start from Sunday (0) to match getDay()
      return Array.from({ length: 7 }, (_, i) =>
        fmt.format(new Date(2024, 0, 7 + i)), // Jan 7 2024 is a Sunday
      );
    }, []);

    const handleDayClick = (day: Date) => {
      if (disabled) return;
      if (min && day < min) return;
      if (max && day > max) return;
      onSelect?.(day);
    }; 

    const prevMonth = addMonths(displayMonth, -1);
    const nextMonth = addMonths(displayMonth, 1);
    const canGoPrev = !min || prevMonth >= startOfMonth(min);
    const canGoNext = !max || nextMonth <= startOfMonth(max);

    const monthLabel = new Intl.DateTimeFormat(undefined, {
      month: "long",
      year: "numeric",
    }).format(displayMonth);

    return (
      <div
        ref={ref}
        className={cn("gd-calendar", className)}
        data-disabled={disabled || undefined}
        {...props}
      >
        <div className="gd-calendar__header">
          <button
            type="button"
            className="gd-calendar__nav"
            aria-label="Previous month"
            onClick={goPrev}
            disabled={!canGoPrev || disabled}
          >
            <svg
              className="gd-calendar__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <div className="gd-calendar__title" aria-live="polite">
            {monthLabel}
          </div>
          <button
            type="button"
            className="gd-calendar__nav"
            aria-label="Next month"
            onClick={goNext}
            disabled={!canGoNext || disabled}
          >
            <svg
              className="gd-calendar__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M9 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="gd-calendar__weekdays" role="row">
          {weekdays.map((day, i) => (
            <div key={i} className="gd-calendar__weekday" role="columnheader">
              {day}
            </div>
          ))}
        </div>

        <div className="gd-calendar__grid" role="grid" aria-label={monthLabel}>
          {grid.map((day, idx) => {
            if (!day) {
              return (
                <div key={idx} className="gd-calendar__cell gd-calendar__cell--empty" role="gridcell" />
              );
            }

            const selected = value && isSameDay(day, value);
            const isToday = isSameDay(day, today);
            const inRange = isInRange(day, min, max);
            const outOfMonth =
              day.getMonth() !== displayMonth.getMonth();

            return (
              <button
                key={idx}
                type="button"
                role="gridcell"
                className={cn(
                  "gd-calendar__day",
                  selected && "gd-calendar__day--selected",
                  isToday && "gd-calendar__day--today",
                  outOfMonth && "gd-calendar__day--out-of-month",
                  !inRange && "gd-calendar__day--disabled",
                )}
                aria-selected={selected ? "true" : "false"}
                aria-disabled={!inRange || disabled}
                aria-label={new Intl.DateTimeFormat(undefined, {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                }).format(day)}
                onClick={() => handleDayClick(day)}
                disabled={!inRange || disabled}
              >
                {day.getDate()}
              </button>
            );
          })}
        </div>
      </div>
    );
  },
);

Calendar.displayName = "Calendar";