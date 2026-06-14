"use client";

import Link from "next/link";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { ArrowRight, Eye, EyeOff, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";

export function AuthCard({ mode }: { mode: "login" | "signup" }) {
  const [showPassword, setShowPassword] = useState(false);

  const signInWithGithub = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "github",
    });
  };

  const isSignup = mode === "signup";

  return (
    <div className="w-full max-w-md">
      <Logo className="mb-10" />
      <div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-signal">
          {isSignup ? "Create your proof profile" : "Welcome back"}
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.055em]">
          {isSignup ? "Make your work visible." : "Continue building."}
        </h1>
        <p className="mt-3 text-sm leading-6 text-zinc-500">
          {isSignup
            ? "Turn what you learn into projects that speak for you."
            : "Your challenges, evidence, and profile are waiting."}
        </p>
      </div>

      <Button
  variant="outline"
  className="mt-8 w-full"
  onClick={signInWithGithub}
>
  <Github />
  Continue with GitHub
</Button>
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-line" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-700">
          or email
        </span>
        <div className="h-px flex-1 bg-line" />
      </div>

      <form className="space-y-4">
        {isSignup && (
          <label className="block">
            <span className="mb-2 block text-xs text-zinc-400">Full name</span>
            <Input placeholder="Maya Chen" autoComplete="name" />
          </label>
        )}
        <label className="block">
          <span className="mb-2 block text-xs text-zinc-400">Email</span>
          <Input
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
        </label>
        <label className="block">
          <span className="mb-2 flex items-center justify-between text-xs text-zinc-400">
            Password
            {!isSignup && (
              <Link href="#" className="text-zinc-600 hover:text-white">
                Forgot password?
              </Link>
            )}
          </span>
          <span className="relative block">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder={isSignup ? "At least 12 characters" : "Your password"}
              autoComplete={isSignup ? "new-password" : "current-password"}
              className="pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </span>
        </label>
        <Button variant="signal" className="w-full" asChild>
          <Link href="/dashboard">
            {isSignup ? "Create account" : "Log in"} <ArrowRight />
          </Link>
        </Button>
      </form>

      <p className="mt-6 text-center text-xs text-zinc-600">
        {isSignup ? "Already have an account?" : "New to Wrove?"}{" "}
        <Link
          href={isSignup ? "/login" : "/signup"}
          className="text-zinc-300 hover:text-white"
        >
          {isSignup ? "Log in" : "Create an account"}
        </Link>
      </p>
      {isSignup && (
        <p className="mt-5 text-center text-[10px] leading-5 text-zinc-700">
          By creating an account, you agree to Wrove’s Terms and Privacy Policy.
        </p>
      )}
    </div>
  );
}
