import { createFileRoute, Link } from "@tanstack/react-router";
import { GuideFaqList, GuideSection, linkClass } from "@/components/guide";
import { SeasonalSignup } from "@/components/seasonal-signup";
import { goPath } from "@/lib/referral-go";
import { guideHead, type GuideFaq } from "@/lib/seo";
import { SISTER } from "@/lib/site";
import { withUtm } from "@/lib/utm";

const FAQS: GuideFaq[] = [
  {
    q: "When is Lent in 2027?",
    a: "Lent 2027 begins on Ash Wednesday, February 10, and ends on the evening of Holy Thursday, March 25, with the Mass of the Lord’s Supper. Easter Sunday is March 28.",
  },
  {
    q: "What fasting is required in Lent?",
    a: "In the Latin Church in the United States, Catholics ages 18 to 59 fast on Ash Wednesday (February 10) and Good Friday (March 26): one full meal and two smaller meals that together do not equal it. Those 14 and older abstain from meat on those days and on every Friday of Lent.",
  },
  {
    q: "Is there abstinence on the Friday of St. Joseph in 2027?",
    a: "No. March 19 is the Solemnity of St. Joseph, and solemnities lift the Friday abstinence (canon 1251).",
  },
  {
    q: "Do children have to fast in Lent?",
    a: "No. Children under 14 are not bound to abstinence, and no one under 18 is bound to fast. Parents are still asked to form them in the sense of penance.",
  },
  {
    q: "When does Lent end in 2027?",
    a: "Lent 2027 ends on the evening of Holy Thursday, March 25, when the Mass of the Lord’s Supper begins the Easter Triduum. Lent does not end on Easter Sunday. The Triduum runs from that Mass through Evening Prayer on Easter Sunday, March 28.",
  },
  {
    q: "Do Sundays count in Lent?",
    a: "The Sundays of Lent are part of the season, but they are not counted in the forty days, and they are not days of fast or abstinence. A penance chosen for the whole of Lent is a personal practice, and whether to keep it on Sundays is left to one’s own conscience.",
  },
  {
    q: "What does one full meal and two smaller meals mean?",
    a: "On Ash Wednesday and Good Friday, those bound to fast may eat one full meal. Two smaller meals, enough to keep up strength, may be taken as well, but together they should not equal a second full meal. Solid food is not taken between meals. Liquids are allowed.",
  },
  {
    q: "Are fish, eggs, broth, or dairy allowed on abstinence days?",
    a: "Yes. Abstinence is from meat, meaning the flesh of land animals and birds, including chicken. Fish and other seafood are permitted, and so are eggs, milk, butter, and cheese. Meat broth, gravy, and sauces made with meat are not forbidden by the law of abstinence.",
  },
  {
    q: "What ages are bound to fast and abstain?",
    a: "In the Latin Church in the United States, fasting binds Catholics from age 18 until the beginning of their 60th year, on Ash Wednesday and Good Friday. Abstinence from meat binds from age 14, on those two days and on the Fridays of Lent. The sick, and those who are pregnant or nursing, are excused from the fast.",
  },
];

export const Route = createFileRoute("/lent")({
  head: () =>
    guideHead({
      title: "Lent 2027 Dates, Catholic Fasting Rules & Household Plan",
      description:
        "Lent 2027 dates: Ash Wednesday February 10, Good Friday March 26, Easter March 28. Catholic fasting and abstinence rules for the U.S., and a plain household plan.",
      path: "/lent",
      date: "2026-12-29",
      faqs: FAQS,
    }),
  component: LentPage,
});

