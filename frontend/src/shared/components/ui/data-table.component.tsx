"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { type HTMLAttributes, type ReactNode } from "react";

import { Card } from "@/shared/components/ui/card.component";
import { LoadingSkeleton } from "@/shared/components/ui/loading-skeleton.component";
import { cn } from "@/shared/utils/cn";

export interface DataTableColumn<TData> {
  key: keyof TData | string;
  header: ReactNode;
  cell?: (row: TData) => ReactNode;
  align?: "left" | "center" | "right";
  sortable?: boolean;
}

export interface DataTableProps<TData> extends HTMLAttributes<HTMLDivElement> {
  columns: DataTableColumn<TData>[];
  data: TData[];
  rowKey: (row: TData) => string;
  loading?: boolean;
  empty?: ReactNode;
  sort?: { key: string; direction: "asc" | "desc" };
  onSortChange?: (key: string, direction: "asc" | "desc") => void;
  toolbar?: ReactNode;
}

function alignClass(align: "left" | "center" | "right" = "left") {
  if (align === "center") return "text-center";
  if (align === "right") return "text-right";
  return "text-left";
}

export function DataTable<TData>({
  className,
  columns,
  data,
  rowKey,
  loading,
  empty,
  sort,
  onSortChange,
  toolbar,
  ...props
}: DataTableProps<TData>) {
  return (
    <Card className={className} {...props}>
      {toolbar ? <Card.Header className="pb-4">{toolbar}</Card.Header> : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse">
          <thead className="bg-ui-table-header">
            <tr className="border-b border-ui-border">
              {columns.map((column) => {
                const active = sort?.key === String(column.key);
                return (
                  <th
                    key={String(column.key)}
                    className={cn(
                      "px-5 py-3 text-uiXs font-semibold uppercase tracking-widest text-ui-muted-foreground",
                      alignClass(column.align),
                    )}
                  >
                    {column.sortable && onSortChange ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 transition-colors hover:text-ui-foreground"
                        onClick={() =>
                          onSortChange(
                            String(column.key),
                            active && sort?.direction === "asc" ? "desc" : "asc",
                          )
                        }
                      >
                        {column.header}
                        {active ? (
                          sort?.direction === "asc" ? (
                            <ArrowUp className="size-3.5" />
                          ) : (
                            <ArrowDown className="size-3.5" />
                          )
                        ) : (
                          <ArrowUpDown className="size-3.5" />
                        )}
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, rowIndex) => (
                  <tr key={`skeleton-${rowIndex}`} className="border-b border-ui-border/50">
                    {columns.map((column, index) => (
                      <td key={`${String(column.key)}-${index}`} className="px-5 py-4">
                        <LoadingSkeleton variant="tableRow" className="h-4 w-full max-w-[160px]" />
                      </td>
                    ))}
                  </tr>
                ))
              : data.map((row, rowIndex) => (
                  <tr
                    key={rowKey(row)}
                    className={cn(
                      "border-b border-ui-border/50 transition-colors hover:bg-ui-table-rowHover",
                      rowIndex % 2 === 1 && "bg-ui-table-stripe/40",
                    )}
                  >
                    {columns.map((column) => (
                      <td
                        key={String(column.key)}
                        className={cn("px-5 py-3 text-sm", alignClass(column.align))}
                      >
                        {column.cell
                          ? column.cell(row)
                          : String((row as Record<string, unknown>)[String(column.key)] ?? "")}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>
      {!loading && data.length === 0 ? (
        <Card.Content className="p-6">{empty}</Card.Content>
      ) : null}
    </Card>
  );
}
