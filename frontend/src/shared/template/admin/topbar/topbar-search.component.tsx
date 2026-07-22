"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { TopbarSearchConfig } from "./topbar.types";

type TopbarSearchProps = {
  config: TopbarSearchConfig;
  onTrigger?: () => void;
};

export function TopbarSearch({ config, onTrigger }: TopbarSearchProps) {
  const [value, setValue] = useState("");
  const [expanded, setExpanded] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (expanded) {
      inputRef.current?.blur();
    }
  }, [expanded]);

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        // TODO: integrar com logica de busca real
      }}
      className={cn(
        "relative hidden h-adminTopbarSearchHeight w-adminTopbarSearch items-center rounded-lg border border-adminTopbar-searchBorder bg-adminTopbar-searchBg pe-4 ps-9 text-start text-adminTopbar-searchText transition-colors duration-adminTopbar ease-adminTopbar hover:bg-adminTopbar-searchBgHover sm:flex",
        config.hiddenBelow === "sm" && "hidden sm:flex",
      )}
    >
      <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-adminTopbar-searchPlaceholder" aria-hidden="true" />
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setExpanded(true)}
        onClick={onTrigger}
        placeholder={config.placeholder}
        className="flex-1 bg-transparent text-sm text-adminTopbar-searchText outline-none placeholder:text-adminTopbar-searchPlaceholder"
      />
      {config.shortcut ? (
        <kbd className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 rounded border border-adminTopbar-searchBorder bg-adminTopbar-searchKbdBg px-1.5 text-[10px] font-medium text-adminTopbar-searchPlaceholder">
          {config.shortcut}
        </kbd>
      ) : null}
    </form>
  );
}
