import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cn } from "../../lib/cn";

/** Wraps the table so wide content scrolls sideways on small screens instead of breaking the layout. */
export const Table = forwardRef<HTMLTableElement, ComponentPropsWithoutRef<"table">>(
  function Table({ className, ...props }, ref) {
    return (
      <div
        data-slot="table-container"
        className="gd-table-wrap"
        role="region"
        aria-label="Scrollable table"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- The overflow region must be keyboard scrollable.
        tabIndex={0}
      >
        <table ref={ref} data-slot="table" className={cn("gd-table", className)} {...props} />
      </div>
    );
  },
);
Table.displayName = "Table";

export const TableHeader = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"thead">>(
  function TableHeader({ className, ...props }, ref) {
    return (
      <thead ref={ref} data-slot="table-header" className={cn("gd-table__head", className)} {...props} />
    );
  },
);
TableHeader.displayName = "TableHeader";

export const TableBody = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"tbody">>(
  function TableBody({ className, ...props }, ref) {
    return (
      <tbody ref={ref} data-slot="table-body" className={cn("gd-table__body", className)} {...props} />
    );
  },
);
TableBody.displayName = "TableBody";

export const TableFooter = forwardRef<HTMLTableSectionElement, ComponentPropsWithoutRef<"tfoot">>(
  function TableFooter({ className, ...props }, ref) {
    return (
      <tfoot ref={ref} data-slot="table-footer" className={cn("gd-table__footer", className)} {...props} />
    );
  },
);
TableFooter.displayName = "TableFooter";

export const TableRow = forwardRef<HTMLTableRowElement, ComponentPropsWithoutRef<"tr">>(
  function TableRow({ className, ...props }, ref) {
    return <tr ref={ref} data-slot="table-row" className={cn("gd-table__row", className)} {...props} />;
  },
);
TableRow.displayName = "TableRow";

export const TableHead = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"th">>(
  function TableHead({ className, ...props }, ref) {
    return (
      <th ref={ref} scope="col" data-slot="table-head" className={cn("gd-table__th", className)} {...props} />
    );
  },
);
TableHead.displayName = "TableHead";

export const TableCell = forwardRef<HTMLTableCellElement, ComponentPropsWithoutRef<"td">>(
  function TableCell({ className, ...props }, ref) {
    return <td ref={ref} data-slot="table-cell" className={cn("gd-table__td", className)} {...props} />;
  },
);
TableCell.displayName = "TableCell";

export const TableCaption = forwardRef<HTMLTableCaptionElement, ComponentPropsWithoutRef<"caption">>(
  function TableCaption({ className, ...props }, ref) {
    return (
      <caption
        ref={ref}
        data-slot="table-caption"
        className={cn("gd-table__caption", className)}
        {...props}
      />
    );
  },
);
TableCaption.displayName = "TableCaption";
