import { REFERRALS } from "@/lib/referrals";

/**
 * Internal redirect pages for the live referral links: /go/<slug>.
 * Each page is a tiny HTML document that loads Vercel Web Analytics (so the
 * visit is counted as a pageview of /go/<slug>) and then sends the visitor on
 * to the partner's exact referral URL. Counting is by path in Vercel Web
 * Analytics (aggregate_pageviews by path); no paid add-on is needed.
 *
 * Slugs match the referral ids in src/lib/referrals.ts. Destinations are read
 * from that file, so the referral codes stay in one place.
 */
export const GO_PREFIX = "/go/";

/** Live referrals that get a /go/<slug> page. */
export function goReferrals() {
  return REFERRALS.filter((r) => r.live);
}

export function goReferralBySlug(slug: string) {
  return goReferrals().find((r) => r.id === slug);
}

/** Path of the internal redirect page for a referral id. */
export function goPath(id: string) {
  return `${GO_PREFIX}${id}`;
}

/** Human name shown on the redirect page. */
export const GO_NAMES: Record<string, string> = {
  "catholic-company": "The Catholic Company",
  "thrive-market": "Thrive Market",
  oura: "Oura",
  transition: "Transition",
  "form-swim": "FORM",
  bulletproof: "Bulletproof",
};
