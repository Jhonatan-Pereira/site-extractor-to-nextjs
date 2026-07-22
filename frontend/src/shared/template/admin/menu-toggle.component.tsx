"use client";

import { useMenuState } from "./use-menu-state.hook";

export function MenuToggle() {
  const { toggle, isMobile, mode } = useMenuState();
  const isOpen = isMobile ? mode === "mobile-open" : mode === "expanded";

  return (
    <button
      type="button"
      aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
      aria-expanded={isOpen}
      onClick={toggle}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "var(--shell-menu-toggle-w)",
        height: "var(--shell-menu-toggle-h)",
        padding: "var(--shell-menu-toggle-padding)",
        background: "var(--shell-menu-toggle-bg)",
        border: "var(--shell-menu-toggle-border)",
        borderRadius: "var(--shell-menu-toggle-radius)",
        color: "var(--shell-menu-toggle-color)",
        cursor: "pointer",
        transition: "background 150ms ease",
        marginRight: "var(--shell-topbar-toggle-mr)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--shell-menu-toggle-bg-hover)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "var(--shell-menu-toggle-bg)";
      }}
    >
      {isOpen ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          strokeWidth="3"
          className="h-6 w-6"
        >
          <path
            fillRule="evenodd"
            d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
}
