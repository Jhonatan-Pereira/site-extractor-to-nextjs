import type { LucideIcon } from "lucide-react";

export function renderLucideIcon(Icon: LucideIcon, className: string) {
  return <Icon className={className} aria-hidden="true" />;
}
