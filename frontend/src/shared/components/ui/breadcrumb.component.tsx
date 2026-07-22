import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: ReactNode;
}

export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(
  (
    {
      className,
      items,
      separator = <ChevronRight className="size-3.5 text-ui-breadcrumb-separator" />,
      ...props
    },
    ref,
  ) => (
    <nav
      ref={ref}
      aria-label="Breadcrumb"
      className={cn("text-ui-muted-foreground flex items-center", className)}
      {...props}
    >
      <ol className="flex flex-wrap items-center gap-1.5 break-words text-sm sm:gap-2.5">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {item.href && !isCurrent ? (
                <Link
                  href={item.href}
                  className="hover:text-ui-foreground transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(isCurrent && "text-ui-breadcrumb-active font-medium")}
                >
                  {item.label}
                </span>
              )}
              {!isCurrent ? (
                <span role="presentation" aria-hidden="true" className="[&>svg]:size-3.5">
                  {separator}
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  ),
);

Breadcrumb.displayName = "Breadcrumb";
