import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type MenuItem = {
  type: "item";
  label: string;
  href: string;
  icon?: IconComponent;
  badge?: string;
};

export type MenuGroup = {
  type: "group";
  label: string;
  icon?: IconComponent;
  children: MenuNode[];
};

export type MenuSection = {
  type: "section";
  label: string;
};

export type MenuDivider = {
  type: "divider";
};

export type MenuNode = MenuItem | MenuGroup | MenuSection | MenuDivider;
