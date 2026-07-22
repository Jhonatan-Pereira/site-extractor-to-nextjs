"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MenuItem as MenuItemType } from "./menu.types";

export function MenuItem({
  item,
  collapsed = false,
  nested = false,
}: {
  item: MenuItemType;
  collapsed?: boolean;
  nested?: boolean;
}) {
  const pathname = usePathname();
  const Icon = item.icon;
  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <Link
      href={item.href}
      aria-current={active ? "page" : undefined}
      title={collapsed ? item.label : undefined}
      className={[
        "group relative flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-adminMenuFast",
        "text-adminMenu-text hover:bg-adminMenu-bgHover hover:text-adminMenu-textHover",
        active ? "bg-adminMenu-bgActive text-adminMenu-textActive" : "",
        collapsed ? "justify-center" : "gap-3",
        nested ? "ms-3" : "",
      ].join(" ")}
    >
      {active ? (
        <span
          className="absolute inset-y-1 start-0 w-0.5 rounded-full bg-adminMenu-activeIndicator"
          aria-hidden
        />
      ) : null}
      {Icon ? (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
          <Icon className="h-4 w-4 shrink-0" aria-hidden />
        </span>
      ) : null}
      {collapsed ? null : <span className="min-w-0 flex-1 truncate">{item.label}</span>}
      {item.badge && !collapsed ? (
        <span
          className={[
            "ms-auto flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold",
            active
              ? "bg-adminMenu-badgeBgActive text-adminMenu-badgeText"
              : "bg-adminMenu-badgeBg text-adminMenu-badgeText",
          ].join(" ")}
        >
          {item.badge}
        </span>
      ) : null}
    </Link>
  );
}
