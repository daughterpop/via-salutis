import { SubscribeForm, type SubscribeCopy } from "@/components/subscribe-form";

/**
 * Inline signup blocks for the seasonal guides. Same Kit form (10211477) and
 * same subscribe() call as the main signup card; only the wording changes.
 *
 * The only printable that exists is the Advent plan, so only /advent offers it.
 * The other guides offer the Sunday Ember letter and a short note before the
 * Ember weeks and before Lent.
 */
export type SeasonalGuide = "advent" | "christmas" | "lent" | "ember-days" | "fasting";

const SUNDAY = "Ember comes each Sunday: one fast, one food, and one prayer for the week.";

const COPY: Record<SeasonalGuide, SubscribeCopy> = {
  advent: {
    eyebrow: "Free printable",
    title: "The Advent plan for your household",
    blurb: `Get the two-page printable plan for Advent 2026, week by week to Christmas Eve. ${SUNDAY} It carries on through the Ember weeks and into Lent.`,
    button: "Send me the plan",
  },
  christmas: {
    eyebrow: "Ember · Sundays",
    title: "The Sunday letter, through Christmas Time",
    blurb: `${SUNDAY} Sign up, and it will be there each Sunday through the Christmas season and into the weeks before Lent.`,
    button: "Send me the Sunday letter",
    successNote: "Confirm your address and the Sunday letter is yours.",
  },
  lent: {
    eyebrow: "Ember · Sundays",
    title: "The Sunday letter, through Lent",
    blurb: `${SUNDAY} Sign up, and it will be there each Sunday in the weeks before Ash Wednesday and through Lent.`,
    button: "Send me the Sunday letter",
    successNote: "Confirm your address and the Sunday letter is yours.",
  },
  "ember-days": {
    eyebrow: "Ember · Sundays",
    title: "Remember the Ember weeks",
    blurb: `The Ember days come four times a year and are easy to miss. ${SUNDAY} Sign up, and it will be there each Sunday in the weeks before each Ember week and before Lent.`,
    button: "Send me the Sunday letter",
    successNote: "Confirm your address and the Sunday letter is yours.",
  },
  fasting: {
    eyebrow: "Ember · Sundays",
    title: "Keep the days as they come",
    blurb: `The calendar shows what today asks; the Sunday letter carries it into the week. ${SUNDAY} Sign up, and it will be there each Sunday in the weeks before the Ember days and before Lent.`,
    button: "Send me the Sunday letter",
    successNote: "Confirm your address and the Sunday letter is yours.",
  },
};

export function SeasonalSignup({ guide }: { guide: SeasonalGuide }) {
  return <SubscribeForm copy={COPY[guide]} compact />;
}
