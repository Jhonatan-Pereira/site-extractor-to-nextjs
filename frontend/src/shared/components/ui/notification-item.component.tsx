import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Avatar } from "@/shared/components/ui/avatar.component";
import { cn } from "@/shared/utils/cn";

export interface NotificationItemProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  time?: ReactNode;
  unread?: boolean;
  icon?: ReactNode;
  avatarFallback?: string;
}

export const NotificationItem = forwardRef<HTMLDivElement, NotificationItemProps>(
  ({ className, title, description, time, unread, icon, avatarFallback, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "flex items-start gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-ui-accent/60",
        className,
      )}
      {...props}
    >
      {icon ? (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ui-accent text-ui-muted-foreground">
          {icon}
        </div>
      ) : (
        <Avatar size="md" fallback={avatarFallback} />
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <p className="text-sm font-medium">{title}</p>
          {unread ? <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-ui-destructive" /> : null}
        </div>
        {description ? (
          <p className="mt-1 text-sm text-ui-muted-foreground">{description}</p>
        ) : null}
        {time ? <p className="mt-1 text-uiXs text-ui-muted-foreground">{time}</p> : null}
      </div>
    </div>
  ),
);

NotificationItem.displayName = "NotificationItem";
