export function MenuSection({
  label,
  collapsed,
}: {
  label: string;
  collapsed?: boolean;
}) {
  if (collapsed) {
    return <div className="mx-auto my-2 h-px w-8 bg-adminMenu-divider/70" aria-hidden />;
  }

  return (
    <div className="px-3 py-1.5 text-adminMenuSection uppercase text-adminMenu-sectionTitle">
      {label}
    </div>
  );
}
