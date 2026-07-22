"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useMenuState } from "@/shared/template/admin/use-menu-state.hook";
import { SIGNAL_TOPBAR_CONFIG } from "./topbar.config";
import { TopbarActions } from "./topbar-actions.component";
import { TopbarMobileToggle } from "./topbar-mobile-toggle.component";
import { TopbarSearch } from "./topbar-search.component";
import { TopbarUserMenu } from "./topbar-user-menu.component";

export function Topbar() {
  const pathname = usePathname();
  const { openOnMobile } = useMenuState();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdownId(null);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setOpenDropdownId(null);
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, [pathname]);

  const handleToggleDropdown = (dropdownId: string) => {
    setOpenDropdownId((current) => (current === dropdownId ? null : dropdownId));
  };

  return (
    <div
      ref={rootRef}
      className="flex flex-1 items-center justify-between gap-adminTopbarGap px-adminTopbarPaddingX py-0"
    >
      <div className="flex items-center gap-adminTopbarGap">
        <TopbarMobileToggle
          onClick={() => {
            openOnMobile();
          }}
        />
        <TopbarSearch config={SIGNAL_TOPBAR_CONFIG.search} />
      </div>

      <div className="flex items-center gap-2">
        <TopbarActions openDropdownId={openDropdownId} onToggleDropdown={handleToggleDropdown} />
        <TopbarUserMenu
          user={SIGNAL_TOPBAR_CONFIG.user}
          isOpen={openDropdownId === SIGNAL_TOPBAR_CONFIG.user.dropdown.id}
          onToggle={() => handleToggleDropdown(SIGNAL_TOPBAR_CONFIG.user.dropdown.id)}
        />
      </div>
    </div>
  );
}
