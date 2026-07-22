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
        gap: "0.5rem",
        fontWeight: 600,
        color: "var(--shell-text)",
        whiteSpace: "nowrap",
      }}
    >
      <span>Material Tailwind React</span>
    </span>
  );
}
