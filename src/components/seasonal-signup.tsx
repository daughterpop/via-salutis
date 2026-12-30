import { SubscribeForm, type SubscribeCopy } from "@/components/subscribe-form";

/**
 * Inline signup blocks for the seasonal guides. Same Kit form (10211477) and
 * same subscribe() call as the main signup card; only the wording changes.
 *
 * Since Advent 2026 ended, every guide offers the printable Lent 2027 household
 * plan. The download link is shown on the page once the signup is sent.
 */
export type SeasonalGuide = "advent" | "christmas" | "lent" | "ember-days" | "fasting";

const SUNDAY = "Ember comes each Sunday: one fast, one food, and one prayer for the week.";
const PLAN = "Sign up, and the download link for the free two-page Lent 2027 household plan appears here.";
const PLAN_SUCCESS = "Check your email to confirm your address. Your Lent plan is ready to download below.";

const lentPlan = {
  eyebrow: "Free printable",
  title: "The Lent 2027 plan for your household",
  button: "Send me the plan",
  successNote: PLAN_SUCCESS,
};

const COPY: Record<SeasonalGuide, SubscribeCopy> = {
  advent: {
    ...lentPlan,
    blurb: `Advent is over. ${PLAN} ${SUNDAY}`,
  },
  christmas: {
    ...lentPlan,
    blurb: `The Christmas season ends on January 10. ${PLAN} ${SUNDAY}`,
  },
  lent: {
    ...lentPlan,
    blurb: `${PLAN} It lays out each week from Ash Wednesday, February 10, to Easter, with the fast and abstinence days and small sacrifices for adults and children. ${SUNDAY}`,
  },
  "ember-days": {
    ...lentPlan,
    title: "Remember the Ember weeks, and plan for Lent",
    blurb: `The Ember days of Lent fall on February 17, 19, and 20, 2027. ${PLAN} ${SUNDAY}`,
  },
  fasting: {
    ...lentPlan,
    title: "Keep the days as they come",
    blurb: `The calendar shows what today asks. ${PLAN} ${SUNDAY}`,
  },
};

export function SeasonalSignup({ guide }: { guide: SeasonalGuide }) {
  return <SubscribeForm copy={COPY[guide]} compact />;
}

