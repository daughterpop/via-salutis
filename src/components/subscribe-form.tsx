import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { formatIssue, latestEdition } from "@/lib/ember";
import { isKitGuardMessage, kitEnabled, LEAD_MAGNET, subscribe } from "@/lib/kit";
import { cn } from "@/lib/utils";

/** Optional seasonal copy for the signup card. Defaults offer the current lead magnet, the Lent 2027 plan. */
export type SubscribeCopy = {
  eyebrow?: string;
  title: string;
  blurb: string;
  button?: string;
  successNote?: string;
};

export function SubscribeForm({ copy, compact = false }: { copy?: SubscribeCopy; compact?: boolean } = {}) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [guardUrl, setGuardUrl] = useState<string | null>(null);
  const [guardHeight, setGuardHeight] = useState(500);
  const latest = latestEdition();
  const kit = kitEnabled();

  // Kit's security check (reCAPTCHA) runs in an iframe and reports back by postMessage.
  useEffect(() => {
    if (!guardUrl) return;
    const onMessage = (e: MessageEvent) => {
      if (isKitGuardMessage(e, "ckjs:guard:size") && typeof e.data.height === "number") {
        setGuardHeight(Math.max(120, Math.min(600, e.data.height)));
      }
      if (isKitGuardMessage(e, "ckjs:guard:confirmed")) {
        setGuardUrl(null);
        setSubmitted(true);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [guardUrl]);

  const handleSubscribe = async () => {
    if (!email.includes("@")) return;
    setLoading(true);
    setError(null);
    try {
      const result = await subscribe(email.trim());
      if (result.status === "guard") setGuardUrl(result.url);
      else setSubmitted(true);
    } catch {
      setError("Something went wrong. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full rounded-2xl bg-surface text-center shadow-md",
        compact
          ? "mt-10 max-w-2xl border border-border p-5 sm:p-6"
          : "mt-8 max-w-md p-6 sm:mt-12 sm:p-8",
      )}
    >
      {kit && copy ? (
        <>
          {copy.eyebrow && (
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-gold">{copy.eyebrow}</p>
          )}
          <h2 className={cn("mb-3 font-display font-semibold", compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl")}>
            {copy.title}
          </h2>
          <p className="mb-6 text-sm text-muted sm:text-base">{copy.blurb}</p>
        </>
      ) : kit ? (
        <>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-gold">Free printable</p>
          <h2 className="mb-3 font-display text-2xl font-semibold sm:text-3xl">{LEAD_MAGNET.title}</h2>
          <p className="mb-6 text-sm text-muted sm:text-base">
            {LEAD_MAGNET.blurb} Then Ember each Sunday: one fast, one food, one prayer for the week.
          </p>
        </>
      ) : (
        <>
          <h2 className="mb-3 font-display text-2xl font-semibold sm:text-3xl">Get Ember on Sunday</h2>
          <p className="mb-6 text-sm text-muted sm:text-base">
            One email on Sunday. Fast, food, and prayer for the week — not a protocol dump.
          </p>
        </>
      )}
      {guardUrl && !submitted ? (
        <div className="space-y-3">
          <p className="text-sm text-muted">Kit asks for a quick security check before it sends the confirmation email.</p>
          <iframe
            src={guardUrl}
            title="Kit security check"
            className="mx-auto w-full max-w-[400px] rounded-xl border border-border bg-surface"
            style={{ height: guardHeight }}
          />
        </div>
      ) : !submitted ? (
        <div className={compact ? "mx-auto max-w-md space-y-3" : "space-y-4"}>
          <input
            type="email"
            aria-label="Email address"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="w-full rounded-xl border border-border bg-surface p-3 text-base text-fg placeholder:text-muted focus:border-accent focus:outline-none sm:p-4"
            disabled={loading}
            onKeyDown={(e) => e.key === "Enter" && void handleSubscribe()}
          />
          {error && <p className="text-sm text-accent">{error}</p>}
          <button
            onClick={() => void handleSubscribe()}
            disabled={!email.includes("@") || loading}
            className={cn(
              "flex w-full items-center justify-center gap-2 bg-accent text-surface hover:bg-accent-hover disabled:opacity-50",
              compact
                ? "rounded-xl px-6 py-3 text-base"
                : "rounded-2xl px-6 py-3 text-base sm:px-8 sm:py-4 sm:text-lg",
            )}
          >
            {loading ? "Sending…" : kit ? (copy?.button ?? "Send me the plan") : "Subscribe"} <ArrowRight size={20} />
          </button>
          <p className="text-xs text-muted">Unsubscribe anytime. No spam.</p>
        </div>
      ) : (
        <div className="text-left">
          <p className="mb-2 text-center text-lg font-semibold text-accent sm:text-xl">
            {kit ? "Check your email." : "You’re on the list."}
          </p>
          {kit && (
            <p className="mb-4 text-center text-sm text-muted">
              {copy?.successNote ?? "Check your email to confirm your address. Your Lent plan is ready to download below."}
            </p>
          )}
          <p className="mb-4 text-center">
            <a
              href={LEAD_MAGNET.href}
              download
              className="font-medium text-accent underline-offset-2 hover:underline"
            >
              {LEAD_MAGNET.downloadLabel}
            </a>
          </p>
          <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
            Welcome gift · {formatIssue(latest)}
          </p>
          <p className="mb-2 font-semibold text-fg">{latest.title}</p>
          <p className="mb-4 text-sm leading-relaxed text-muted">{latest.lede}</p>
          <Link
            to="/ember"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-surface hover:bg-accent-hover"
          >
            Read this week <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
