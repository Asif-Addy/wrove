import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  Eye,
  Flame,
  GitBranch,
  Plus,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ProjectVisual } from "@/components/project-visual";
import { ProofMark } from "@/components/proof-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { challenges, proofProjects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Dashboard",
};

const stats = [
  { label: "Proofs published", value: "12", change: "+3 this month", icon: GitBranch },
  { label: "Profile views", value: "2,840", change: "+18.4%", icon: Eye },
  { label: "Skills evidenced", value: "24", change: "+5 this month", icon: CheckCircle2 },
  { label: "Build streak", value: "18d", change: "Personal best", icon: Flame },
];

export default function DashboardPage() {
  const activeChallenges = challenges.filter(
    (challenge) => challenge.status === "In progress",
  );

  return (
    <div>
      <PageHeader
        eyebrow="Friday, June 12"
        title="Welcome back"
        description="You have two builds in motion. Keep the evidence trail alive."
        actions={
  <Button variant="outline" asChild>
    <Link href="#">
      Your Wrove workspace
    </Link>
  </Button>
}
      />

      <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#080808] p-5">
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-500">{stat.label}</p>
              <stat.icon className="size-3.5 text-zinc-700" />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <p className="text-3xl font-semibold tracking-[-0.05em]">
                {stat.value}
              </p>
              <p className="text-[10px] text-zinc-600">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Active challenges</h2>
              <p className="mt-1 text-xs text-zinc-600">
                Continue where you left off
              </p>
            </div>
            <Link
              href="/challenges"
              className="text-xs text-zinc-500 hover:text-white"
            >
              View all
            </Link>
          </div>
          <div className="space-y-3">
            {activeChallenges.map((challenge) => (
              <Link
                href={`/challenges/${challenge.id}`}
                key={challenge.id}
                className="group block rounded-2xl border border-line bg-[#080808] p-5 transition-colors hover:border-white/15"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                    <Sparkles className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-zinc-100 transition-colors group-hover:text-white">
                        {challenge.title}
                      </h3>
                      <Badge>{challenge.difficulty}</Badge>
                    </div>
                    <p className="mt-1.5 line-clamp-1 text-xs text-zinc-600">
                      From {challenge.source}
                    </p>
                    <div className="mt-4 flex items-center gap-3">
                      <Progress value={challenge.progress} className="max-w-xs" />
                      <span className="font-mono text-[9px] text-zinc-600">
                        {challenge.progress}%
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="size-4 text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-signal" />
                </div>
              </Link>
            ))}
            <Link
              href="/resources"
              className="flex min-h-20 items-center justify-center gap-2 rounded-2xl border border-dashed border-white/10 text-xs text-zinc-600 transition-colors hover:border-white/20 hover:text-zinc-300"
            >
              <Plus className="size-3.5" /> Add a resource to generate a challenge
            </Link>
          </div>
        </section>

        <aside>
          <div className="mb-4">
            <h2 className="text-base font-semibold">Proof momentum</h2>
            <p className="mt-1 text-xs text-zinc-600">Last 12 weeks</p>
          </div>
          <div className="rounded-2xl border border-line bg-[#080808] p-5">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-3xl font-semibold tracking-[-0.05em]">87%</p>
                <p className="mt-1 text-[11px] text-zinc-600">Completion rate</p>
              </div>
              <Badge variant="success">
                <TrendingUp className="size-3" /> 12%
              </Badge>
            </div>
            <div className="mt-8 flex h-32 items-end gap-2">
              {[22, 35, 28, 52, 46, 68, 56, 74, 62, 88, 72, 94].map(
                (height, index) => (
                  <div
                    key={index}
                    className="group relative flex-1 rounded-sm bg-white/[0.055] transition-colors hover:bg-signal/70"
                    style={{ height: `${height}%` }}
                  >
                    {index === 11 && (
                      <span className="absolute -top-2 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-signal shadow-[0_0_8px_#3a99ff]" />
                    )}
                  </div>
                ),
              )}
            </div>
            <div className="mt-3 flex justify-between font-mono text-[8px] uppercase tracking-wider text-zinc-700">
              <span>Mar</span>
              <span>Jun</span>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-9">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold">Recent proof</h2>
            <p className="mt-1 text-xs text-zinc-600">
              The work people are seeing
            </p>
          </div>
          <Link
            href="#"
            className="text-xs text-zinc-500 hover:text-white"
          >
            Open public profile
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {proofProjects.map((project) => (
            <article
              key={project.title}
              className="rounded-2xl border border-line bg-[#080808] p-3"
            >
              <ProjectVisual accent={project.accent} compact />
              <div className="px-2 pb-2 pt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold">{project.title}</h3>
                    <p className="mt-1 text-[11px] text-zinc-600">
                      {project.challenge}
                    </p>
                  </div>
                  <ProofMark label="" className="size-5 justify-center p-0" />
                </div>
                <div className="mt-4 flex items-center justify-between text-[10px] text-zinc-600">
                  <span className="flex items-center gap-1.5">
                    <Eye className="size-3" /> {project.views} views
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="size-3" /> Published
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl border border-signal/15 bg-[linear-gradient(110deg,rgba(29,95,169,.15),rgba(8,8,8,.8)_60%)] p-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="grid size-11 place-items-center rounded-xl border border-signal/20 bg-signal/10 text-signal">
            <BookOpen className="size-4" />
          </div>
          <div>
            <p className="text-sm font-semibold">Turn today’s learning into work.</p>
            <p className="mt-1 text-xs text-zinc-500">
              Paste a resource and get a tailored project challenge.
            </p>
          </div>
        </div>
        <Button size="sm" variant="signal" asChild>
          <Link href="/resources">
            Add resource <ArrowRight />
          </Link>
        </Button>
      </section>
    </div>
  );
}
