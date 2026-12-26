const modules = [
  { name: "AI Host", detail: "Avatar engine connection and voice controls", status: "Planned" },
  { name: "Products", detail: "Approved catalogue, price and stock facts", status: "Planned" },
  { name: "Live Studio", detail: "Featured product and stream controls", status: "Planned" },
  { name: "YouTube Chat", detail: "Moderated live questions and answers", status: "Planned" },
];

const steps = [
  "Repository foundation",
  "Dashboard and local settings",
  "Ollama Hindi/Hinglish host",
  "Avatar and voice adapter",
  "Product catalogue and spotlight",
  "OBS shopping overlay",
  "YouTube live chat integration",
];

export default function Home() {
  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-10 lg:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div>
          <p className="text-sm font-semibold tracking-[0.25em] text-[var(--accent)]">AI-AVTAR</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">Live AI Host Control Room</h1>
          <p className="mt-2 text-sm text-[var(--muted)]">Local-first • Hindi/Hinglish • Built for OBS + YouTube</p>
        </div>
        <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold text-amber-200">MVP foundation</span>
      </header>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <p className="text-sm text-[var(--muted)]">AI runtime</p><p className="mt-2 text-xl font-semibold">Not connected</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Ollama connection comes in Phase 3.</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <p className="text-sm text-[var(--muted)]">Avatar engine</p><p className="mt-2 text-xl font-semibold">Not connected</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Open-LLM-VTuber adapter comes in Phase 4.</p>
        </div>
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
          <p className="text-sm text-[var(--muted)]">Stream status</p><p className="mt-2 text-xl font-semibold">Offline</p>
          <p className="mt-1 text-xs text-[var(--muted)]">No stream is started automatically.</p>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-end justify-between"><div><h2 className="text-xl font-semibold">Workspace modules</h2><p className="mt-1 text-sm text-[var(--muted)]">Foundation UI only; integrations are not active yet.</p></div></div>
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map((item) => <article key={item.name} className="rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5">
            <div className="flex items-center justify-between gap-3"><h3 className="font-semibold">{item.name}</h3><span className="rounded-full bg-white/5 px-3 py-1 text-xs text-[var(--muted)]">{item.status}</span></div>
            <p className="mt-2 text-sm text-[var(--muted)]">{item.detail}</p>
          </article>)}
        </div>
      </section>

      <section className="mt-10 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-6">
        <h2 className="text-xl font-semibold">Build roadmap</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => <li key={step} className="flex items-center gap-3 rounded-xl bg-[var(--panel-soft)] p-3 text-sm"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 font-semibold text-[var(--accent)]">{index + 1}</span>{step}</li>)}
        </ol>
      </section>
      <footer className="mt-10 border-t border-[var(--line)] pt-5 text-xs text-[var(--muted)]">AI-Avtar is in active development. Use test data only until integrations are deliberately configured.</footer>
    </main>
  );
}
