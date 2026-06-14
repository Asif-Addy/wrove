"use client";

import Link from "next/link";
import { ArrowRight, Clock3, Filter, Search, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { challenges } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["All", "In progress", "Not started", "Verified"];

export function ChallengeList() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");

  const visible = useMemo(
    () =>
      challenges.filter((challenge) => {
        const matchesFilter = filter === "All" || challenge.status === filter;
        const matchesQuery = challenge.title
          .toLowerCase()
          .includes(query.toLowerCase());
        return matchesFilter && matchesQuery;
      }),
    [filter, query],
  );

  return (
    <>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-[#080808] p-1">
          {filters.map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "shrink-0 rounded-lg px-3 py-2 text-xs transition-colors",
                filter === item
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-600 hover:text-zinc-300",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-700" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search challenges"
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {visible.map((challenge) => (
          <Link
            href={`/challenges/${challenge.id}`}
            key={challenge.id}
            className="group block rounded-2xl border border-line bg-[#080808] p-5 transition-all hover:border-white/15 hover:bg-[#0a0a0a]"
          >
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
              <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                <Sparkles className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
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
                <h2 className="mt-3 text-lg font-semibold tracking-[-0.03em]">
                  {challenge.title}
                </h2>
                <p className="mt-1.5 max-w-3xl text-xs leading-5 text-zinc-600">
                  {challenge.description}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-[10px] text-zinc-600">
                  <span>From {challenge.source}</span>
                  <span className="flex items-center gap-1.5">
                    <Clock3 className="size-3" />
                    {challenge.duration}
                  </span>
                </div>
              </div>
              {challenge.progress > 0 && challenge.progress < 100 && (
                <div className="w-full shrink-0 lg:w-40">
                  <div className="mb-2 flex justify-between font-mono text-[9px] text-zinc-600">
                    <span>Progress</span>
                    <span>{challenge.progress}%</span>
                  </div>
                  <Progress value={challenge.progress} />
                </div>
              )}
              <ArrowRight className="size-4 shrink-0 text-zinc-700 transition-all group-hover:translate-x-1 group-hover:text-signal" />
            </div>
          </Link>
        ))}
        {visible.length === 0 && (
          <div className="grid min-h-48 place-items-center rounded-2xl border border-dashed border-line text-center">
            <div>
              <Filter className="mx-auto size-5 text-zinc-700" />
              <p className="mt-3 text-sm text-zinc-500">No challenges found.</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
