import { createFileRoute, Link } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
import { ArrowRight, Flame } from "lucide-react";
import { EmberBand } from "@/components/ember-band";
import { SubscribeForm } from "@/components/subscribe-form";
import { ESSAYS, ESSAY_SEQUENCE } from "@/lib/essays";
import { civilNow } from "@/lib/fasting";
import { SITE, SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      title: `${SITE.name} — ${SITE.tagline}`,
      description: SITE.description,
      path: "/",
    }),
  component: Home,
});

function Home() {
  const recent = ESSAYS.slice(0, 3);
  // Christmas 2026 ends with the Baptism of the Lord, Sunday, January 10, 2027.
  const beforeLent = civilNow() < new Date(2027, 0, 11, 12);

  return (
    <main>
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-4xl px-4 py-10 text-center sm:px-6 sm:py-14">
          <p className="mb-3 text-sm font-medium text-accent">
            For Catholic households making the body a temple
          </p>
          <h1 className="mb-4 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl md:text-5xl">
            Glorify God in your body
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            <span className="font-semibold text-fg">{SITE.name}</span> means “{SITE.gloss}.”
            Tools and writing so fasting, sleep, and food stop crowding out Mass, kids, and prayer.
          </p>
          <figure className="mx-auto mb-8 w-full max-w-2xl">
            <img
              src="/images/salutis-hero.jpg"
              alt="Simple loaf of bread, knife, and glass of water on a kitchen counter in natural light"
              className="w-full rounded-2xl shadow-sm"
            />
            <figcaption className="mt-2 text-center text-xs text-muted">
              Ordinary food, ordinary light. The rule starts here.
            </figcaption>
          </figure>
          <Link
            to="/fasting"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-surface shadow-sm hover:bg-accent-hover sm:text-base"
          >
            <Flame size={18} />
            See this week’s fast
          </Link>
          <p className="mt-5 text-sm text-muted">
            <Link to="/advent" className="font-medium text-accent underline-offset-2 hover:underline">
              Fasting in Advent
            </Link>
            <span className="text-border"> · </span>
            <Link to="/christmas" className="font-medium text-accent underline-offset-2 hover:underline">
              Christmas season and Epiphany
            </Link>
            <span className="text-border"> · </span>
            <Link to="/lent" className="font-medium text-accent underline-offset-2 hover:underline">
              Lent 2027 dates and rules
            </Link>
            <span className="text-border"> · </span>
            <Link to="/ember-days" className="font-medium text-accent underline-offset-2 hover:underline">
              Ember Days
            </Link>
            <span className="text-border"> · </span>
            <Link to="/faq" className="font-medium text-accent underline-offset-2 hover:underline">
              Common questions
            </Link>
            <span className="text-border"> · </span>
            <Link to="/essays" className="font-medium text-accent underline-offset-2 hover:underline">
              Essays
            </Link>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-6 px-4 py-10 sm:px-6 sm:py-12">
        <div className="rounded-2xl border border-accent-soft bg-accent-soft/40 p-5 sm:p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-accent">The season</p>
          {beforeLent ? (
            <>
              <h2 className="mt-1 text-lg font-semibold text-fg">Christmas season, through Sunday, January 10</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Advent and the December Ember days are behind us. Mary, Mother of God falls on Friday, January 1 — a
                solemnity, so Friday abstinence lifts — then Epiphany on Sunday, January 3, and the Baptism of the Lord
                on Sunday, January 10 closes the season. Lent begins on Ash Wednesday, February 10.
              </p>
            </>
          ) : (
            <>
              <h2 className="mt-1 text-lg font-semibold text-fg">Lent begins on Ash Wednesday, February 10</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                The Christmas season ended with the Baptism of the Lord on Sunday, January 10. Lent 2027 runs from Ash
                Wednesday, February 10, to the evening of Holy Thursday, March 25. Easter Sunday is March 28.
              </p>
            </>
          )}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/christmas" className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover">
              Christmas season and Epiphany <ArrowRight size={14} />
            </Link>
            <Link to="/lent" className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover">
              Lent 2027 dates and rules <ArrowRight size={14} />
            </Link>
            <Link to="/ember-days" className="inline-flex items-center gap-1 font-medium text-accent hover:text-accent-hover">
              Ember Days dates and rules <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <h2 className="text-center text-xl font-bold text-fg sm:text-2xl">A simple path</h2>

        <Link
          to="/fasting"
          className="group relative block rounded-2xl border border-border bg-surface p-6 transition-shadow hover:border-accent-soft hover:shadow-md"
        >
          <div className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-surface shadow-sm">
            1
          </div>
          <h3 className="mt-1 mb-2 text-lg font-semibold text-fg">Keep the fast</h3>
          <p className="mb-3 text-sm leading-relaxed text-muted">
            Friday abstinence, Ember days, Lent. One honest rule is usually enough to see the next step.
          </p>
          <span className="inline-flex items-center gap-1 text-sm font-medium text-accent">
            Open the fasting calendar <ArrowRight size={14} />
          </span>
        </Link>

        <div className="relative rounded-2xl border border-border bg-surface p-6">
          <div className="absolute -top-3 left-6 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-surface shadow-sm">
            2
          </div>
          <h3 className="mt-1 mb-2 text-lg font-semibold text-fg">Read the sequence</h3>
          <p className="mb-4 text-sm leading-relaxed text-muted">
            How we treat the body when you want more than a supplement stack.
          </p>
          <Link
            to="/essays/$slug"
            params={{ slug: ESSAY_SEQUENCE[0].slug }}
            className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Start with the temple <ArrowRight size={14} />
          </Link>
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
            {ESSAY_SEQUENCE.map((item, i) => (
              <span key={item.slug} className="inline-flex items-center gap-3">
                {i > 0 && <span className="text-border">·</span>}
                <Link to="/essays/$slug" params={{ slug: item.slug }} className="text-accent hover:underline">
                  {item.label}
                </Link>
              </span>
            ))}
          </div>
        </div>

        <div className="relative pt-3">
          <div className="absolute top-0 left-6 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-bold text-surface shadow-sm">
            3
          </div>
          <EmberBand compact />
        </div>
      </div>

      <div className="mx-auto max-w-4xl border-t border-border px-4 py-10 sm:px-6 sm:py-12">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-fg sm:text-2xl">From the essays</h2>
          <Link to="/essays" className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover">
            View all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {recent.map((post) => (
            <Link
              key={post.slug}
              to="/essays/$slug"
              params={{ slug: post.slug }}
              className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-shadow hover:border-accent-soft hover:shadow-md"
            >
              <div className="mb-3 flex flex-wrap gap-1.5">
                {post.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mb-2 text-[15px] leading-snug font-semibold text-fg group-hover:text-accent">
                {post.title}
              </h3>
              <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              <div className="mt-3 flex justify-between border-t border-border pt-3 text-xs text-muted">
                <span>{post.date}</span>
                <span className="font-medium text-accent">Read →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-4 sm:px-6">
        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-gold">Two roads, one house</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-fg">Fidelity with money. Salus with the body.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {SITE.name} is the sibling of{" "}
            <a href={withUtm(SISTER.href, { source: "viasalutis", medium: "referral", campaign: "home" })} className="font-medium text-accent underline-offset-2 hover:underline" target="_blank" rel="noopener noreferrer">
              {SISTER.name}
            </a>
            . Same vocation. Different matter. Clear the numbers on one side; keep the flesh a fit tabernacle on the other.
          </p>
          <a
            href={withUtm(SISTER.href, { source: "viasalutis", medium: "referral", campaign: "home" })}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Visit {SISTER.name} <ArrowRight size={14} />
          </a>
        </div>
      </div>

      <div className="px-4 pb-10 sm:px-6">
        <SubscribeForm />
      </div>
    </main>
  );
}
