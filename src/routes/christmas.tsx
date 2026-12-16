import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideFaqList, GuideSection, linkClass } from "@/components/guide";
import { SeasonalSignup } from "@/components/seasonal-signup";
import { guideHead, type GuideFaq } from "@/lib/seo";
import { SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const FAQS: GuideFaq[] = [
  {
    q: "When is Christmas Time in 2026–2027?",
    a: "Christmas Time begins with First Vespers on the evening of Thursday, December 24, 2026, and ends on the Feast of the Baptism of the Lord, Sunday, January 10, 2027.",
  },
  {
    q: "Is there a required fast in the Christmas season?",
    a: "No. In the Latin Church in the United States there is no obligatory fast day in Christmas Time. The only two fast days of the year are Ash Wednesday and Good Friday.",
  },
  {
    q: "When is Epiphany in 2027?",
    a: "Traditionally on Wednesday, January 6. In the United States the solemnity is transferred to the Sunday between January 2 and January 8, which in 2027 is Sunday, January 3.",
  },
  {
    q: "Does Christmas Day lift Friday abstinence in 2026?",
    a: "Yes. Christmas falls on a Friday in 2026. It is a solemnity, and solemnities lift the Friday abstinence (canon 1251). The same is true of the Solemnity of Mary, the Mother of God, on Friday, January 1, 2027.",
  },
];

export const Route = createFileRoute("/christmas")({
  head: () =>
    guideHead({
      title: "Christmas Season and Epiphany 2026–2027: Catholic dates and rules",
      description:
        "Christmas Time runs from December 25, 2026, to the Baptism of the Lord on January 10, 2027. Epiphany in the U.S. is January 3. What the Church asks, what is traditional, and how a household can keep the season.",
      path: "/christmas",
      date: "2026-12-16",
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
      <p className="text-sm font-medium text-accent">A Catholic guide · Christmas 2026–2027</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
        Christmas season and Epiphany
      </h1>
      <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted italic">
        The Word became flesh and dwelt among us. — John 1:14
      </p>
      <p className="mt-6 text-base leading-relaxed text-fg/90">
        Christmas Time 2026–2027 begins on the evening of <strong>Thursday, December 24</strong>, and ends on the Feast of the Baptism of the Lord, <strong>Sunday, January 10, 2027</strong>. The Church in the United States sets no fast for these weeks. Below is what is required, what is traditional, and a plain way a household can keep the feast and the days that follow.
      </p>

      <GuideSection title="Key dates for Christmas Time 2026–2027">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Christmas Eve:</strong> Thursday, December 24. First Vespers of Christmas.
          </li>
          <li>
            <strong>The Nativity of the Lord:</strong> Friday, December 25. Holy day of obligation. Solemnity, so no Friday abstinence.
          </li>
          <li>
            <strong>St. Stephen:</strong> Saturday, December 26.
          </li>
          <li>
            <strong>The Holy Family:</strong> Sunday, December 27 (the Sunday within the Octave).
          </li>
          <li>
            <strong>Mary, the Mother of God:</strong> Friday, January 1, 2027. Holy day of obligation. Solemnity, so no abstinence.
          </li>
          <li>
            <strong>The Epiphany of the Lord:</strong> Sunday, January 3, 2027, in the United States (traditionally January 6).
          </li>
          <li>
            <strong>The Baptism of the Lord:</strong> Sunday, January 10, 2027. Christmas Time ends.
          </li>
        </ul>
        <p>
          The next Friday after the solemnities is January 8. Abstinence from meat (or, outside Lent, another act of penance approved by the U.S. bishops) still applies for those 14 and older.
        </p>
      </GuideSection>

      <SeasonalSignup guide="christmas" />

      <GuideSection title="What the Church asks">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No required fast.</strong> There is no obligatory fast day in Christmas Time for Latin Catholics in the U.S. The only two fast days of the year are Ash Wednesday and Good Friday.
          </li>
          <li>
            <strong>Holy days of obligation:</strong> Christmas Day and the Solemnity of Mary, the Mother of God.
          </li>
          <li>
            <strong>Fridays still count, except on solemnities.</strong> Christmas and January 1 fall on Fridays this year and lift the abstinence. The ordinary Friday rule returns on January 8.
          </li>
          <li>
            <strong>The Eucharistic fast</strong> remains one hour before Holy Communion.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="What is traditional and optional">
        <p>
          Many households keep the Twelve Days from Christmas to Epiphany (or to the eve of the traditional date), leave the tree and lights up through the Baptism of the Lord, and mark the door with chalk on Epiphany with the year and the initials of the Magi. None of this binds. All of it is open to anyone who wants to linger with the feast.
        </p>
        <p>
          The traditional{" "}
          <Link to="/ember-days" className={linkClass}>
            Ember days
          </Link>{" "}
          of Advent have already passed. The next set falls in Lent.
        </p>
      </GuideSection>

      <GuideSection title="A plain household plan">
        <p>
          Children do not fast and are not bound to abstinence until 14. The season is a time of feast. Give them the days of the Octave and the Epiphany as concrete joys they can keep and remember.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Go to Mass on Christmas and on January 1.
          </li>
          <li>Keep the ordinary Friday on January 8 meatless, or choose another small penance.
          </li>
          <li>Mark Epiphany with a simple blessing of the house if the family wishes.
          </li>
          <li>Leave one Christmas custom in place until the Baptism of the Lord.
          </li>
          <li>Make a good confession in the days after Christmas if you can.
          </li>
        </ul>
        <p className="text-sm text-muted">
          If food or the table has become a struggle, leave extra practices aside and talk to a priest and a doctor. This is a rule of prayer, not medical advice.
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
