"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  BookOpen,
  Check,
  CodeXml,
  FileCheck2,
  UserRound,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const chain = [
  {
    title: "Learning resource",
    value: "Advanced TypeScript Patterns",
    detail: "Frontend Masters · completed",
    icon: BookOpen,
    color: "text-zinc-300",
  },
  {
    title: "Applied challenge",
    value: "Build a type-safe event bus",
    detail: "Generated from 6 core concepts",
    icon: CodeXml,
    color: "text-[#82bdff]",
  },
  {
    title: "Submitted evidence",
    value: "Repository + live benchmark",
    detail: "4 artifacts · authorship confirmed",
    icon: FileCheck2,
    color: "text-[#73e9ac]",
  },
  {
    title: "Public profile",
    value: "Systems thinking, demonstrated",
    detail: "Visible to 284 recruiters",
    icon: UserRound,
    color: "text-white",
  },
];

export function ProofChainDemo() {
  const [active, setActive] = useState(3);
  const reduceMotion = useReducedMotion();

  return (
    <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-16">
      <div className="flex flex-col justify-between">
        <div>
          <p className="max-w-md text-base leading-7 text-zinc-400">
            Wrove preserves the thread between what you learned and what you
            shipped. Every claim stays attached to inspectable evidence.
          </p>
        </div>
        <div className="mt-8 rounded-2xl border border-line bg-white/[0.025] p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                Chain integrity
              </p>
              <p className="mt-2 text-2xl font-medium tracking-[-0.04em]">
                4 of 4 linked
              </p>
            </div>
            <div className="grid size-10 place-items-center rounded-full border border-success/20 bg-success/10 text-success">
              <Check className="size-4 stroke-[3]" />
            </div>
          </div>
          <div className="mt-5 flex gap-1">
            {[0, 1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={reduceMotion ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + item * 0.1, duration: 0.45 }}
                className="h-1 flex-1 origin-left rounded-full bg-success"
              />
            ))}
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="absolute bottom-10 left-[31px] top-10 w-px bg-gradient-to-b from-zinc-700 via-signal/60 to-success/70" />
        <div className="space-y-3">
          {chain.map((item, index) => {
            const isActive = active === index;
            return (
              <motion.button
                type="button"
                key={item.title}
                onClick={() => setActive(index)}
                onMouseEnter={() => setActive(index)}
                initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  delay: index * 0.09,
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "relative flex w-full items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-300 sm:p-4",
                  isActive
                    ? "border-white/15 bg-white/[0.065] shadow-signal"
                    : "border-white/[0.06] bg-[#080808] hover:border-white/10",
                )}
              >
                <div
                  className={cn(
                    "relative z-10 grid size-9 shrink-0 place-items-center rounded-xl border bg-[#0b0b0b] transition-colors sm:size-10",
                    isActive ? "border-signal/40" : "border-white/10",
                    item.color,
                  )}
                >
                  <item.icon className="size-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-zinc-600">
                    {item.title}
                  </p>
                  <p className="mt-1 truncate text-sm font-semibold text-zinc-100 sm:text-[15px]">
                    {item.value}
                  </p>
                  <p
                    className={cn(
                      "grid overflow-hidden text-[11px] text-zinc-500 transition-all",
                      isActive
                        ? "mt-1 grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="min-h-0">{item.detail}</span>
                  </p>
                </div>
                {index < chain.length - 1 && (
                  <ArrowDown className="size-3.5 shrink-0 text-zinc-700" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
