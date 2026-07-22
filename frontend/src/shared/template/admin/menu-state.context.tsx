"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type MenuMode = "expanded" | "mini" | "mobile-open" | "mobile-closed";

type MenuStateValue = {
  mode: MenuMode;
  isMobile: boolean;
  setMode: (next: MenuMode) => void;
  toggle: () => void;
  openOnMobile: () => void;
  closeOnMobile: () => void;
};

const MenuStateContext = createContext<MenuStateValue | null>(null);
const MENU_BP = 1024;

export function MenuStateProvider({ children }: { children: ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [mode, setModeState] = useState<MenuMode>("expanded");
  const lastDesktopMode = useRef<MenuMode>("expanded");

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${MENU_BP - 1}px)`);

    const syncBreakpoint = () => {
      const mobile = mediaQuery.matches;
      setIsMobile(mobile);

      setModeState((currentMode) => {
        if (mobile) {
          if (currentMode === "expanded" || currentMode === "mini") {
            lastDesktopMode.current = currentMode;
            return "mobile-closed";
          }

          return currentMode;
        }

        if (currentMode === "mobile-open" || currentMode === "mobile-closed") {
          return lastDesktopMode.current;
        }

        return currentMode;
      });
    };

    syncBreakpoint();
    mediaQuery.addEventListener("change", syncBreakpoint);

    return () => mediaQuery.removeEventListener("change", syncBreakpoint);
  }, []);

  const setMode = useCallback((next: MenuMode) => {
    if (isMobile && (next === "expanded" || next === "mini")) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[menu-state] mode "${next}" not supported on mobile`);
      }

      return;
    }

    if (!isMobile && (next === "mobile-open" || next === "mobile-closed")) {
      if (process.env.NODE_ENV !== "production") {
        console.warn(`[menu-state] mode "${next}" not supported on desktop`);
      }

      return;
    }

    setModeState(next);
  }, [isMobile]);

  const toggle = useCallback(() => {
    if (isMobile) {
      setModeState((currentMode) =>
        currentMode === "mobile-open" ? "mobile-closed" : "mobile-open",
      );

      return;
    }

    setModeState((currentMode) => (currentMode === "mini" ? "expanded" : "mini"));
  }, [isMobile]);

  const openOnMobile = useCallback(() => {
    if (isMobile) {
      setModeState("mobile-open");
    }
  }, [isMobile]);

  const closeOnMobile = useCallback(() => {
    if (isMobile) {
      setModeState("mobile-closed");
    }
  }, [isMobile]);

  const value = useMemo<MenuStateValue>(
    () => ({ mode, isMobile, setMode, toggle, openOnMobile, closeOnMobile }),
    [closeOnMobile, isMobile, mode, openOnMobile, setMode, toggle],
  );

  return <MenuStateContext.Provider value={value}>{children}</MenuStateContext.Provider>;
}

export function useMenuStateContext() {
  const context = useContext(MenuStateContext);

  if (!context) {
    throw new Error("useMenuState must be used inside <MenuStateProvider>");
  }

  return context;
}
