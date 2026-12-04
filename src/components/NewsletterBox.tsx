"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NEWS_WORDING, newsSignupUrl, subscribe, type NewsOutcome } from "@/lib/newsletter";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "done" } | { kind: "error"; message: string };

const MESSAGES: Record<Exclude<NewsOutcome, "ok">, string> = {
  invalid: "That address doesn't look right.",
  busy: "Too many sign-ups right now. Try again in a few minutes.",
  failed: "That didn't go through. Try again.",
};

/** Product news by email, with double opt-in: the app emails a link to confirm before anything else is sent. */
export function NewsletterBox({ url = newsSignupUrl() }: { url?: string | null } = {}) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  if (!url) return null;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus({ kind: "sending" });
    const outcome = await subscribe(url, email.trim(), website);
    setStatus(outcome === "ok" ? { kind: "done" } : { kind: "error", message: MESSAGES[outcome] });
  };

  return (
    <section className="news" aria-labelledby="news-title">
      <h2 id="news-title">Product news</h2>
      {status.kind === "done" ? (
        <p role="status" className="news-done">
          Check your inbox. Click the button in our email to confirm, and you&rsquo;re on the list.
        </p>
      ) : (
        <form onSubmit={send} noValidate>
          <div className="flex gap-2">
            <Label htmlFor="news-email" className="sr-only">
              Email Address
            </Label>
            <Input
              id="news-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-describedby="news-words"
              aria-invalid={status.kind === "error" || undefined}
              required
              className="h-10 flex-1 rounded-full border-0 bg-white px-4 text-base shadow-[inset_0_0_0_1px_var(--line)] focus-visible:shadow-[inset_0_0_0_2px_var(--accent)] focus-visible:ring-0 aria-invalid:shadow-[inset_0_0_0_2px_var(--bad)] aria-invalid:ring-0 md:text-base"
            />
            <Button type="submit" className="h-10 rounded-full bg-[var(--ink)] px-4 text-white hover:bg-[var(--ink)]/85" disabled={status.kind === "sending"}>
              {status.kind === "sending" ? "Sending" : "Subscribe"}
            </Button>
          </div>
          {/* A field people never see: a bot that fills it in is thanked and ignored. */}
          <input
            className="news-trap"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
          <p id="news-words" className="news-words">
            {NEWS_WORDING}
          </p>
          {status.kind === "error" && (
            <p role="alert" className="news-error">
              {status.message}
            </p>
          )}
        </form>
      )}
    </section>
  );
}
