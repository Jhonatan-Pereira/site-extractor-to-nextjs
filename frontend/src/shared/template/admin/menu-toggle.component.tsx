"use client";

import { ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { useMenuState } from "./use-menu-state.hook";

export function MenuToggle() {
  const { isMobile, mode, toggle } = useMenuState();
  const isDesktopExpanded = !isMobile && mode === "expanded";
  const ariaLabel = isMobile
    ? mode === "mobile-open"
      ? "Fechar menu"
      : "Abrir menu"
    : isDesktopExpanded
      ? "Recolher sidebar"
      : "Expandir sidebar";

  const width = isMobile
    ? "var(--shell-menu-toggle-mobile-w)"
    : "var(--shell-menu-toggle-desktop-w)";
  const height = isMobile
    ? "var(--shell-menu-toggle-mobile-h)"
    : "var(--shell-menu-toggle-desktop-h)";
  const padding = isMobile
    ? "var(--shell-menu-toggle-mobile-padding)"
    : "var(--shell-menu-toggle-desktop-padding)";
  const background = isMobile
    ? "var(--shell-menu-toggle-mobile-bg)"
    : "var(--shell-menu-toggle-desktop-bg)";
  const hoverBackground = isMobile
    ? "var(--shell-menu-toggle-mobile-bg-hover)"
    : "var(--shell-menu-toggle-desktop-bg-hover)";
  const border = isMobile
    ? "var(--shell-menu-toggle-mobile-border)"
    : "var(--shell-menu-toggle-desktop-border)";
  const borderRadius = isMobile
    ? "var(--shell-menu-toggle-mobile-radius)"
    : "var(--shell-menu-toggle-desktop-radius)";
  const color = isMobile
    ? "var(--shell-menu-toggle-mobile-color)"
    : "var(--shell-menu-toggle-desktop-color)";

  return (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-expanded={mode === "expanded" || mode === "mobile-open"}
      onClick={toggle}
      style={{
        display: "inline-flex",
        height: height,
        width: width,
        alignItems: "center",
        justifyContent: "center",
        padding: padding,
        background: background,
        border: border,
        borderRadius: borderRadius,
        color: color,
        cursor: "pointer",
        transition: "background-color 150ms ease, color 150ms ease, transform 300ms ease",
      }}
      onMouseEnter={(event) => {
        event.currentTarget.style.background = hoverBackground;
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.background = background;
      }}
    >
      {isMobile ? (
        <Menu style={{ height: "1.25rem", width: "1.25rem" }} />
      ) : isDesktopExpanded ? (
        <ChevronLeft style={{ height: "0.875rem", width: "0.875rem" }} />
      ) : (
        <ChevronRight style={{ height: "0.875rem", width: "0.875rem" }} />
      )}
    </button>
  );
}
