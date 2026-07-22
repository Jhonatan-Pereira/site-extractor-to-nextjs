export default function DashboardProfilePage() {
  return (
    <section className="rounded-2xl border border-[var(--shell-border)] bg-white p-6 shadow-sm">
      <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--shell-muted)]">
        dashboard
      </p>
      <h2 className="mt-3 text-2xl font-semibold text-[var(--shell-heading)]">profile</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--shell-muted-strong)]">
        Exemplo simples para validar a navegação e o estado visual do item
        selecionado na sidebar.
      </p>
    </section>
  );
}
