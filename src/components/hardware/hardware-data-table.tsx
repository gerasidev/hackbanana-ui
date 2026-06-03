import * as React from "react";

import { cn } from "../../lib/cn";

export type HardwareDataTableColumn<TRow> = {
  id: string;
  header: React.ReactNode;
  cell: (row: TRow, rowIndex: number) => React.ReactNode;
  align?: "left" | "center" | "right";
  className?: string;
  headerClassName?: string;
  width?: string;
};

export type HardwareDataTableProps<TRow> = {
  columns: HardwareDataTableColumn<TRow>[];
  rows: TRow[];
  getRowKey?: (row: TRow, rowIndex: number) => React.Key;
  title?: React.ReactNode;
  description?: React.ReactNode;
  toolbar?: React.ReactNode;
  footer?: React.ReactNode;
  emptyState?: React.ReactNode;
  loading?: boolean;
  density?: "compact" | "default" | "spacious";
  minWidth?: number;
  className?: string;
};

function alignClass(align: HardwareDataTableColumn<unknown>["align"]) {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
}

function densityClass(density: HardwareDataTableProps<unknown>["density"]) {
  if (density === "compact") return "px-3 py-2 text-xs";
  if (density === "spacious") return "px-4 py-4 text-sm";
  return "px-3 py-3 text-sm";
}

export function HardwareDataTable<TRow>({
  columns,
  rows,
  getRowKey,
  title,
  description,
  toolbar,
  footer,
  emptyState = "No records found.",
  loading = false,
  density = "default",
  minWidth = 680,
  className,
}: HardwareDataTableProps<TRow>) {
  const hasHeader = Boolean(title || description || toolbar);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[8px] border border-black bg-white text-[var(--hb-ink)] shadow-[var(--hb-shadow-card)]",
        className,
      )}
    >
      {hasHeader ? (
        <div className="flex flex-col gap-3 border-b border-black bg-[var(--hb-paper)] px-4 py-3 md:flex-row md:items-center md:justify-between">
          <div>
            {title ? <h3 className="text-base font-black tracking-tight text-black">{title}</h3> : null}
            {description ? <p className="mt-1 text-xs font-medium leading-5 text-black/58">{description}</p> : null}
          </div>
          {toolbar ? <div className="flex shrink-0 flex-wrap items-center gap-2">{toolbar}</div> : null}
        </div>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left" style={{ minWidth }}>
          <thead>
            <tr className="border-b border-black bg-[var(--hb-yellow)]">
              {columns.map((column) => (
                <th
                  key={column.id}
                  style={{ width: column.width }}
                  className={cn(
                    "px-3 py-2.5 text-[10px] font-black uppercase tracking-[0.16em] text-black",
                    alignClass(column.align),
                    column.headerClassName,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-black/15">
            {loading ? (
              <tr>
                <td colSpan={columns.length} className="px-3 py-8 text-center text-sm font-bold text-black/50">
                  Loading...
                </td>
              </tr>
            ) : rows.length > 0 ? (
              rows.map((row, rowIndex) => (
                <tr key={getRowKey?.(row, rowIndex) ?? rowIndex} className="bg-white hover:bg-[var(--hb-paper-muted)]">
                  {columns.map((column) => (
                    <td
                      key={column.id}
                      className={cn(
                        "font-medium text-black/78",
                        densityClass(density),
                        alignClass(column.align),
                        column.className,
                      )}
                    >
                      {column.cell(row, rowIndex)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-3 py-8 text-center text-sm font-bold text-black/50">
                  {emptyState}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {footer ? <div className="border-t border-black bg-[var(--hb-paper-muted)] px-4 py-3">{footer}</div> : null}
    </div>
  );
}
