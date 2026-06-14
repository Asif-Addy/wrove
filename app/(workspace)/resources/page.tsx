import type { Metadata } from "next";
import { BookOpen, Ellipsis, ExternalLink, FileText, PlayCircle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { AddResource } from "@/components/resources/add-resource";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { resources } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resources",
};

const accentMap: Record<string, string> = {
  blue: "border-blue-400/20 bg-blue-400/10 text-blue-300",
  green: "border-emerald-400/20 bg-emerald-400/10 text-emerald-300",
  amber: "border-amber-400/20 bg-amber-400/10 text-amber-300",
  violet: "border-violet-400/20 bg-violet-400/10 text-violet-300",
};

export default function ResourcesPage() {
  return (
    <div>
      <PageHeader
        title="Learning resources"
        description="The source material behind your proof. Add anything you’ve completed or are actively learning."
      />
      <div className="mt-8">
        <AddResource />
      </div>

      <div className="mt-9 flex items-end justify-between">
        <div>
          <h2 className="text-base font-semibold">Your library</h2>
          <p className="mt-1 text-xs text-zinc-600">4 resources · 7 challenges</p>
        </div>
        <button
          type="button"
          className="text-xs text-zinc-500 transition-colors hover:text-white"
        >
          Sort: Recent
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {resources.map((resource) => (
          <article
            key={resource.title}
            className="group rounded-2xl border border-line bg-[#080808] p-5 transition-colors hover:border-white/15"
          >
            <div className="flex items-start justify-between">
              <div
                className={`grid size-10 place-items-center rounded-xl border ${
                  accentMap[resource.accent]
                }`}
              >
                {resource.type === "Course" ? (
                  <PlayCircle className="size-4" />
                ) : resource.type === "Documentation" ? (
                  <FileText className="size-4" />
                ) : (
                  <BookOpen className="size-4" />
                )}
              </div>
              <button
                type="button"
                className="grid size-8 place-items-center rounded-lg text-zinc-700 hover:bg-white/[0.05] hover:text-zinc-300"
                aria-label={`More options for ${resource.title}`}
              >
                <Ellipsis className="size-4" />
              </button>
            </div>
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <Badge>{resource.type}</Badge>
                <span className="text-[10px] text-zinc-700">
                  {resource.provider}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold tracking-[-0.02em]">
                {resource.title}
              </h3>
            </div>
            <div className="mt-7">
              <div className="mb-2 flex justify-between text-[10px]">
                <span className="text-zinc-600">Learning progress</span>
                <span className="font-mono text-zinc-500">
                  {resource.progress}%
                </span>
              </div>
              <Progress value={resource.progress} />
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 text-[11px] text-zinc-600">
              <span>{resource.lessons} learning units</span>
              <span className="flex items-center gap-1.5 text-zinc-400">
                {resource.challenges} challenges
                <ExternalLink className="size-3" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
