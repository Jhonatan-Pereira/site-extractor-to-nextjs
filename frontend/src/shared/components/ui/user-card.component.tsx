import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Avatar } from "@/shared/components/ui/avatar.component";
import { cn } from "@/shared/utils/cn";

export interface UserCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  avatarSrc?: string;
  avatarFallback?: string;
  meta?: ReactNode;
}

export const UserCard = forwardRef<HTMLDivElement, UserCardProps>(
  ({ className, name, role, avatarSrc, avatarFallback, meta, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("flex items-center gap-3 rounded-lg px-2 py-2", className)}
      {...props}
    >
      <Avatar src={avatarSrc} fallback={avatarFallback} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="truncate text-sm font-medium">{name}</div>
        <div className="text-[11px] text-ui-muted-foreground">{role}</div>
      </div>
      {meta ? <div className="shrink-0">{meta}</div> : null}
    </div>
  ),
);

UserCard.displayName = "UserCard";
