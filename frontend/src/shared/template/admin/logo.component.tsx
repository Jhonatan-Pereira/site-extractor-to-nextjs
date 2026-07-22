type LogoProps = {
  placement?: "aside" | "topbar";
};

export function Logo({ placement: _placement = "aside" }: LogoProps = {}) {
  void _placement;
  return (
    <span className="inline-flex items-center whitespace-nowrap text-base font-semibold tracking-normal text-[var(--shell-heading)]">
      Material Tailwind React
    </span>
  );
}