function LentPage() {
  const sisterHref = withUtm(SISTER.href, {
    source: "viasalutis",
    medium: "referral",
    campaign: "lent",
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-12">
      <p className="text-sm font-medium text-accent">A Catholic guide · Lent 2027</p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-tight text-fg sm:text-4xl">
        Lent 2027 Dates, Catholic Fasting Rules &amp; Household Plan
      </h1>
      <p className="mt-4 border-l-2 border-gold pl-4 text-sm leading-relaxed text-muted italic">
        Return to me with your whole heart. — Joel 2:12
      </p>
      <p className="mt-6 text-base leading-relaxed text-fg/90">
        Lent 2027 begins on <strong>Ash Wednesday, February 10</strong>, and ends on the evening of{" "}
        <strong>Holy Thursday, March 25</strong>, when the Mass of the Lord’s Supper begins the Easter Triduum. Easter
        Sunday is <strong>March 28</strong>. In the United States, Catholics ages 18 to 59 fast on Ash Wednesday and Good
        Friday (<strong>March 26</strong>), and those 14 and older abstain from meat on those two days and on the Fridays
        of Lent. Below is what the Church asks, what is traditional and optional, and a simple way a household can keep
        the season.
      </p>

      <GuideSection title="Lent 2027 dates">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Ash Wednesday:</strong> February 10. Fast and abstinence for those bound.
          </li>
          <li>
            <strong>First Sunday of Lent:</strong> February 14.
          </li>
          <li>
            <strong>Fridays of Lent:</strong> February 12, 19, 26; March 5, 12, and 26 (Good Friday). Abstinence from meat. March 19 is the Solemnity of St. Joseph, so abstinence is lifted.
          </li>
          <li>
            <strong>Palm Sunday:</strong> March 21.
          </li>
          <li>
            <strong>Holy Thursday:</strong> March 25. Lent ends with the evening Mass of the Lord’s Supper.
          </li>
          <li>
            <strong>Good Friday:</strong> March 26. Fast and abstinence.
          </li>
          <li>
            <strong>Holy Saturday:</strong> March 27. The Easter Vigil is celebrated after nightfall.
          </li>
          <li>
            <strong>Easter Sunday:</strong> March 28.
          </li>
        </ul>
        <p>
          The traditional{" "}
          <Link to="/ember-days" className={linkClass}>
            Ember days
          </Link>{" "}
          of Lent fall on Wednesday, February 17; Friday, February 19; and Saturday, February 20. They are voluntary in the United States.
        </p>
      </GuideSection>

      <SeasonalSignup guide="lent" />

      <GuideSection title="Catholic fasting and abstinence rules for Lent">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Fast days:</strong> Ash Wednesday and Good Friday only. Catholics ages 18 to 59 in ordinary health take one full meal and two smaller meals that together do not equal the full meal. Solid food is not taken between meals; liquids are allowed.
          </li>
          <li>
            <strong>Abstinence:</strong> From meat on Ash Wednesday, Good Friday, and every Friday of Lent for those 14 and older. In Lent there is no substitute penance for Friday abstinence.
          </li>
          <li>
            <strong>Outside Lent</strong>, the U.S. bishops permit another act of penance in place of Friday abstinence. That permission does not apply during Lent.
          </li>
          <li>
            <strong>The Eucharistic fast</strong> remains one hour before Holy Communion.
          </li>
          <li>
            Those 60 and older are not bound to fast. The sick, those who are pregnant or nursing, and anyone for whom food is already a difficulty are excused, and a pastor can dispense for a just reason.
          </li>
        </ul>
      </GuideSection>

      <GuideSection title="What is traditional and optional">
        <p>
          Many households keep more than the minimum: a meatless meal on other days, a fast on one weekday, the Ember days, the Stations of the Cross, or a simple alms. None of these is required. A small penance kept to Easter is worth more than a large one abandoned in the second week.
        </p>
        <p>
          Sundays are never fast days. The season is penitential, but it is also ordered to the joy of Easter.
        </p>
      </GuideSection>

      <GuideSection title="A household plan for Lent 2027">
        <p>
          Children do not fast and are not bound to abstinence until 14. Give them small, concrete sacrifices they can keep and end gladly at Easter. Never take a meal from a child.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Keep the required days without exception for those bound.</li>
          <li>Choose one additional weekday for a voluntary fast, if health allows.</li>
          <li>Put the money saved from meat or treats into an alms jar for the poor or the parish.</li>
          <li>Pray the Stations once a week, or simply say a short prayer for the dead each evening.</li>
          <li>Make a good confession before Easter.</li>
        </ul>
        <p className="text-sm text-muted">
          If fasting has become a way to punish the body, or food is already a struggle, leave the fast aside and talk to a priest and a doctor. This is a rule of prayer, not medical advice.
        </p>
      </GuideSection>

      <GuideSection title="Common questions">
        <GuideFaqList faqs={FAQS} />
      </GuideSection>

      <div className="mt-10">
        <p className="text-base leading-relaxed text-fg/90">
          Ember is a short Sunday letter: one fast, one food, and one prayer for the week ahead. It keeps the season with you.
        </p>
        <SeasonalSignup guide="lent" />
      </div>

      <section className="mt-10 rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-display text-xl font-semibold text-fg">Household staples &amp; tools</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          For meatless Fridays and the ordinary mornings of Lent,{" "}
          <Link to="/shop" className={linkClass}>
            the cellar
          </Link>{" "}
          lists what this house actually uses: pantry staples from{" "}
          <a href={goPath("thrive-market")} className={linkClass} rel="sponsored nofollow noopener">
            Thrive Market
          </a>
          , prayer books and sacramentals from{" "}
          <a href={goPath("catholic-company")} className={linkClass} rel="sponsored nofollow noopener">
            The Catholic Company
          </a>
          , and Bulletproof coffee. Nothing there replaces the fast.
        </p>
        <p className="mt-3 text-xs leading-relaxed text-muted">
          Some links are affiliate referrals. If you use them, Via Salutis may earn a commission at no extra cost to you.
        </p>
      </section>

      <div className="mt-10 border-t border-border pt-8 text-sm leading-relaxed text-muted">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Further reading</p>
        <ul className="mt-3 space-y-2">
          <li>
            <Link to="/christmas" className={linkClass}>
              Christmas season and Epiphany 2027
            </Link>
          </li>
          <li>
            <Link to="/fasting" className={linkClass}>
              The fasting calendar, day by day
            </Link>
          </li>
          <li>
            <Link to="/ember-days" className={linkClass}>
              Ember Days 2026–2027: dates and rules
            </Link>
          </li>
          <li>
            <Link to="/advent" className={linkClass}>
              How to fast in Advent
            </Link>
          </li>
          <li>
            <Link to="/essays/$slug" params={{ slug: "fasting-is-not-keto" }} className={linkClass}>
              Fasting is not keto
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
