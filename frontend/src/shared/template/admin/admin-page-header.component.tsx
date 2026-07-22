"use client";

import { usePathname } from "next/navigation";

function getSegments(pathname: string) {
  return pathname.split("/").filter(Boolean);
}

function formatLabel(value: string) {
  return value.replace(/-/g, " ");
}

export function AdminPageHeader() {
  const pathname = usePathname();
  const segments = getSegments(pathname);
  const parent = segments[0] ?? "dashboard";
  const current = segments.at(-1) ?? "home";

  return (
    <div className="flex flex-1 flex-col-reverse justify-between gap-6 md:flex-row md:items-center">
      <div className="capitalize">
        <nav aria-label="breadcrumb" className="w-max">
          <ol className="flex flex-wrap items-center rounded-md bg-transparent p-0">
            <li className="flex items-center text-sm font-normal text-[var(--shell-heading)] transition-colors duration-300">
              <span className="font-normal opacity-50 transition-all hover:text-blue-500 hover:opacity-100">
                {formatLabel(parent)}
              </span>
              <span className="mx-2 text-sm text-[var(--shell-muted)]">/</span>
            </li>
            <li className="flex items-center text-sm font-normal text-[var(--shell-heading)]">
              <span>{formatLabel(current)}</span>
            </li>
          </ol>
        </nav>
        <h1 className="text-base font-semibold text-[var(--shell-heading)]">
          {formatLabel(current)}
        </h1>
      </div>
    </div>
  );
}
