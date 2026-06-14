import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Code2,
  ExternalLink,
  Github,
} from "lucide-react";
import { ProjectVisual } from "@/components/project-visual";
import { ProofMark } from "@/components/proof-mark";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";

type ProofCardProps = {
  project: {
    title: string;
    challenge: string;
    summary: string;
    skills: string[];
    date: string;
    score: number;
    accent: string;
    views: string;
  };
  index: number;
};

export function ProofCard({ project, index }: ProofCardProps) {
  return (
    <article className="relative grid gap-5 rounded-3xl border border-white/[0.08] bg-[#080808] p-4 sm:p-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-7">
      <div className="absolute -left-[41px] top-10 hidden size-4 place-items-center rounded-full border border-signal/30 bg-[#060606] lg:grid">
        <span className="size-1.5 rounded-full bg-signal shadow-[0_0_8px_#3a99ff]" />
      </div>
      <div>
        <ProjectVisual accent={project.accent} />
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="relative h-16 overflow-hidden rounded-lg border border-white/[0.07] bg-white/[0.025]"
            >
              <div className="grid-field absolute inset-0 opacity-30" />
              <div
                className={`absolute rounded-sm bg-white/10 ${
                  item === 0
                    ? "inset-x-3 bottom-3 h-5"
                    : item === 1
                      ? "left-3 top-3 size-8"
                      : "inset-x-3 top-1/2 h-px"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col p-1 lg:py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ProofMark />
            <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-700">
              Proof 0{index + 1}
            </span>
          </div>
          <span className="text-[10px] text-zinc-700">
            {formatDate(project.date)}
          </span>
        </div>
        <h3 className="mt-6 text-2xl font-semibold tracking-[-0.045em]">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {project.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.skills.map((skill) => (
            <Badge key={skill}>{skill}</Badge>
          ))}
        </div>
        <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-700">
            <BookOpen className="size-3" />
            Learning
            <span className="h-px flex-1 bg-line" />
            <Code2 className="size-3 text-signal" />
            Challenge
          </div>
          <p className="mt-3 text-xs text-zinc-300">{project.challenge}</p>
          <div className="mt-3 flex items-center gap-2 text-[10px] text-success">
            <Check className="size-3" /> All deliverables verified
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          <Button variant="outline" size="sm" asChild>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              <Github /> Repository
            </a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <a href="https://vercel.com" target="_blank" rel="noreferrer">
              <ExternalLink /> Live project
            </a>
          </Button>
          <Button variant="ghost" size="sm" className="ml-auto" asChild>
            <Link href={`/challenges/${index === 0 ? "realtime-collaboration" : index === 1 ? "accessible-checkout" : "activation-analysis"}`}>
              Full case study <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
