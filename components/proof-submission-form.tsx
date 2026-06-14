"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileImage,
  Github,
  Globe2,
  Link2,
  Plus,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const steps = ["Links", "Story", "Evidence", "Review"];

export function ProofSubmissionForm() {
  const [step, setStep] = useState(0);
  const [published, setPublished] = useState(false);

  if (published) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <div className="mx-auto grid size-14 place-items-center rounded-full border border-success/20 bg-success/10 text-success">
          <Check className="size-6 stroke-[3]" />
        </div>
        <h1 className="mt-6 text-3xl font-semibold tracking-[-0.05em]">
          Proof published.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-zinc-500">
          Your evidence chain is live and the new project is now visible on
          your public profile.
        </p>
        <div className="mt-7 flex justify-center gap-2">
          <Button variant="signal" asChild>
            <Link href="#/proofs/[proofId]">
              View proof <ArrowRight />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/dashboard">Dashboard</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        href="/challenges/realtime-collaboration"
        className="mb-6 inline-flex items-center gap-2 text-xs text-zinc-600 hover:text-white"
      >
        <ArrowLeft className="size-3.5" /> Back to challenge
      </Link>
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-[-0.05em] sm:text-4xl">
          Submit proof
        </h1>
        <p className="mt-2 text-sm text-zinc-500">
          Build a clear, inspectable record of what you made and why.
        </p>
      </div>

      <div className="mb-6 flex items-center">
        {steps.map((item, index) => (
          <div key={item} className="flex min-w-0 flex-1 items-center last:flex-none">
            <button
              type="button"
              onClick={() => index <= step && setStep(index)}
              className="flex shrink-0 items-center gap-2"
            >
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full border font-mono text-[9px]",
                  index < step
                    ? "border-success bg-success text-black"
                    : index === step
                      ? "border-signal bg-signal/10 text-signal"
                      : "border-line text-zinc-700",
                )}
              >
                {index < step ? <Check className="size-3" /> : index + 1}
              </span>
              <span
                className={cn(
                  "hidden text-[10px] sm:block",
                  index === step ? "text-zinc-200" : "text-zinc-600",
                )}
              >
                {item}
              </span>
            </button>
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "mx-2 h-px flex-1 sm:mx-4",
                  index < step ? "bg-success/40" : "bg-line",
                )}
              />
            )}
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-[#080808] p-5 sm:p-7">
        {step === 0 && (
          <div>
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                <Link2 className="size-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold">Connect the work</h2>
                <p className="mt-1 text-xs text-zinc-600">
                  Add links a reviewer can open and inspect.
                </p>
              </div>
            </div>
            <div className="mt-7 space-y-5">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
                  <Github className="size-3.5" /> Repository URL
                </span>
                <Input
                  placeholder="https://github.com/you/project"
                  defaultValue="https://github.com/mayachen/relay"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
                  <Globe2 className="size-3.5" /> Live project URL
                </span>
                <Input
                  placeholder="https://your-project.com"
                  defaultValue="https://relay-canvas.vercel.app"
                />
              </label>
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-xs text-zinc-400">
                  <Sparkles className="size-3.5" /> Project title
                </span>
                <Input defaultValue="Relay — multiplayer canvas" />
              </label>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                <Sparkles className="size-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold">Tell the build story</h2>
                <p className="mt-1 text-xs text-zinc-600">
                  Make your reasoning as visible as the output.
                </p>
              </div>
            </div>
            <div className="mt-7 space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  What did you build?
                </span>
                <Textarea
                  defaultValue="A collaborative canvas for remote design critiques with live cursors, room presence, and reconnect recovery."
                  placeholder="Describe the project in plain language."
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  What was the hardest decision?
                </span>
                <Textarea
                  defaultValue="I chose an ephemeral Redis presence layer over durable database writes to keep cursor updates fast and reduce write amplification."
                  placeholder="Explain one meaningful tradeoff."
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  What would you improve next?
                </span>
                <Textarea placeholder="Show that you can evaluate your own work." />
              </label>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl border border-signal/15 bg-signal/[0.07] text-signal">
                <FileImage className="size-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold">Add visual evidence</h2>
                <p className="mt-1 text-xs text-zinc-600">
                  Screenshots make the result legible at a glance.
                </p>
              </div>
            </div>
            <button
              type="button"
              className="mt-7 grid min-h-52 w-full place-items-center rounded-2xl border border-dashed border-white/15 bg-white/[0.015] transition-colors hover:border-signal/40 hover:bg-signal/[0.025]"
            >
              <span>
                <UploadCloud className="mx-auto size-6 text-zinc-600" />
                <span className="mt-3 block text-xs font-medium text-zinc-300">
                  Drop screenshots or click to browse
                </span>
                <span className="mt-1 block text-[10px] text-zinc-700">
                  PNG, JPG, WebP · up to 8 MB each
                </span>
              </span>
            </button>
            <button
              type="button"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-line py-3 text-xs text-zinc-500 hover:text-white"
            >
              <Plus className="size-3.5" /> Add demo video
            </button>
          </div>
        )}

        {step === 3 && (
          <div>
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-xl border border-success/15 bg-success/[0.07] text-success">
                <Check className="size-4" />
              </div>
              <div>
                <h2 className="text-base font-semibold">Ready for review</h2>
                <p className="mt-1 text-xs text-zinc-600">
                  This proof will be added to your public profile.
                </p>
              </div>
            </div>
            <div className="mt-7 divide-y divide-line rounded-xl border border-line">
              {[
                ["Project", "Relay — multiplayer canvas"],
                ["Evidence", "Repository, live demo, 3 screenshots"],
                ["Skills", "WebSockets, Redis, System design"],
                ["Visibility", "Public"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 p-4"
                >
                  <span className="text-xs text-zinc-600">{label}</span>
                  <span className="text-right text-xs text-zinc-300">{value}</span>
                </div>
              ))}
            </div>
            <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-zinc-500">
              <input
                type="checkbox"
                defaultChecked
                className="mt-1 accent-[#3a99ff]"
              />
              I confirm this is my work and the evidence accurately represents
              my contribution.
            </label>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <Button
            variant="ghost"
            onClick={() => setStep((value) => Math.max(0, value - 1))}
            disabled={step === 0}
          >
            <ArrowLeft /> Back
          </Button>
          {step < steps.length - 1 ? (
            <Button
              variant="signal"
              onClick={() =>
                setStep((value) => Math.min(steps.length - 1, value + 1))
              }
            >
              Continue <ArrowRight />
            </Button>
          ) : (
            <Button variant="signal" onClick={() => setPublished(true)}>
              Publish proof <Check />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
