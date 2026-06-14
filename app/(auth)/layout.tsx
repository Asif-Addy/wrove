export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative grid min-h-screen lg:grid-cols-[1fr_.85fr]">
      <div className="flex items-center justify-center px-5 py-16 sm:px-10">
        {children}
      </div>
      <aside className="noise relative hidden overflow-hidden border-l border-line bg-[#070707] lg:block">
        <div className="grid-field absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(39,120,220,.14),transparent_40%)]" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-700">
            Wrove / proof ledger
          </p>
          <blockquote className="max-w-lg">
            <p className="font-display text-5xl leading-[1.08] tracking-[-0.035em] text-zinc-300">
              “The work became the résumé. The interview finally started with
              what I could do.”
            </p>
            <footer className="mt-7 flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-[10px] font-semibold">
                SK
              </span>
              <span>
                <span className="block text-xs font-medium text-zinc-300">
                  Samira Khan
                </span>
                <span className="mt-1 block text-[10px] text-zinc-600">
                  Frontend engineer
                </span>
              </span>
            </footer>
          </blockquote>
          <div className="flex items-center gap-6 font-mono text-[9px] uppercase tracking-wider text-zinc-700">
            <span>12,840 proofs</span>
            <span>4,200 builders</span>
            <span>82 countries</span>
          </div>
        </div>
      </aside>
    </main>
  );
}
