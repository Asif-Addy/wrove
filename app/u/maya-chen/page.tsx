import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BriefcaseBusiness,
  CalendarDays,
  Github,
  Globe2,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Quote,
  Sparkles,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { ProofCard } from "@/components/profile/proof-card";
import { ProofMark } from "@/components/proof-mark";
import { ShareButton } from "@/components/share-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { proofProjects, resources } from "@/lib/data";

export const metadata: Metadata = {
  title: "Maya Chen — Product Engineer",
  description:
    "Verified proof of work from Maya Chen, a product engineer focused on systems, frontend craft, and accessibility.",
  openGraph: {
    title: "Maya Chen — Verified proof of work",
    description:
      "12 verified projects across systems, frontend, accessibility, and product engineering.",
  },
};

const stats = [
  { label: "Verified proofs", value: "12" },
  { label: "Skills evidenced", value: "24" },
  { label: "Build streak", value: "18 days" },
  { label: "Profile views", value: "2.8k" },
];

export default function PublicProfilePage() {
  return (
    <main className="min-h-screen bg-[#050505]">
      <header className="sticky top-0 z-40 border-b border-line bg-[#050505]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Logo />
          <div className="flex items-center gap-2">
            <ShareButton />
            <Button variant="signal" size="sm" asChild>
              <a href="mailto:maya@example.com">
                <Mail /> Contact Maya
              </a>
            </Button>
          </div>
        </div>
      </header>

      <section className="noise relative overflow-hidden border-b border-line px-5 pb-10 pt-14 sm:pb-14 sm:pt-20">
        <div className="grid-field absolute inset-0 opacity-60" />
        <div className="absolute left-[20%] top-0 h-64 w-96 bg-signal/[0.08] blur-[100px]" />
        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <div className="relative grid size-20 place-items-center rounded-[24px] border border-white/10 bg-gradient-to-br from-blue-500/30 via-zinc-900 to-black text-xl font-semibold shadow-signal sm:size-24">
                  MC
                  <span className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border-4 border-[#050505] bg-signal text-white">
                    <BadgeCheck className="size-3.5" />
                  </span>
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
                      Maya Chen
                    </h1>
                    <ProofMark label="Identity verified" />
                  </div>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-zinc-600">
                    <MapPin className="size-3.5" /> Toronto, Canada
                    <span className="mx-1 text-zinc-800">·</span>
                    Open to product engineering roles
                  </p>
                </div>
              </div>
              <h2 className="text-balance mt-8 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.045em] text-zinc-100 sm:text-5xl">
                Product engineer who makes{" "}
                <span className="font-display font-normal italic text-zinc-500">
                  complex systems feel simple.
                </span>
              </h2>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                I build thoughtful products at the intersection of frontend
                craft, systems thinking, and accessibility. Every skill below
                is connected to work you can inspect.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  "Product engineering",
                  "Distributed systems",
                  "Frontend architecture",
                  "Accessibility",
                  "Data products",
                ].map((skill) => (
                  <Badge key={skill} variant="signal">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <Button variant="outline" size="sm" asChild>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  <Github /> GitHub
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                  <Linkedin /> LinkedIn
                </a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href="https://example.com" target="_blank" rel="noreferrer">
                  <Globe2 /> Portfolio
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-line sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-[#080808]/85 p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-700">
                  {stat.label}
                </p>
                <p className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_270px] lg:py-16">
        <div>
          <div className="flex items-end justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
                <Sparkles className="size-3.5" />
                Selected proof
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.05em]">
                Work that carries the claim.
              </h2>
            </div>
            <span className="hidden font-mono text-[9px] uppercase tracking-wider text-zinc-700 sm:block">
              3 of 12 shown
            </span>
          </div>

          <div className="relative mt-8 lg:pl-10">
            <div className="absolute bottom-10 left-[6px] top-10 hidden w-px bg-gradient-to-b from-signal/60 via-signal/20 to-transparent lg:block" />
            <div className="space-y-5">
              {proofProjects.map((project, index) => (
                <ProofCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>

          <section className="mt-14">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-4 text-signal" />
              <h2 className="text-lg font-semibold">Learning history</h2>
            </div>
            <p className="mt-2 text-xs text-zinc-600">
              Source material behind Maya’s project work.
            </p>
            <div className="mt-5 divide-y divide-line rounded-2xl border border-line bg-[#080808]">
              {resources.map((resource) => (
                <div
                  key={resource.title}
                  className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center"
                >
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-zinc-500">
                    <GraduationCap className="size-3.5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-zinc-300">
                      {resource.title}
                    </p>
                    <p className="mt-1 text-[10px] text-zinc-600">
                      {resource.provider} · {resource.type}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">Completed</Badge>
                    <span className="text-[10px] text-zinc-700">
                      {resource.challenges} proofs
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="rounded-2xl border border-line bg-[#080808] p-5">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness className="size-4 text-signal" />
              <h2 className="text-sm font-semibold">At a glance</h2>
            </div>
            <div className="mt-5 space-y-4">
              {[
                ["Best at", "Turning ambiguity into shipped product"],
                ["Evidence depth", "Advanced"],
                ["Primary mode", "Builder + systems thinker"],
                ["Availability", "July 2026"],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-700">
                    {label}
                  </p>
                  <p className="mt-1.5 text-xs leading-5 text-zinc-300">{value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-[#080808] p-5">
            <div className="flex items-center gap-2">
              <CalendarDays className="size-4 text-zinc-500" />
              <h2 className="text-sm font-semibold">Proof activity</h2>
            </div>
            <div className="mt-5 grid grid-cols-7 gap-1">
              {Array.from({ length: 70 }).map((_, index) => (
                <span
                  key={index}
                  className={`aspect-square rounded-[2px] ${
                    index % 11 === 0
                      ? "bg-signal/80"
                      : index % 5 === 0
                        ? "bg-signal/35"
                        : index % 3 === 0
                          ? "bg-white/10"
                          : "bg-white/[0.035]"
                  }`}
                />
              ))}
            </div>
            <p className="mt-3 text-[10px] text-zinc-700">
              18-day active build streak
            </p>
          </div>

          <div className="rounded-2xl border border-signal/15 bg-[linear-gradient(145deg,rgba(30,100,180,.14),#080808)] p-5">
            <Quote className="size-5 text-signal" />
            <blockquote className="mt-4 text-sm leading-6 text-zinc-300">
              Maya consistently turns vague product questions into clear,
              testable systems. The quality of her reasoning is as strong as
              the final implementation.
            </blockquote>
            <p className="mt-4 text-[10px] text-zinc-600">
              Elena Park · Staff Product Designer
            </p>
          </div>
        </aside>
      </div>

      <section className="border-t border-line px-5 py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-3xl border border-white/[0.08] bg-[#080808] p-7 sm:flex-row sm:items-center sm:p-9">
          <div>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-signal">
              This profile is powered by Wrove
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
              Make your own work visible.
            </h2>
          </div>
          <Button variant="signal" asChild>
            <Link href="/signup">
              Start building <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
