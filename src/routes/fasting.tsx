import { useMemo, useState } from "react";
import { pageHead } from "@/lib/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { allEmberDays, MONTHS, civilNow, monthGrid, ruleForDate, type DayRule } from "@/lib/fasting";
import { cn } from "@/lib/utils";
import { SeasonalSignup } from "@/components/seasonal-signup";

export const Route = createFileRoute("/fasting")({
  head: () =>
    pageHead({
      title: "Catholic Fasting and Abstinence Rules (U.S.)",
      description: "Catholic fasting and abstinence rules in the U.S.: who fasts on Ash Wednesday and Good Friday, Friday abstinence, and a calendar that shows what each day asks.",
      path: "/fasting",
    }),
  component: FastingPage,
});

function FastingPage() {
  const now = civilNow();
  const [cursor, setCursor] = useState({ year: now.getFullYear(), month: now.getMonth() });
  const [selected, setSelected] = useState<DayRule>(() => ruleForDate(now));
  const cells = useMemo(() => monthGrid(cursor.year, cursor.month), [cursor]);
  const emberYear = allEmberDays(cursor.year);
  const today = ruleForDate(now);

  const shift = (delta: number) => {
    setCursor((c) => {
      const d = new Date(c.year, c.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12">
      <p className="text-sm font-medium text-accent">The rule</p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-fg sm:text-4xl">Catholic Fasting and Abstinence Rules (U.S.)</h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
        A Catholic fasting calendar for the United States: one honest look at the week. Friday abstinence, Ember days, Lent.
        Not a cleanse. Not keto. If fasting has become a way to punish the body, stop — talk to a priest and a doctor.
      </p>

      <div className="mt-8 rounded-2xl border border-accent-soft bg-accent-soft/40 p-5 sm:p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-accent">Today</p>
        <h2 className="mt-1 text-xl font-bold text-fg">{today.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">{today.detail}</p>
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-surface p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => shift(-1)}
            className="min-h-11 rounded-xl px-3 text-sm font-medium text-accent hover:bg-accent-soft"
          >
            Previous
          </button>
          <h2 className="font-display text-lg font-semibold sm:text-xl">
            {MONTHS[cursor.month]} {cursor.year}
          </h2>
          <button
            type="button"
            onClick={() => shift(1)}
            className="min-h-11 rounded-xl px-3 text-sm font-medium text-accent hover:bg-accent-soft"
          >
            Next
          </button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase tracking-wide text-muted sm:text-xs">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="py-2">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((cell, i) => {
            if (!cell) return <div key={`e-${i}`} />;
            const marked = cell.kind !== "none";
            const isSelected =
              selected.date.getDate() === cell.date.getDate() &&
              selected.date.getMonth() === cell.date.getMonth() &&
              selected.date.getFullYear() === cell.date.getFullYear();
            const isToday =
              today.date.getDate() === cell.date.getDate() &&
              today.date.getMonth() === cell.date.getMonth() &&
              today.date.getFullYear() === cell.date.getFullYear();
            return (
              <button
                key={cell.date.toISOString()}
                type="button"
                onClick={() => setSelected(cell)}
                className={cn(
                  "min-h-11 rounded-lg text-sm font-medium",
                  isSelected && "bg-accent text-surface",
                  !isSelected && marked && "bg-accent-soft text-accent",
                  !isSelected && !marked && cell.inLent && "bg-gold/10 text-fg",
                  !isSelected && !marked && !cell.inLent && "text-fg hover:bg-bg",
                  isToday && !isSelected && "ring-1 ring-gold",
                )}
              >
                {cell.date.getDate()}
              </button>
            );
          })}
        </div>
        <div className="mt-5 border-t border-border pt-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            {selected.date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <h3 className="mt-1 text-lg font-semibold text-fg">{selected.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{selected.detail}</p>
        </div>
      </div>

      <SeasonalSignup guide="fasting" />

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-semibold text-fg">Catholic fasting and abstinence rules</h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              Ages 14+: abstinence from meat on Ash Wednesday, Good Friday, and the Fridays of Lent. On Fridays outside Lent, the U.S. bishops permit another act of penance instead; keeping meatless Fridays all year is this house&rsquo;s rule, not a separate U.S. obligation.
              </li>
            <li>Ages 18–59: Ash Wednesday and Good Friday are fast and abstinence.</li>
            <li>Eucharistic fast: one hour before Communion.</li>
            <li>
              <Link to="/ember-days" className="font-medium text-accent hover:underline">
                Ember days
              </Link>{" "}
              {cursor.year} (traditional, not required in the U.S.):
              <ul className="mt-2 space-y-1 pl-4">
                {emberYear.map((season) => (
                  <li key={season.season}>
                    <span className="font-medium text-fg">{season.season}:</span>{" "}
                    {season.days.map((d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" })).join(", ")}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </section>
        <section className="rounded-2xl border border-border bg-surface p-5">
          <h2 className="font-semibold text-fg">Who should not</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Pregnant and nursing mothers, the sick, the poor in food, and anyone for whom food is already a war
            are not called to this ascesis. The Church has always dispensed. That is mercy, not softness.
          </p>
        </section>
      </div>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-semibold text-fg">Common questions about Catholic fasting days</h2>
        <dl className="mt-3 space-y-4 text-sm leading-relaxed text-muted">
          <div>
            <dt className="font-semibold text-fg">What are the Catholic days of fasting and abstinence?</dt>
            <dd className="mt-1">
              In the Latin Church in the United States, the required fast days are Ash Wednesday and Good Friday, for
              Catholics ages 18 to 59. Abstinence from meat binds those 14 and older on those two days and on the Fridays
              of Lent. Every Friday of the year is a day of penance; outside Lent, the U.S. bishops permit another act of
              penance in place of abstinence. The calendar above shows what each day asks.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">What is the difference between fasting and abstinence?</dt>
            <dd className="mt-1">
              Fasting limits how much is eaten: one full meal and two smaller meals that together do not equal it.
              Abstinence limits what is eaten: no meat. Ash Wednesday and Good Friday are both; the Fridays of Lent are
              abstinence only.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">Do Catholics have to abstain from meat on Fridays outside Lent?</dt>
            <dd className="mt-1">
              Friday remains a day of penance all year (canon 1250). Outside Lent, the U.S. bishops permit Catholics to
              substitute another penance for abstinence from meat. Keeping meatless Fridays all year is this
              house&rsquo;s own practice, not a separate U.S. obligation. A Friday that is a solemnity, such as
              Christmas or Mary, Mother of God, carries no abstinence.
            </dd>
          </div>
          <div>
            <dt className="font-semibold text-fg">Where are the Lent 2027 dates and rules?</dt>
            <dd className="mt-1">
              <Link to="/lent" className="font-medium text-accent hover:underline">
                The Lent 2027 guide
              </Link>{" "}
              gives the dates, who fasts, when meat is off, and answers on Sundays, ages, and when Lent ends.
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-semibold text-fg">The seasons</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
          <li>
            <Link to="/lent" className="font-medium text-accent hover:underline">
              Lent 2027 Dates, Catholic Fasting Rules &amp; Household Plan
            </Link>
            : Ash Wednesday, Good Friday, and what the Church requires.
          </li>
          <li>
            <Link to="/christmas" className="font-medium text-accent hover:underline">
              Christmas season and Epiphany 2027
            </Link>
            : dates through the Baptism of the Lord, and what the Church asks.
          </li>
          <li>
            <Link to="/advent" className="font-medium text-accent hover:underline">
              How to fast in Advent
            </Link>
            : what is required, what is traditional, and a family plan.
          </li>
          <li>
            <Link to="/ember-days" className="font-medium text-accent hover:underline">
              Ember Days 2026–2027
            </Link>
            : every date, the old rule, and how to keep them now.
          </li>
        </ul>
      </section>

      <SeasonalSignup guide="fasting" />

      <section className="mt-8 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-semibold text-fg">Household staples &amp; tools</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          For meatless Fridays and ordinary mornings,{" "}
          <Link to="/shop" className="font-medium text-accent hover:underline">
            the cellar
          </Link>{" "}
          lists what this house actually uses: prayer books and sacramentals from The Catholic Company, pantry staples from Thrive Market, Bulletproof coffee, and Oura for sleep. Referral terms are written in the open, and nothing there replaces the fast.
        </p>
      </section>

      <p className="mt-8 text-sm text-muted">
        Next:{" "}
        <Link
          to="/essays/$slug"
          params={{ slug: "fasting-is-not-keto" }}
          className="font-medium text-accent hover:underline"
        >
          Fasting is not keto
        </Link>
        {" · "}
        <Link to="/shop" className="font-medium text-accent hover:underline">
          The cellar
        </Link>
        {" · "}
        <Link to="/ember" className="font-medium text-accent hover:underline">
          This week&rsquo;s Ember letter
        </Link>
      </p>
    </main>
  );
}
