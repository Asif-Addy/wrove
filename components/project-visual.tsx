import { cn } from "@/lib/utils";

export function ProjectVisual({
  accent = "blue",
  compact = false,
}: {
  accent?: string;
  compact?: boolean;
}) {
  const colors: Record<string, string> = {
    blue: "from-blue-500/30 via-cyan-400/10",
    green: "from-emerald-500/25 via-teal-400/10",
    amber: "from-amber-500/25 via-orange-400/10",
    violet: "from-violet-500/25 via-fuchsia-400/10",
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-white/[0.08] bg-gradient-to-br to-[#080808]",
        colors[accent] || colors.blue,
        compact ? "h-28" : "h-44",
      )}
    >
      <div className="grid-field absolute inset-0 opacity-35" />
      <div className="absolute inset-x-[12%] top-[18%] rounded-lg border border-white/10 bg-black/50 p-2 shadow-panel backdrop-blur-sm">
        <div className="mb-2 flex gap-1">
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
        </div>
        <div className="grid grid-cols-[.7fr_1.3fr] gap-2">
          <div className="space-y-1.5 rounded bg-white/[0.035] p-2">
            <div className="h-1 w-7 rounded bg-white/15" />
            <div className="h-1 w-10 rounded bg-white/10" />
            <div className="h-1 w-6 rounded bg-white/10" />
          </div>
          <div className="relative overflow-hidden rounded bg-white/[0.035] p-2">
            <div className="absolute left-1/3 top-0 h-full w-px bg-white/5" />
            <div className="absolute left-2/3 top-0 h-full w-px bg-white/5" />
            <div className="mt-5 flex items-end gap-1">
              <div className="h-3 flex-1 rounded-sm bg-signal/30" />
              <div className="h-6 flex-1 rounded-sm bg-signal/50" />
              <div className="h-4 flex-1 rounded-sm bg-signal/35" />
              <div className="h-8 flex-1 rounded-sm bg-signal/70" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
