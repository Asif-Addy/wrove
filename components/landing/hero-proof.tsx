"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  GitCommitHorizontal,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stages = [
  {
    label: "Resource",
    title: "React Server Components",
    meta: "nextjs.org/docs · 34 min",
    icon: BookOpen,
  },
  {
    label: "Challenge",
    title: "Build a streaming activity feed",
    meta: "Intermediate · 4–6 hours",
    icon: Code2,
  },
  {
    label: "Evidence",
    title: "streamboard.vercel.app",
    meta: "Live demo · GitHub · 3 notes",
    icon: GitCommitHorizontal,
  },
];

export function HeroProof() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto mt-14 max-w-5xl px-1 sm:mt-20">
      <div className="absolute inset-x-20 -top-20 h-40 bg-blue-glow blur-3xl" />
      <div className="relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-[#080808] p-2 shadow-[0_35px_100px_rgba(0,0,0,.75)]">
        <div className="grid-field absolute inset-0 opacity-45" />
        <div className="relative overflow-hidden rounded-[20px] border border-white/[0.07] bg-black/80">
          <div className="flex h-11 items-center justify-between border-b border-line px-4">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-zinc-700" />
              <span className="size-2 rounded-full bg-zinc-700" />
              <span className="size-2 rounded-full bg-zinc-700" />
            </div>
            <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-600">
              proof chain / live
            </div>
            <div className="flex items-center gap-1.5 text-[10px] text-success">
              <span className="size-1.5 animate-pulse-soft rounded-full bg-success" />
              verified
            </div>
          </div>
          <div className="grid gap-px bg-line lg:grid-cols-[1fr_1fr_1fr_.85fr]">
            {stages.map((stage, index) => (
              <motion.div
                key={stage.label}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  delay: 0.45 + index * 0.15,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative min-h-44 bg-[#080808] p-5 sm:p-6"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="grid size-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400">
                    <stage.icon className="size-3.5" />
                  </div>
                  <span className="font-mono text-[9px] text-zinc-700">
                    0{index + 1}
                  </span>
                </div>
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-signal">
                  {stage.label}
                </p>
                <p className="mt-2 text-sm font-semibold tracking-[-0.02em] text-zinc-100">
                  {stage.title}
                </p>
                <p className="mt-2 text-[11px] leading-5 text-zinc-600">
                  {stage.meta}
                </p>
                {index < stages.length - 1 && (
                  <div className="absolute -right-3 top-1/2 z-10 hidden size-6 -translate-y-1/2 place-items-center rounded-full border border-white/10 bg-[#101010] text-zinc-500 lg:grid">
                    <ArrowRight className="size-3" />
                  </div>
                )}
              </motion.div>
            ))}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
              transition={{
                delay: 0.95,
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative min-h-44 overflow-hidden bg-[linear-gradient(145deg,rgba(18,55,96,.65),#080808_65%)] p-5 sm:p-6"
            >
              <div className="absolute right-4 top-4 size-20 rounded-full bg-signal/10 blur-2xl" />
              <div className="mb-8 flex items-center justify-between">
                <div className="grid size-8 place-items-center rounded-full bg-signal text-white shadow-[0_0_24px_rgba(58,153,255,.4)]">
                  <Check className="size-4 stroke-[3]" />
                </div>
                <ExternalLink className="size-3.5 text-zinc-600" />
              </div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#82bdff]">
                Public proof
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                Ready to be seen.
              </p>
              <Badge variant="success" className="mt-3">
                Verified
              </Badge>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
