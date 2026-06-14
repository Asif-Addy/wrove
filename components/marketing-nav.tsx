"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "Example proofs", href: "/#profiles" },
  { label: "Features", href: "/#features" },
];

export function MarketingNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-3 max-w-6xl px-4">
        <nav className="relative flex h-14 items-center justify-between rounded-2xl border border-white/[0.08] bg-black/70 px-4 shadow-panel backdrop-blur-xl">
          <Logo />
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button variant="default" size="sm" className="rounded-full" asChild>
              <Link href="/signup">Start building</Link>
            </Button>
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="grid size-9 place-items-center rounded-full text-zinc-300 hover:bg-white/[0.06] md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <div
            className={cn(
              "absolute inset-x-0 top-[calc(100%+8px)] rounded-2xl border border-white/[0.08] bg-[#090909] p-3 shadow-panel transition-all md:hidden",
              open
                ? "translate-y-0 opacity-100"
                : "pointer-events-none -translate-y-2 opacity-0",
            )}
          >
            <div className="flex flex-col">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm text-zinc-300 hover:bg-white/[0.05]"
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
                <Button variant="outline" className="rounded-full" asChild>
                  <Link href="/login">Log in</Link>
                </Button>
                <Button className="rounded-full" asChild>
                  <Link href="/signup">Join Wrove</Link>
                </Button>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
