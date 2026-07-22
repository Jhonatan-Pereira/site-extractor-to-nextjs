import Link from "next/link";
import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export interface SearchResultItemProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  href: string;
}

export const SearchResultItem = forwardRef<HTMLAnchorElement, SearchResultItemProps>(
  ({ className, title, description, icon, href, ...props }, ref) => (
    <Link
      ref={ref}
      href={href}
      className={cn(
        "flex items-start gap-3 rounded-lg px-3 py-2 transition-colors hover:bg-ui-accent",
        className,
      )}
      {...props}
    >
      {icon ? (
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-ui-accent text-ui-muted-foreground">
          {icon}
        </div>
      ) : null}
      <div className="min-w-0">
        <div className="text-sm font-medium">{title}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-ui-muted-foreground">{description}</div>
        ) : null}
      </div>
    </Link>
  ),
);

SearchResultItem.displayName = "SearchResultItem";
