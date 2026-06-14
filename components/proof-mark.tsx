import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProofMark({
  label = "Verified",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#73e9ac]",
        className,
      )}
    >
      <span className="grid size-3.5 place-items-center rounded-full bg-success text-black">
        <Check className="size-2.5 stroke-[3]" />
      </span>
      {label}
    </span>
  );
}
