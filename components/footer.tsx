import Link from "next/link";
import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-[#030303]">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-500">
            A more honest way to show what you can do.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-zinc-500">
          <Link href="#" className="hover:text-white">
            Example profile
          </Link>
          <Link href="/login" className="hover:text-white">
            Log in
          </Link>
          <Link href="/signup" className="hover:text-white">
            Join
          </Link>
          <span>© 2026 Wrove</span>
        </div>
      </div>
    </footer>
  );
}
