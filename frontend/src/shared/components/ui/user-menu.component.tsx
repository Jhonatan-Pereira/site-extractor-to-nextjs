"use client";

import { LogOut } from "lucide-react";
import type { ReactNode } from "react";

import { ActionMenu } from "@/shared/components/ui/action-menu.component";
import { Button } from "@/shared/components/ui/button.component";
import { UserCard } from "@/shared/components/ui/user-card.component";

export interface UserMenuProps {
  trigger: ReactNode;
  name: string;
  role: string;
  avatarFallback?: string;
  onSignOut?: () => void;
  children?: ReactNode;
}

export function UserMenu({
  trigger,
  name,
  role,
  avatarFallback,
  onSignOut,
  children,
}: UserMenuProps) {
  return (
    <ActionMenu>
      <ActionMenu.Trigger asChild>{trigger}</ActionMenu.Trigger>
      <ActionMenu.Content align="end" className="w-64">
        <div className="px-1 pb-2">
          <UserCard name={name} role={role} avatarFallback={avatarFallback} />
        </div>
        <ActionMenu.Separator />
        {children}
        {children ? <ActionMenu.Separator /> : null}
        <div className="p-1">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            className="justify-start"
            leftIcon={<LogOut className="size-4" />}
            onClick={onSignOut}
          >
            Log out
          </Button>
        </div>
      </ActionMenu.Content>
    </ActionMenu>
  );
}
