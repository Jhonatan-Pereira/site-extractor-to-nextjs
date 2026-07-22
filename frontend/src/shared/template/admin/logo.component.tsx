type LogoProps = {
  placement?: "aside" | "topbar";
};

export function Logo({ placement: _placement = "aside" }: LogoProps = {}) {
  void _placement;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.75rem",
        color: "var(--shell-aside-text)",
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          display: "inline-flex",
          height: "2rem",
          width: "2rem",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "0.5rem",
          background: "var(--sidebar-primary)",
          color: "var(--sidebar-primary-foreground)",
          flexShrink: 0,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{ height: "1rem", width: "1rem" }}
        >
          <path d="M12 19h8" />
          <path d="m4 17 6-6-6-6" />
        </svg>
      </span>
      <span style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: "0.875rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Signal
        </span>
        <span
          style={{
            fontSize: "0.625rem",
            fontWeight: 500,
            letterSpacing: "0.2em",
            opacity: 0.4,
            textTransform: "uppercase",
          }}
        >
          Dashboard
        </span>
      </span>
    </span>
  );
}
