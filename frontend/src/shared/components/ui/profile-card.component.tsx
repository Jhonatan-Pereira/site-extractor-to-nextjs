import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Avatar } from "@/shared/components/ui/avatar.component";
import { Badge } from "@/shared/components/ui/badge.component";
import { Button } from "@/shared/components/ui/button.component";
import { Card } from "@/shared/components/ui/card.component";

export interface ProfileCardMetric {
  label: string;
  value: string;
}

export interface ProfileCardProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  role: string;
  avatarSrc?: string;
  avatarFallback?: string;
  status?: ReactNode;
  metrics?: ProfileCardMetric[];
  action?: ReactNode;
}

export const ProfileCard = forwardRef<HTMLDivElement, ProfileCardProps>(
  (
    {
      name,
      role,
      avatarSrc,
      avatarFallback,
      status,
      metrics = [],
      action,
      ...props
    },
    ref,
  ) => (
    <Card ref={ref} interactive {...props}>
      <Card.Content className="p-6">
        <div className="flex flex-col items-center text-center">
          <Avatar src={avatarSrc} fallback={avatarFallback} size="lg" />
          <h3 className="mt-4 text-base font-semibold">{name}</h3>
          <p className="text-sm text-ui-muted-foreground">{role}</p>
          {status ? <div className="mt-2">{status}</div> : null}
          {metrics.length > 0 ? (
            <div className="mt-5 grid w-full grid-cols-3 gap-3 border-t border-ui-border pt-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="space-y-1">
                  <div className="text-sm font-semibold">{metric.value}</div>
                  <div className="text-uiXs uppercase tracking-widest text-ui-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
          <div className="mt-5 w-full">
            {action ?? (
              <Button fullWidth>
                <Badge variant="secondary" size="tiny" className="hidden" />
                View Profile
              </Button>
            )}
          </div>
        </div>
      </Card.Content>
    </Card>
  ),
);

ProfileCard.displayName = "ProfileCard";
