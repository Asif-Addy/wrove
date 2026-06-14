import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock3,
  ExternalLink,
  FileCheck2,
  Lightbulb,
  ListChecks,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { challenges } from "@/lib/data";

export function generateStaticParams() {
  return challenges.map((challenge) => ({ id: challenge.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const challenge = challenges.find((item) => item.id === id);
  return {
    title: challenge?.title || "Challenge",
  };
}

export default async function ChallengeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const challenge = challenges.find((item) => item.id === id);

  if (!challenge) notFound();

  const rubric = [
    {
      title: "Technical quality",
      detail: "Architecture, implementation clarity, and sensible tradeoffs.",
      weight: "40%",
    },
    {
      title: "Evidence quality",
      detail: "Working links, meaningful artifacts, and visible authorship.",
      weight: "30%",
    },
    {
      title: "Reasoning",
      detail: "Ability to explain decisions, constraints, and what changed.",
      weight: "20%",
    },
    {
      title: "Presentation",
      detail: "A concise, recruiter-friendly story around the work.",
      weight: "10%",
    },
  ];

  return (
    <div>
      <Link
        href="/challenges"
        className="mb-6 inline-flex items-center gap-2 text-xs text-zinc-600 transition-colors hover:text-white"
      >
        <ArrowLeft className="size-3.5" /> Back to challenges
      </Link>

      <div className="grid gap-7 xl:grid-cols-[1fr_320px]">
        <div>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[radial-gradient(circle_at_80%_0%,rgba(42,121,220,.18),transparent_35%),#080808] p-6 sm:p-9">
            <div className="grid-field absolute inset-0 opacity-25" />
            <div className="relative">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="signal">{challenge.category}</Badge>
                <Badge>{challenge.difficulty}</Badge>
                <Badge
                  variant={
                    challenge.status === "Verified"
                      ? "success"
                      : challenge.status === "In progress"
                        ? "warning"
                        : "default"
                  }
                >
                  {challenge.status}
                </Badge>
              </div>
              <h1 className="text-balance mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl">
                {challenge.title}
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                {challenge.description}
              </p>
              <div className="mt-7 flex flex-wrap gap-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-2">
                  <Clock3 className="size-3.5" />
                  {challenge.duration}
                </span>
                <span className="flex items-center gap-2">
                  <BookOpen className="size-3.5" />
                  From {challenge.source}
                </span>
                <span className="flex items-center gap-2">
                  <ShieldCheck className="size-3.5" />
                  Evidence verified
                </span>
              </div>
              {challenge.progress > 0 && challenge.progress < 100 && (
                <div className="mt-8 max-w-md">
                  <div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-wider text-zinc-600">
                    <span>Build progress</span>
                    <span>{challenge.progress}%</span>
                  </div>
                  <Progress value={challenge.progress} />
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-line bg-[#080808] p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                  <ListChecks className="size-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold">Deliverables</h2>
                  <p className="mt-0.5 text-[10px] text-zinc-600">
                    What you need to ship
                  </p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {challenge.deliverables.map((deliverable, index) => (
                  <div
                    key={deliverable}
                    className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-md border border-white/10 font-mono text-[8px] text-zinc-600">
                      {index + 1}
                    </span>
                    <span className="text-xs text-zinc-300">{deliverable}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-line bg-[#080808] p-6">
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-xl border border-warning/15 bg-warning/[0.07] text-warning">
                  <Lightbulb className="size-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold">Constraints</h2>
                  <p className="mt-0.5 text-[10px] text-zinc-600">
                    Deliberate pressure makes better proof
                  </p>
                </div>
              </div>
              <ul className="mt-6 space-y-4">
                {[
                  "Document at least two significant technical tradeoffs.",
                  "Include one failure mode and how the system recovers.",
                  "Keep the final walkthrough under four minutes.",
                ].map((constraint) => (
                  <li
                    key={constraint}
                    className="flex gap-3 text-xs leading-5 text-zinc-400"
                  >
                    <Check className="mt-0.5 size-3.5 shrink-0 text-zinc-600" />
                    {constraint}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-6 rounded-2xl border border-line bg-[#080808] p-6">
            <div className="flex items-center gap-3">
              <FileCheck2 className="size-4 text-zinc-500" />
              <h2 className="text-sm font-semibold">Evaluation rubric</h2>
            </div>
            <div className="mt-5 divide-y divide-line">
              {rubric.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-2 py-4 sm:grid-cols-[180px_1fr_50px] sm:items-center"
                >
                  <p className="text-xs font-medium text-zinc-300">{item.title}</p>
                  <p className="text-xs leading-5 text-zinc-600">{item.detail}</p>
                  <p className="font-mono text-[10px] text-zinc-500 sm:text-right">
                    {item.weight}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="space-y-4">
          <div className="sticky top-24 rounded-2xl border border-white/[0.09] bg-[#090909] p-5 shadow-panel">
            <div className="flex items-center gap-3">
              <div className="grid size-9 place-items-center rounded-xl border border-signal/20 bg-signal/10 text-signal">
                <Sparkles className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Ready to prove it?</p>
                <p className="mt-0.5 text-[10px] text-zinc-600">
                  Turn your build into public evidence.
                </p>
              </div>
            </div>
            <Button variant="signal" className="mt-5 w-full" asChild>
              <Link href={`/submit-proof?challenge=${challenge.id}`}>
                Submit proof <ArrowRight />
              </Link>
            </Button>
            <Button variant="outline" className="mt-2 w-full" asChild>
              <a href="https://github.com" target="_blank" rel="noreferrer">
                Open repository <ExternalLink />
              </a>
            </Button>
            <div className="mt-5 border-t border-line pt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-700">
                Skills in this proof
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {challenge.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
