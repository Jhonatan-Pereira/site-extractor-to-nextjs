"use client";

import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { TopbarActionButton } from "./topbar-action-button.component";

export function TopbarThemeToggle() {
  // TODO: integrar com sistema de tema real (next-themes ou similar)
  const [visualMode, setVisualMode] = useState<"light" | "dark">("dark");

  return (
    <TopbarActionButton
      icon={visualMode === "dark" ? <Moon className="h-4 w-4" aria-hidden="true" /> : <Sun className="h-4 w-4" aria-hidden="true" />}
      label="Toggle theme"
      onClick={() => setVisualMode((current) => (current === "dark" ? "light" : "dark"))}
    />
  );
}
