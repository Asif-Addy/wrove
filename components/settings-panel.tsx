"use client";

import { useState } from "react";
import { Check, Eye, Globe2, Link2, Lock, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "profile", label: "Profile", icon: UserRound },
  { id: "visibility", label: "Visibility", icon: Eye },
  { id: "connections", label: "Connections", icon: Link2 },
  { id: "security", label: "Security", icon: Lock },
];

export function SettingsPanel() {
  const [active, setActive] = useState("profile");
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[210px_1fr]">
      <nav className="h-fit rounded-2xl border border-line bg-[#080808] p-2">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition-colors",
              active === tab.id
                ? "bg-white/[0.07] text-white"
                : "text-zinc-600 hover:text-zinc-300",
            )}
          >
            <tab.icon className="size-3.5" />
            {tab.label}
          </button>
        ))}
      </nav>

      <div className="rounded-2xl border border-line bg-[#080808] p-5 sm:p-7">
        {active === "profile" && (
          <div>
            <div>
              <h2 className="text-base font-semibold">Profile information</h2>
              <p className="mt-1 text-xs text-zinc-600">
                What recruiters see at the top of your public profile.
              </p>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <div className="grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-zinc-900 text-lg font-semibold">
                MC
              </div>
              <div>
                <Button variant="outline" size="sm">
                  Change photo
                </Button>
                <p className="mt-2 text-[10px] text-zinc-700">
                  JPG or PNG. 2 MB max.
                </p>
              </div>
            </div>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">Name</span>
                <Input defaultValue="Maya Chen" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  Headline
                </span>
                <Input defaultValue="Product engineer who makes complex systems feel simple" />
              </label>
              <label className="block sm:col-span-2">
                <span className="mb-2 block text-xs text-zinc-400">Bio</span>
                <Textarea defaultValue="I build thoughtful products at the intersection of frontend craft, systems thinking, and accessibility." />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">Location</span>
                <Input defaultValue="Toronto, Canada" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  Portfolio URL
                </span>
                <Input defaultValue="https://mayachen.dev" />
              </label>
            </div>
          </div>
        )}

        {active === "visibility" && (
          <div>
            <h2 className="text-base font-semibold">Profile visibility</h2>
            <p className="mt-1 text-xs text-zinc-600">
              Control what is public and how your profile can be discovered.
            </p>
            <div className="mt-7 space-y-3">
              {[
                {
                  title: "Public profile",
                  detail: "Anyone with your link can see your published proof.",
                  checked: true,
                },
                {
                  title: "Recruiter discovery",
                  detail: "Allow verified recruiters to find you by skills.",
                  checked: true,
                },
                {
                  title: "Learning history",
                  detail: "Show completed resources behind your work.",
                  checked: true,
                },
                {
                  title: "Profile view count",
                  detail: "Display public view totals on your profile.",
                  checked: false,
                },
              ].map((item) => (
                <label
                  key={item.title}
                  className="flex items-center gap-4 rounded-xl border border-line p-4"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-medium text-zinc-300">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-[10px] text-zinc-600">
                      {item.detail}
                    </span>
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked={item.checked}
                    className="size-4 accent-[#3a99ff]"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {active === "connections" && (
          <div>
            <h2 className="text-base font-semibold">Connected accounts</h2>
            <p className="mt-1 text-xs text-zinc-600">
              Import evidence and strengthen authorship signals.
            </p>
            <div className="mt-7 space-y-3">
              {[
                ["GitHub", "#", true],
                ["LinkedIn", "#", true],
                ["Vercel", "Not connected", false],
              ].map(([name, handle, connected]) => (
                <div
                  key={String(name)}
                  className="flex items-center gap-4 rounded-xl border border-line p-4"
                >
                  <div className="grid size-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-xs font-semibold">
                    {String(name).slice(0, 2)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-zinc-300">{name}</p>
                    <p className="mt-1 text-[10px] text-zinc-600">{handle}</p>
                  </div>
                  <Button
                    size="sm"
                    variant={connected ? "ghost" : "outline"}
                  >
                    {connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        {active === "security" && (
          <div>
            <h2 className="text-base font-semibold">Security</h2>
            <p className="mt-1 text-xs text-zinc-600">
              Protect your account and active sessions.
            </p>
            <div className="mt-7 space-y-5">
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  Current password
                </span>
                <Input type="password" placeholder="••••••••••••" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs text-zinc-400">
                  New password
                </span>
                <Input type="password" placeholder="At least 12 characters" />
              </label>
              <div className="rounded-xl border border-line p-4">
                <div className="flex items-center gap-3">
                  <Globe2 className="size-4 text-zinc-600" />
                  <div className="flex-1">
                    <p className="text-xs text-zinc-300">Current session</p>
                    <p className="mt-1 text-[10px] text-zinc-600">
                      Chrome on Windows · Toronto, CA
                    </p>
                  </div>
                  <span className="size-2 rounded-full bg-success" />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-end gap-3 border-t border-line pt-5">
          {saved && (
            <span className="flex items-center gap-1.5 text-xs text-success">
              <Check className="size-3.5" /> Saved
            </span>
          )}
          <Button variant="signal" onClick={save}>
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}
