import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideFaqList, GuideSection, linkClass } from "@/components/guide";
import { SeasonalSignup } from "@/components/seasonal-signup";
import { guideHead, type GuideFaq } from "@/lib/seo";
import { SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const FAQS: GuideFaq[] = [
  {
    q: "When does the Christmas season end in 2027?",
    a: "The Christmas season ends on Sunday, January 10, 2027, with the Baptism of the Lord. Ordinary Time begins the next day.",
  },
  {
    q: "Is there fasting required during the Christmas season?",
    a: "No. There is no obligatory fast day in the Christmas season for Latin Catholics in the United States. The only required fast days of the year are Ash Wednesday and Good Friday.",
  },
  {
    q: "Can Catholics eat meat on Christmas and New Year's Day 2027?",
    a: "Yes. Both Christmas (Friday, December 25, 2026) and Mary, Mother of God (Friday, January 1, 2027) are solemnities. Canon 1251 lifts Friday abstinence when a solemnity falls on a Friday.",
  },
  {
    q: "When is Epiphany in 2027?",
    a: "In the United States, the Epiphany of the Lord is celebrated on Sunday, January 3, 2027. The traditional date is January 6.",
  },
  {
    q: "Is Friday abstinence required on January 8, 2027?",
    a: "Yes. January 8 is an ordinary Friday in the Christmas season. Catholics 14 and older abstain from meat, or, in the U.S. outside Lent, keep another act of penance approved by the bishops.",
  },
];

export const Route = createFileRoute("/christmas")({
  head: () =>
    guideHead({
      title: "Christmas Season and Epiphany 2027: Catholic Dates and Rules",
      description:
        "Christmas season 2026–2027 runs from December 25 to the Baptism of the Lord on January 10. Epiphany on January 3 in the U.S., what the Church asks, and how a household keeps the feasts.",
      path: "/christmas",
      date: "2026-12-30",
      faqs: FAQS,
    }),
  component: ChristmasPage,
});

function ChristmasPage() {
  const sisterHref = withUtm(SISTER.href, {
    source: "viasalutis",
    medium: "referral",
    campaign: "christmas",
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-12">
      <p className="text-sm font-medium text-accent">A Catholic guide · Christmas season 2026–2027</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
        Christmas season and Epiphany
      </h1>
      <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted italic">
        The Word became flesh and dwelt among us. — John 1:14
      </p>
      <p className="mt-6 text-base leading-relaxed text-fg/90">
        The Christmas season began with the Vigil Mass on the evening of Thursday, December 24, 2026, and ends on Sunday, January 10, 2027, with the Baptism of the Lord. In the United States the Epiphany is kept on Sunday, January 3. Below is what the Church asks in these days, what is traditional, and a plain way a household can keep the feasts without letting them crowd out the rest of the week.
      </p>

      <GuideSection title="Christmas season 2026–2027 dates">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Christmas, the Nativity of the Lord:</strong> Friday, December 25. A solemnity and holy day of obligation. Friday abstinence is lifted.
          </li>
          <li>
            <strong>Holy Family:</strong> Sunday, December 27.
          </li>
          <li>
            <strong>Mary, Mother of God:</strong> Friday, January 1, 2027. A solemnity and holy day of obligation. Friday abstinence is lifted.
          </li>
          <li>
            <strong>Epiphany of the Lord:</strong> Sunday, January 3 (United States). Traditional date January 6.
          </li>
          <li>
            <strong>Baptism of the Lord:</strong> Sunday, January 10. The season ends here.
          </li>
          <li>
            <strong>Ordinary Friday:</strong> January 8. Abstinence or another penance for those 14 and older.
          </li>
        </ul>
      </GuideSection>

      <SeasonalSignup guide="christmas" />

      <GuideSection title="What the Church asks">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No required fast.</strong> There is no obligatory fast day in the Christmas season. Ash Wednesday and Good Friday remain the only required fast days of the year for Latin Catholics in the United States.
          </li>
          <li>
            <strong>Two Fridays are solemnities.</strong> Christmas and Mary, Mother of God both fall on Friday this year. Canon 1251 lifts abstinence on a solemnity. Feast on both days.
          </li>
          <li>
            <strong>One ordinary Friday.</strong> January 8 is a day of penance. Keep abstinence from meat, or another penance approved by the U.S. bishops.
          </li>
          <li>
            <strong>Holy days of obligation.</strong> Christmas and Mary, Mother of God. Go to Mass.
          </li>
          <li>
            <strong>The Eucharistic fast</strong> is one hour before Communion, as always.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="What is traditional and optional">
        <p>
          Many households keep the Twelve Days of Christmas, leave the lights up until the Baptism of the Lord, and mark Epiphany with the blessing of homes or a small gift for the children. None of this binds. The season is ordered to the joy of the Incarnation and the revelation of Christ to the nations.
        </p>
        <p>
          The next required fast is Ash Wednesday, February 10. Between the Baptism of the Lord and Lent is Ordinary Time. The{" "}
          <Link to="/ember-days" className={linkClass}>
            Ember days
          </Link>{" "}
          of Lent fall later, on February 17, 19, and 20.
        </p>
      </GuideSection>

      <GuideSection title="A simple way to keep the season">
        <ul className="list-disc space-y-2 pl-5">
          <li>Go to Mass on Christmas and on January 1.</li>
          <li>Feast on the two Friday solemnities without apology.</li>
          <li>Keep January 8 meatless or with another small penance.</li>
          <li>Pray at the table on Epiphany and on the Baptism of the Lord.</li>
          <li>Give what the household can spare to the poor or the parish before the season ends.</li>
          <li>Make a good confession if you have not already.</li>
        </ul>
        <p className="text-sm text-muted">
          If food or the calendar has become a burden rather than a gift, set the extras aside and keep Mass and the ordinary Friday. This is a rule of prayer, not medical advice.
        </p>
      </GuideSection>

      <GuideSection title="Common questions">
        <GuideFaqList faqs={FAQS} />
      </GuideSection>

      <div className="mt-10">
        <p className="text-base leading-relaxed text-fg/90">
          Ember is a short Sunday letter: one fast, one food, and one prayer for the week ahead. It keeps the season with you until Lent.
        </p>
        <SeasonalSignup guide="christmas" />
      </div>

      <div className="mt-10 border-t border-border pt-8 text-sm leading-relaxed text-muted">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Further reading</p>
        <ul className="mt-3 space-y-2">
          <li>
            <Link to="/lent" className={linkClass}>
              Lent 2027: Catholic fasting rules and dates
            </Link>
          </li>
          <li>
            <Link to="/advent" className={linkClass}>
              How to fast in Advent
            </Link>
          </li>
          <li>
            <Link to="/ember-days" className={linkClass}>
              Ember Days 2026–2027: dates and rules
            </Link>
          </li>
          <li>
            <Link to="/fasting" className={linkClass}>
              The fasting calendar, day by day
            </Link>
          </li>
        </ul>
        <p className="mt-6">
          If the gifts and the table are what crowd out prayer this month, the sister site{" "}
          <a href={sisterHref} className={linkClass} target="_blank" rel="noopener noreferrer">
            {SISTER.name}
          </a>{" "}
          has calculators and writing for that side of the house.
        </p>
      </div>
    </main>
  );
}
