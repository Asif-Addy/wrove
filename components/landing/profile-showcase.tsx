import { ArrowUpRight, Eye, GitBranch, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ProofMark } from "@/components/proof-mark";

const people = [
  {
    initials: "MC",
    name: "Maya Chen",
    role: "Product engineer",
    location: "Toronto, CA",
    proofs: 12,
    skills: ["Systems", "React", "A11y"],
    project: "Relay — multiplayer canvas",
    accent: "from-blue-500/20",
  },
  {
    initials: "AR",
    name: "Ari Rowe",
    role: "Data product analyst",
    location: "London, UK",
    proofs: 9,
    skills: ["SQL", "Python", "Growth"],
    project: "Northstar — activation explorer",
    accent: "from-amber-500/20",
  },
  {
    initials: "SK",
    name: "Samira Khan",
    role: "Frontend developer",
    location: "Berlin, DE",
    proofs: 16,
    skills: ["Motion", "React", "Design"],
    project: "Plaincart — accessible checkout",
    accent: "from-emerald-500/20",
  },
];

export function ProfileShowcase() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {people.map((person, index) => (
        <div
          key={person.name}
          className={`group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-b ${person.accent} to-[#080808] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/15 sm:p-6 ${
            index === 1 ? "lg:translate-y-8" : ""
          }`}
        >
          <div className="dot-field absolute inset-0 opacity-20" />
          <div className="relative">
            <div className="flex items-start justify-between">
              <div className="grid size-11 place-items-center rounded-2xl border border-white/10 bg-black/40 text-sm font-semibold">
                {person.initials}
              </div>
              <ArrowUpRight className="size-4 text-zinc-600 transition-colors group-hover:text-white" />
            </div>
            <div className="mt-7">
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold tracking-[-0.04em]">
                  {person.name}
                </h3>
                <ProofMark label="" className="size-5 justify-center p-0" />
              </div>
              <p className="mt-1 text-sm text-zinc-400">{person.role}</p>
              <p className="mt-2 flex items-center gap-1.5 text-[11px] text-zinc-600">
                <MapPin className="size-3" />
                {person.location}
              </p>
            </div>
            <div className="mt-7 flex gap-2">
              {person.skills.map((skill) => (
                <Badge key={skill}>{skill}</Badge>
              ))}
            </div>
            <div className="mt-7 border-t border-white/[0.08] pt-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-600">
                Latest proof
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-200">
                {person.project}
              </p>
              <div className="mt-4 flex items-center gap-4 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <GitBranch className="size-3" />
                  {person.proofs} proofs
                </span>
                <span className="flex items-center gap-1.5">
                  <Eye className="size-3" />
                  Public
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
