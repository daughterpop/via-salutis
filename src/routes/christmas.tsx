import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideFaqList, GuideSection, linkClass } from "@/components/guide";
import { SubscribeForm } from "@/components/subscribe-form";
import { guideHead, type GuideFaq } from "@/lib/seo";
import { SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const FAQS: GuideFaq[] = [
  {
    q: "When does the Christmas season end in 2026–2027?",
    a: "In the United States the Christmas season begins with the Vigil Mass on the evening of Thursday, December 24, 2026, and ends on Sunday, January 10, 2027, the Baptism of the Lord. Ordinary Time begins the next day.",
  },
  {
    q: "Is there a required fast during the Christmas season?",
    a: "No. The Latin Church in the United States requires fasting only on Ash Wednesday and Good Friday. The Christmas season is a time of celebration. Friday abstinence still applies on ordinary Fridays, but solemnities lift it.",
  },
  {
    q: "When is Epiphany in 2027 for Catholics in the United States?",
    a: "The traditional date is Wednesday, January 6. In the United States the solemnity is transferred to the Sunday between January 2 and January 8, which in 2027 is Sunday, January 3.",
  },
  {
    q: "Do Catholics have to go to Mass on Epiphany?",
    a: "In the United States Epiphany falls on a Sunday, so the Sunday obligation covers it. It is not an additional holy day of obligation. Christmas (December 25) and Mary, the Holy Mother of God (January 1) are holy days of obligation.",
  },
];

export const Route = createFileRoute("/christmas")({
  head: () =>
    guideHead({
      title: "Christmas Season and Epiphany 2026–2027: Catholic Dates",
      description:
        "Christmas begins December 24, 2026, and ends with the Baptism of the Lord on January 10, 2027. Epiphany in the U.S. is January 3. What the Church asks, what is traditional, and how a household keeps the feast.",
      path: "/christmas",
      date: "2026-12-09",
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
        The Christmas season begins with the Vigil Mass on the evening of <strong>Thursday, December 24, 2026</strong>,
        and ends on <strong>Sunday, January 10, 2027</strong>, the Baptism of the Lord. In the United States Epiphany is
        kept on <strong>Sunday, January 3</strong>. Below is what the Church asks in these days, what is traditional, and
        a simple way a household can keep the feast without turning it into another project.
      </p>

      <GuideSection title="Key dates for Christmas 2026–2027">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Christmas Eve:</strong> Thursday, December 24. The season begins with the Vigil Mass in the evening.
          </li>
          <li>
            <strong>Christmas Day:</strong> Friday, December 25. Holy day of obligation. Solemnity, so Friday abstinence is lifted.
          </li>
          <li>
            <strong>Holy Family:</strong> Sunday, December 27.
          </li>
          <li>
            <strong>Mary, the Holy Mother of God:</strong> Friday, January 1, 2027. Holy day of obligation. Solemnity, so abstinence is lifted.
          </li>
          <li>
            <strong>Epiphany of the Lord (United States):</strong> Sunday, January 3. Traditional date is Wednesday, January 6.
          </li>
          <li>
            <strong>Baptism of the Lord:</strong> Sunday, January 10. End of the Christmas season. Ordinary Time begins January 11.
          </li>
        </ul>
        <p>
          Friday, January 8, is an ordinary Friday of the season: abstinence from meat for those 14 and older, or, outside Lent, another act of penance approved by the U.S. bishops.
        </p>
      </GuideSection>

      <GuideSection title="What the Church asks">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>No required fast.</strong> The only obligatory fast days in the Latin Church in the United States are Ash Wednesday and Good Friday. The Christmas season carries none.
          </li>
          <li>
            <strong>Holy days of obligation:</strong> Christmas Day and the Solemnity of Mary, the Holy Mother of God. Attend Mass.
          </li>
          <li>
            <strong>Fridays:</strong> Abstinence from meat (or a substitute penance outside Lent) still applies on ordinary Fridays. Solemnities lift it, which covers December 25 and January 1 this year.
          </li>
          <li>
            <strong>The Eucharistic fast</strong> remains one hour before Holy Communion.
          </li>
        </ul>
        <p>
          Those who are sick, pregnant, nursing, or for whom food is already a difficulty are excused from any voluntary practices. The season is ordered to joy.
        </p>
      </GuideSection>

      <GuideSection title="What is traditional and optional">
        <p>
          Many households keep the Twelve Days from Christmas to Epiphany, leave the tree and crib up until the Baptism of the Lord, bless the home with chalk on Epiphany (20 + C + M + B + 27), and visit the manger. None of this binds. It is a way of letting the feast last longer than the presents.
        </p>
        <p>
          Voluntary penance is not forbidden, but it is not the point of these days. If a household has kept a quiet Advent, the Christmas season is the time to feast simply and pray with the readings.
        </p>
      </GuideSection>

      <GuideSection title="A plain household way">
        <ul className="list-disc space-y-2 pl-5">
          <li>Go to Mass on Christmas and on January 1. Sunday covers Epiphany.</li>
          <li>Keep the table ordinary and generous. Feast does not mean excess.</li>
          <li>Read one of the Christmas Gospels at supper, or simply say the Angelus.</li>
          <li>On Epiphany, mark the door if you wish, and pray for those who have not yet heard the name of Christ.</li>
          <li>Take the decorations down after January 10 if the house is ready. The Church is still celebrating until then.</li>
        </ul>
        <p className="text-sm text-muted">
          If the days after Christmas feel empty or the house is tired, leave the extra practices aside. The feast is already given. This is a rule of prayer, not medical advice.
        </p>
      </GuideSection>

      <GuideSection title="Common questions">
        <GuideFaqList faqs={FAQS} />
      </GuideSection>

      <div className="mt-10">
        <p className="text-base leading-relaxed text-fg/90">
          Ember is a short Sunday letter: one fast, one food, and one prayer for the week ahead. It keeps the season with you.
        </p>
        <SubscribeForm />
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
          If the household budget is what crowds out the season, the sister site{" "}
          <a href={sisterHref} className={linkClass} target="_blank" rel="noopener noreferrer">
            {SISTER.name}
          </a>{" "}
          has calculators and writing for that side of the house.
        </p>
      </div>
    </main>
  );
}
