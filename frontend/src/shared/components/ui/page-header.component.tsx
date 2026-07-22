import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import {
  Breadcrumb,
  type BreadcrumbItem,
} from "@/shared/components/ui/breadcrumb.component";
import { cn } from "@/shared/utils/cn";

export interface PageHeaderProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  action?: ReactNode;
}

export const PageHeader = forwardRef<HTMLDivElement, PageHeaderProps>(
  ({ className, title, description, breadcrumbs, action, ...props }, ref) => (
    <div ref={ref} className={cn("mb-6 space-y-2", className)} {...props}>
      {breadcrumbs ? <Breadcrumb items={breadcrumbs} /> : null}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          {description ? (
            <p className="mt-1 text-sm text-ui-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  ),
);

PageHeader.displayName = "PageHeader";
