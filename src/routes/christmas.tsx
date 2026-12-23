import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideFaqList, GuideSection, linkClass } from "@/components/guide";
import { SeasonalSignup } from "@/components/seasonal-signup";
import { guideHead, type GuideFaq } from "@/lib/seo";
import { SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const FAQS: GuideFaq[] = [
  {
    q: "When is the Christmas season in 2026-2027?",
    a: "In the United States the Christmas season begins with the Vigil Mass on the evening of Thursday, December 24, 2026, and ends on Sunday, January 10, 2027, the Baptism of the Lord. Ordinary Time begins the next day.",
  },
  {
    q: "When is Epiphany in 2027?",
    a: "In the United States Epiphany is celebrated on Sunday, January 3, 2027. The traditional date is January 6, which falls on a Wednesday this year and is a Christmas weekday in the U.S. calendar.",
  },
  {
    q: "Is there fasting or abstinence required during Christmas?",
    a: "No. There is no required fast in the Christmas season. Christmas Day itself is a solemnity. In 2026 it falls on a Friday, so Friday abstinence is lifted (canon 1251). Friday penance returns after the season ends.",
  },
  {
    q: "Is Mary, Mother of God a holy day of obligation in 2027?",
    a: "Yes. The Solemnity of Mary, the Holy Mother of God, on Friday, January 1, 2027, is a holy day of obligation in the United States.",
  },
];

export const Route = createFileRoute("/christmas")({
  head: () =>
    guideHead({
      title: "Christmas Season 2026-2027: Dates, Epiphany, and Catholic Rules",
      description:
        "Christmas season 2026-2027 runs from December 24 to the Baptism of the Lord on January 10. Epiphany is January 3 in the U.S. Dates, holy days, and what the Church asks.",
      path: "/christmas",
      date: "2026-12-23",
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
      <p className="text-sm font-medium text-accent">A Catholic guide · Christmas 2026-2027</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
        Christmas Season 2026-2027: Dates, Epiphany, and Catholic Rules
      </h1>
      <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted italic">
        The Word became flesh and dwelt among us. — John 1:14
      </p>
      <p className="mt-6 text-base leading-relaxed text-fg/90">
        The Christmas season 2026-2027 begins with the Vigil Mass on the evening of <strong>Thursday, December 24</strong>, and ends on <strong>Sunday, January 10, 2027</strong>, the Baptism of the Lord. Below are the dates the Church keeps in the United States, what is asked, and a simple way a household can stay with the feast instead of rushing past it.
      </p>

      <GuideSection title="Christmas season 2026-2027 dates">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Christmas Eve:</strong> Thursday, December 24. The season begins with the Vigil Mass.
          </li>
          <li>
            <strong>Christmas Day:</strong> Friday, December 25. Solemnity and holy day of obligation. Friday abstinence is lifted.
          </li>
          <li>
            <strong>St. Stephen:</strong> Saturday, December 26. Feast.
          </li>
          <li>
            <strong>Holy Family:</strong> Sunday, December 27. Feast.
          </li>
          <li>
            <strong>Holy Innocents:</strong> Monday, December 28. Feast.
          </li>
          <li>
            <strong>Mary, Mother of God:</strong> Friday, January 1, 2027. Solemnity and holy day of obligation.
          </li>
          <li>
            <strong>Epiphany of the Lord:</strong> Sunday, January 3 (transferred in the U.S.). Traditional date is Wednesday, January 6.
          </li>
          <li>
            <strong>Baptism of the Lord:</strong> Sunday, January 10. The season ends with this feast. Ordinary Time begins Monday, January 11.
          </li>
        </ul>
      </GuideSection>

      <SeasonalSignup guide="christmas" />

      <GuideSection title="What the Church asks">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No required fast.</strong> The Christmas season is not penitential. The only obligatory fast days of the year remain Ash Wednesday and Good Friday.
          </li>
          <li>
            <strong>Holy days of obligation:</strong> Christmas Day and the Solemnity of Mary, Mother of God (January 1). Attend Mass.
          </li>
          <li>
            <strong>Friday abstinence:</strong> Christmas Day itself lifts it because it is a solemnity. After the season ends, ordinary Friday penance returns. Outside Lent a bishop-approved penance may replace abstinence from meat.
          </li>
          <li>
            <strong>The Eucharistic fast</strong> remains one hour before Holy Communion.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="Keeping the season at home">
        <p>
          The twelve days traditionally run to Epiphany. The liturgical season continues a little longer. A household can mark the days without inventing new rules.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Leave the nativity and the lights up until the Baptism of the Lord, or at least through Epiphany.</li>
          <li>On Epiphany Sunday, bless the house if your parish provides the chalk, or simply gather at the crib and pray.</li>
          <li>Keep one meal each day of the octave simpler than the Christmas dinner, so the feast does not become ordinary by January 2.</li>
          <li>Pray for the dead on December 26 and 28, the days of Stephen and the Innocents.</li>
          <li>Go to Mass on January 1. It is easy to miss after New Year’s Eve.</li>
        </ul>
        <p className="text-sm text-muted">
          None of this is required. It is a way of staying with the mystery a few days longer than the culture does.
        </p>
      </GuideSection>

      <GuideSection title="Common questions">
        <GuideFaqList faqs={FAQS} />
      </GuideSection>

      <div className="mt-10">
        <p className="text-base leading-relaxed text-fg/90">
          Ember is a short Sunday letter: one fast, one food, and one prayer for the week ahead. It keeps the season with you.
        </p>
        <SeasonalSignup guide="christmas" />
      </div>

      <div className="mt-10 border-t border-border pt-8 text-sm leading-relaxed text-muted">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Further reading</p>
        <ul className="mt-3 space-y-2">
          <li>
            <Link to="/advent" className={linkClass}>
              How to fast in Advent
            </Link>
          </li>
          <li>
            <Link to="/lent" className={linkClass}>
              Lent 2027: Catholic fasting rules and dates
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
          If the Christmas budget is what crowds out the season, the sister site{" "}
          <a href={sisterHref} className={linkClass} target="_blank" rel="noopener noreferrer">
            {SISTER.name}
          </a>{" "}
          has calculators and writing for that side of the house.
        </p>
      </div>
    </main>
  );
}
