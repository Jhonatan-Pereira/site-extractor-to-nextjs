"use client";

import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { MenuItem } from "./menu-item.component";
import type { MenuGroup as MenuGroupType, MenuNode } from "./menu.types";

function hasActiveChild(nodes: MenuNode[], pathname: string): boolean {
  return nodes.some((node) => {
    if (node.type === "item") {
      return pathname === node.href || pathname.startsWith(`${node.href}/`);
    }

    if (node.type === "group") {
      return hasActiveChild(node.children, pathname);
    }

    return false;
  });
}

export function MenuGroup({
  group,
  collapsed = false,
}: {
  group: MenuGroupType;
  collapsed?: boolean;
}) {
  const pathname = usePathname();
  const Icon = group.icon;
  const containsActive = hasActiveChild(group.children, pathname);
  const [manualOpen, setManualOpen] = useState(containsActive);
  const open = containsActive || manualOpen;

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        title={collapsed ? group.label : undefined}
        onClick={() => {
          /* behavior #1: group header toggles subtree and chevron rotation */
          setManualOpen((current) => !current);
        }}
        className={[
          "flex w-full items-center rounded-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em]",
          "transition-colors duration-adminMenuFast text-adminMenu-sectionTitle hover:text-adminMenu-text",
          containsActive ? "text-adminMenu-text" : "",
          collapsed ? "justify-center" : "gap-2",
        ].join(" ")}
      >
        {Icon ? (
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md">
            <Icon className="h-4 w-4" aria-hidden />
          </span>
        ) : null}
        {collapsed ? null : <span className="flex-1 text-start">{group.label}</span>}
        {collapsed ? null : (
          <ChevronRight
            className={[
              "h-3 w-3 transition-transform duration-adminMenuFast",
              open ? "rotate-90" : "",
            ].join(" ")}
            aria-hidden
          />
        )}
      </button>
      {collapsed ? null : (
        <div
          className={[
            "grid overflow-hidden transition-all duration-adminMenuFast ease-adminMenu",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-60",
          ].join(" ")}
        >
          <div className="overflow-hidden">
            <div className="mt-1 space-y-0.5">
              {group.children.map((child) => {
                if (child.type === "item") {
                  return <MenuItem key={child.href} item={child} nested />;
                }

                if (child.type === "group") {
                  return <MenuGroup key={child.label} group={child} />;
                }

                return null;
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
