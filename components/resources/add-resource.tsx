"use client";

import { useState } from "react";
import { ArrowRight, Link2, Loader2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AddResource() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!url.trim()) {
      setMessage("Paste a course, tutorial, or documentation URL first.");
      return;
    }
    setMessage("");
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setMessage("Resource analyzed. A challenge draft is ready.");
    }, 900);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative overflow-hidden rounded-2xl border border-signal/20 bg-[linear-gradient(110deg,rgba(30,100,180,.16),#080808_55%)] p-5 sm:p-6"
    >
      <div className="grid-field absolute inset-0 opacity-30" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end">
        <div className="flex-1">
          <div className="mb-4 flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-xl border border-signal/20 bg-signal/10 text-signal">
              <Link2 className="size-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold">Add what you’re learning</h2>
              <p className="mt-0.5 text-[11px] text-zinc-500">
                Wrove extracts concepts and drafts a practical challenge.
              </p>
            </div>
          </div>
          <Input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="Paste a course, video, article, or docs URL"
            aria-label="Learning resource URL"
            className="bg-black/30"
          />
          {message && (
            <p
              className={`mt-2 text-[11px] ${
                message.startsWith("Resource") ? "text-success" : "text-warning"
              }`}
              role="status"
            >
              {message}
            </p>
          )}
        </div>
        <Button variant="signal" type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="animate-spin" /> Analyzing
            </>
          ) : (
            <>
              <Sparkles /> Generate challenge <ArrowRight />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
