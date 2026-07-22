import { ChevronLeft, ChevronRight } from "lucide-react";
import { forwardRef, type HTMLAttributes } from "react";

import { Button } from "@/shared/components/ui/button.component";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select.component";
import { cn } from "@/shared/utils/cn";

export interface PaginationProps extends HTMLAttributes<HTMLDivElement> {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
}

export const Pagination = forwardRef<HTMLDivElement, PaginationProps>(
  (
    {
      className,
      currentPage,
      totalPages,
      onPageChange,
      pageSize,
      pageSizeOptions = [10, 20, 50],
      onPageSizeChange,
      ...props
    },
    ref,
  ) => {
    const pages = Array.from({ length: totalPages }, (_, index) => index + 1).slice(
      Math.max(0, currentPage - 3),
      Math.max(5, currentPage + 2),
    );

    return (
      <div
        ref={ref}
        className={cn(
          "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
          className,
        )}
        {...props}
      >
        {onPageSizeChange ? (
          <div className="flex items-center gap-2">
            <span className="text-sm text-ui-muted-foreground">Rows per page</span>
            <Select
              value={String(pageSize ?? pageSizeOptions[0])}
              onValueChange={(value) => onPageSizeChange(Number(value))}
            >
              <SelectTrigger size="sm" className="w-[84px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {pageSizeOptions.map((option) => (
                  <SelectItem key={option} value={String(option)}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : (
          <div />
        )}
        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous page"
            disabled={currentPage <= 1}
            onClick={() => onPageChange?.(currentPage - 1)}
          >
            <ChevronLeft className="size-4" />
          </Button>
          {pages.map((page) => (
            <Button
              key={page}
              variant={page === currentPage ? "default" : "ghost"}
              size="sm"
              className={cn("min-w-8 px-2", page === currentPage && "shadow-uiSm")}
              onClick={() => onPageChange?.(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            variant="outline"
            size="icon"
            aria-label="Next page"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange?.(currentPage + 1)}
          >
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>
    );
  },
);

Pagination.displayName = "Pagination";
