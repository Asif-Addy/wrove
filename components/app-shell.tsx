"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Settings,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Resources", href: "/resources", icon: BookOpen },
  { label: "Challenges", href: "/challenges", icon: Sparkles },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const currentPage =
    navItems.find((item) =>
      item.href === "/dashboard"
        ? pathname === item.href
        : pathname.startsWith(item.href),
    )?.label || (pathname === "/settings" ? "Settings" : "Workspace");

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-[#050505]">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-60 flex-col border-r border-line bg-[#070707] transition-transform duration-300 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-line px-4">
          <Logo href="/dashboard" />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="grid size-8 place-items-center rounded-lg text-zinc-500 hover:bg-white/[0.05] lg:hidden"
            aria-label="Close navigation"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="px-3 pb-3 pt-4">
          <p className="mb-3 px-2 text-[11px] font-medium text-zinc-500">
            Maya&apos;s workspace
          </p>
          <Button
            variant="outline"
            className="w-full justify-between border-white/10 bg-white/[0.035] px-3 text-xs"
            asChild
          >
            <Link href="/resources">
              Add learning resource <Plus className="size-3.5" />
            </Link>
          </Button>
        </div>
        <nav className="flex-1 px-3">
          <p className="px-3 pb-2 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
            Workspace
          </p>
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative mb-1 flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                  active
                    ? "bg-white/[0.08] text-white before:absolute before:bottom-2 before:left-0 before:top-2 before:w-0.5 before:rounded-full before:bg-signal"
                    : "text-zinc-400 hover:bg-white/[0.04] hover:text-white",
                )}
              >
                <item.icon
                  className={cn("size-4", active && "text-signal")}
                />
                {item.label}
                {item.label === "Challenges" && (
                  <span className="ml-auto rounded-full bg-signal/10 px-2 py-0.5 font-mono text-[9px] text-signal">
                    2
                  </span>
                )}
              </Link>
            );
          })}
          <p className="px-3 pb-2 pt-7 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-600">
            Account
          </p>
          <Link
            href="#"
            className="mb-1 flex h-10 items-center gap-3 rounded-lg px-3 text-sm text-zinc-400 transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            <span className="grid size-4 place-items-center rounded-full bg-zinc-800 text-[7px] text-zinc-300">
              MC
            </span>
            Public profile
          </Link>
          <Link
            href="/settings"
            className={cn(
              "relative mb-1 flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors",
              pathname === "/settings"
                ? "bg-white/[0.08] text-white before:absolute before:bottom-2 before:left-0 before:top-2 before:w-0.5 before:rounded-full before:bg-signal"
                : "text-zinc-400 hover:bg-white/[0.04] hover:text-white",
            )}
          >
            <Settings className="size-4" />
            Settings
          </Link>
        </nav>
        <div className="border-t border-line p-3">
          <div className="mb-2 rounded-lg border border-white/[0.07] bg-white/[0.025] p-3">
            <div className="flex items-center justify-between text-[10px]">
              <span className="text-zinc-400">Profile strength</span>
              <span className="font-mono text-signal">84%</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.07]">
              <div className="h-full w-[84%] rounded-full bg-signal" />
            </div>
          </div>
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors hover:bg-white/[0.04]"
          >
            <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-blue-500/30 to-zinc-900 text-[10px] font-bold text-white">
              MC
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-zinc-200">
                Your Wrove workspace
              </span>
              <span className="block truncate text-[10px] text-zinc-600">
                you@example.com
              </span>
            </span>
            <ChevronDown className="size-3.5 text-zinc-600" />
          </button>
        </div>
      </aside>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation overlay"
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div className="lg:pl-60">
        <header className="sticky top-0 z-30 flex h-14 items-center border-b border-line bg-[#050505]/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="mr-3 grid size-9 place-items-center rounded-lg border border-line text-zinc-300 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-4" />
          </button>
          <span className="text-sm font-medium text-zinc-200 sm:hidden">
            {currentPage}
          </span>
          <button
            type="button"
            className="hidden h-9 w-full max-w-80 items-center gap-2 rounded-lg border border-line bg-white/[0.035] px-3 text-left text-xs text-zinc-500 transition-colors hover:border-white/20 hover:text-zinc-300 sm:flex"
          >
            <Search className="size-3.5" />
            Search workspace
            <span className="ml-auto rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500">
              Ctrl K
            </span>
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              className="relative grid size-9 place-items-center rounded-lg border border-line text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
              aria-label="Notifications"
            >
              <Bell className="size-3.5" />
              <span className="absolute right-2 top-2 size-1.5 rounded-full bg-signal" />
            </button>
            <Button size="sm" variant="signal" asChild>
              <Link href="/resources">
                <Plus /> New proof
              </Link>
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1360px] px-4 pb-24 pt-7 sm:px-6 lg:px-8 lg:py-9">
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-3 bottom-3 z-30 grid h-16 grid-cols-4 rounded-2xl border border-white/10 bg-[#0a0a0a]/95 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,.55)] backdrop-blur-xl lg:hidden">
        {[...navItems, { label: "Profile", href: "#", icon: UserRound }].map(
          (item) => {
            const active =
              item.href === "/dashboard"
                ? pathname === item.href
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl text-[10px] transition-colors",
                  active
                    ? "bg-white/[0.08] text-white"
                    : "text-zinc-500 hover:text-zinc-200",
                )}
              >
                <item.icon className={cn("size-4", active && "text-signal")} />
                {item.label}
              </Link>
            );
          },
        )}
      </nav>
    </div>
  );
}
