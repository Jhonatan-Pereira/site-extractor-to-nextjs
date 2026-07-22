"use client";

import { Bars3Icon } from "@heroicons/react/24/solid";
import { useMenuState } from "./use-menu-state.hook";

export function MenuToggle() {
  const { openOnMobile } = useMenuState();

  return (
    <button
      type="button"
      aria-label="Abrir menu"
      onClick={openOnMobile}
      className="grid h-10 max-h-10 w-10 max-w-10 place-items-center rounded-lg text-[var(--shell-muted)] transition-colors hover:bg-[var(--shell-hover)] active:bg-[var(--shell-active-press)] xl:hidden"
    >
      <Bars3Icon aria-hidden="true" className="h-6 w-6" />
    </button>
  );
}
