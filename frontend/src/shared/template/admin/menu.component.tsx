"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { Logo } from "./logo.component";
import { adminMenuSections } from "./admin-menu.config";
import { useMenuState } from "./use-menu-state.hook";

function isItemActive(pathname: string, href: string) {
  return pathname === href;
}

export function Menu() {
  const pathname = usePathname();
  const { closeOnMobile } = useMenuState();

  return (
    <div className="flex h-full flex-col">
      <div className="relative">
        <Link href="/dashboard/home" className="block px-8 py-6 text-center">
          <Logo />
        </Link>
        <button
          type="button"
          aria-label="Fechar menu"
          onClick={closeOnMobile}
          className="absolute right-0 top-0 grid h-8 max-h-8 w-8 max-w-8 place-items-center rounded-lg rounded-br-none rounded-tl-none text-white transition-colors hover:bg-white/10 active:bg-white/30 xl:hidden"
        >
          <XMarkIcon aria-hidden="true" className="h-5 w-5" strokeWidth={2.5} />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto">
        <div className="m-4">
          {adminMenuSections.map((section) => (
            <ul key={section.title ?? "main"} className="mb-4 flex flex-col gap-1">
              {section.title ? (
                <li className="mx-3.5 mb-2 mt-4">
                  <p className="text-sm font-black uppercase text-[var(--shell-heading)] opacity-75">
                    {section.title}
                  </p>
                </li>
              ) : null}

              {section.items.map((item) => {
                const active = isItemActive(pathname, item.href);
                const Icon = item.icon;

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeOnMobile}
                      aria-current={active ? "page" : undefined}
                      className="block"
                    >
                      <span
                        className={[
                          "flex w-full items-center gap-4 rounded-lg px-4 py-3 text-left text-xs font-bold capitalize transition-all",
                          active
                            ? "bg-gradient-to-tr from-gray-900 to-gray-800 text-white shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20"
                            : "text-[var(--shell-muted)] hover:bg-[var(--shell-hover)] active:bg-[var(--shell-active-press)]",
                        ].join(" ")}
                      >
                        <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-inherit" />
                        <span className="text-base font-medium leading-relaxed text-inherit">
                          {item.label}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </nav>
    </div>
  );
}
