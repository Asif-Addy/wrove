import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  href = "/",
  compact = false,
}: {
  className?: string;
  href?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      aria-label="Wrove home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <span className="relative grid size-7 place-items-center overflow-hidden rounded-[9px] border border-white/15 bg-white/[0.05]">
        <span className="absolute inset-x-1.5 top-[7px] h-px rotate-[18deg] bg-signal shadow-[0_0_8px_#3a99ff]" />
        <span className="absolute inset-x-1.5 bottom-[7px] h-px -rotate-[18deg] bg-white/70" />
        <span className="size-1.5 rounded-full bg-white shadow-[0_0_0_3px_rgba(255,255,255,.08)]" />
      </span>
      {!compact && (
        <span className="text-[17px] font-semibold tracking-[-0.04em] text-white">
          wrove
        </span>
      )}
    </Link>
  );
}
