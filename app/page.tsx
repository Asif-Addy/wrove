import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Fingerprint,
  ScanSearch,
  Sparkles,
} from "lucide-react";
import { Footer } from "@/components/footer";
import { HeroProof } from "@/components/landing/hero-proof";
import { ProfileShowcase } from "@/components/landing/profile-showcase";
import { ProofChainDemo } from "@/components/landing/proof-chain-demo";
import { MarketingNav } from "@/components/marketing-nav";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Turn learning into proof of work",
};

const steps = [
  {
    number: "01",
    title: "Learn",
    description:
      "Bring any course, tutorial, documentation page, or reading list.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Get a challenge",
    description:
      "Wrove translates concepts into a scoped, real-world project brief.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Ship the project your way, with clear deliverables and constraints.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Prove it",
    description:
      "Publish inspectable evidence on a profile designed for fast evaluation.",
    icon: BadgeCheck,
  },
];

const features = [
  {
    title: "AI-generated challenges",
    description:
      "Project briefs grounded in the exact material you completed, calibrated to your level.",
    icon: Bot,
    tag: "Context aware",
  },
  {
    title: "Public proof profiles",
    description:
      "A living body of work that ties every skill claim to code, decisions, and outcomes.",
    icon: Fingerprint,
    tag: "Always current",
  },
  {
    title: "Recruiter-friendly",
    description:
      "Signal-rich summaries make strengths, depth, and project quality clear in under a minute.",
    icon: BriefcaseBusiness,
    tag: "60-sec scan",
  },
  {
    title: "Skill verification",
    description:
      "Authorship signals, artifact checks, and structured evidence make proof more trustworthy.",
    icon: ScanSearch,
    tag: "Evidence first",
  },
];

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <MarketingNav />
      <section className="noise relative px-4 pb-24 pt-36 sm:pt-44 lg:pb-32">
        <div className="grid-field absolute inset-x-0 top-0 h-[820px]" />
        <div className="absolute left-1/2 top-32 h-64 w-[44rem] -translate-x-1/2 rounded-full bg-signal/[0.07] blur-[100px]" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="text-center">
            <Badge variant="signal" className="mx-auto">
              <span className="size-1.5 rounded-full bg-signal" />
              The proof-of-work network
            </Badge>
            <h1 className="text-balance mx-auto mt-7 max-w-5xl text-[3.45rem] font-medium leading-[0.95] tracking-[-0.07em] text-white sm:text-7xl lg:text-[6.7rem]">
              Learning is invisible.
              <span className="block font-display font-normal italic tracking-[-0.045em] text-zinc-500">
                Work is proof.
              </span>
            </h1>
            <p className="text-balance mx-auto mt-7 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
              Turn every course, tutorial, and documentation page into real
              projects and public proof of your skills.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button size="lg" variant="signal" className="rounded-full" asChild>
                <Link href="/signup">
                  Start building <ArrowRight />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full" asChild>
                <Link href="#">View a proof profile</Link>
              </Button>
            </div>
            <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.17em] text-zinc-700">
              Free to start · No certificate required
            </p>
          </Reveal>
          <HeroProof />
        </div>
      </section>

      <section className="border-y border-line bg-[#050505] py-5">
        <div className="mask-fade-x mx-auto flex max-w-5xl items-center justify-center gap-8 overflow-hidden px-5 text-zinc-700 sm:gap-14">
          {["Build", "Document", "Verify", "Publish", "Get discovered"].map(
            (item, index) => (
              <div
                key={item}
                className="flex shrink-0 items-center gap-8 font-mono text-[9px] uppercase tracking-[0.18em] sm:gap-14"
              >
                {item}
                {index < 4 && <span className="size-1 rounded-full bg-signal/50" />}
              </div>
            ),
          )}
        </div>
      </section>

      <section className="px-5 py-24 sm:py-32" id="proof-chain">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="The proof chain"
              title={
                <>
                  From consumed knowledge
                  <br />
                  to <span className="font-display italic text-zinc-500">credible signal.</span>
                </>
              }
            />
          </Reveal>
          <Reveal className="mt-14 sm:mt-20" delay={0.1}>
            <ProofChainDemo />
          </Reveal>
        </div>
      </section>

      <section
        className="relative border-y border-line bg-[#050505] px-5 py-24 sm:py-32"
        id="how-it-works"
      >
        <div className="dot-field absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Four moves. One visible outcome."
              description="The shortest path from something you finished learning to something another person can inspect."
            />
          </Reveal>
          <div className="mt-14 grid border-l border-t border-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal
                key={step.number}
                delay={index * 0.08}
                className="group min-h-72 border-b border-r border-line bg-black/30 p-6 transition-colors hover:bg-white/[0.025] sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-zinc-700">
                    {step.number}
                  </span>
                  <step.icon className="size-4 text-zinc-600 transition-colors group-hover:text-signal" />
                </div>
                <div className="mt-24">
                  <h3 className="text-2xl font-medium tracking-[-0.04em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-500">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:py-32" id="profiles">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Example proofs"
              title={
                <>
                  Designed to be understood,
                  <br />
                  not <span className="font-display italic text-zinc-500">decoded.</span>
                </>
              }
              description="The strongest work rises to the surface. Recruiters get the signal; builders keep the nuance."
            />
          </Reveal>
          <Reveal className="mt-14 sm:mt-20" delay={0.1}>
            <ProfileShowcase />
          </Reveal>
        </div>
      </section>

      <section
        className="border-y border-line bg-[#050505] px-5 py-24 sm:py-32"
        id="features"
      >
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <SectionHeading
              eyebrow="Built for evidence"
              title="Less claim. More signal."
              description="Every feature pushes toward one thing: making real ability easier to see and harder to fake."
            />
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.07}>
                <article className="group min-h-64 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080808] p-6 transition-colors hover:border-white/15 sm:p-8">
                  <div className="flex items-start justify-between">
                    <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.035] text-zinc-400 transition-colors group-hover:text-signal">
                      <feature.icon className="size-4" />
                    </div>
                    <Badge>{feature.tag}</Badge>
                  </div>
                  <div className="mt-16">
                    <h3 className="text-xl font-semibold tracking-[-0.03em]">
                      {feature.title}
                    </h3>
                    <p className="mt-3 max-w-md text-sm leading-6 text-zinc-500">
                      {feature.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-5 py-28 sm:py-40">
        <div className="grid-field absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-72 w-[38rem] -translate-x-1/2 -translate-y-1/2 bg-signal/[0.07] blur-[100px]" />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <CheckCircle2 className="mx-auto size-6 text-signal" />
          <h2 className="text-balance mt-7 text-5xl font-medium leading-[1.02] tracking-[-0.06em] sm:text-7xl">
            Stop collecting certificates.
            <span className="mt-2 block font-display font-normal italic text-zinc-500">
              Start collecting proof.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-400">
            Your next course can become more than a completion badge. Turn it
            into work worth showing.
          </p>
          <Button size="lg" variant="signal" className="mt-8 rounded-full" asChild>
            <Link href="/signup">
              Build your first proof <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>
      <Footer />
    </main>
  );
}
