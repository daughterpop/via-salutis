import { submitForm } from "@/lib/formsubmit";

/**
 * Kit (ConvertKit) form for the Ember list. Replace "PENDING" with the numeric
 * form ID from Kit (Grow → Landing Pages & Forms → the form → Embed shows it in
 * the action URL: https://app.kit.com/forms/<FORM_ID>/subscriptions).
 * While it is "PENDING", signups keep going to FormSubmit so nothing breaks.
 */
export const KIT_FORM_ID: string = "10211477";

export const kitEnabled = () => KIT_FORM_ID !== "PENDING" && /^\d+$/.test(KIT_FORM_ID);

/**
 * The current signup incentive: a printable offered on the site itself, with a
 * download link shown once the signup is sent. Kit's incentive email is set in
 * Kit and is not controlled here, so the copy never promises what that email
 * contains.
 */
export const LEAD_MAGNET = {
  title: "A Lent Plan for the Household (2027)",
  blurb:
    "A free two-page printable: a week-by-week plan from Ash Wednesday, February 10, to Easter, March 28, with the fast and abstinence days, the optional Ember days, and small sacrifices for adults and children.",
  href: "/downloads/lent-household-plan-2027.pdf",
  downloadLabel: "Download the Lent 2027 household plan (PDF)",
} as const;

export type SubscribeResult = { status: "sent" } | { status: "guard"; url: string };

type KitResponse = {
  status?: string;
  url?: string;
  consent?: { enabled?: boolean; url?: string };
  errors?: { messages?: string[] };
};

const KIT_ORIGIN = "https://app.kit.com";

/** True when a postMessage came from Kit's guard page. */
export function isKitGuardMessage(e: MessageEvent, name: "ckjs:guard:confirmed" | "ckjs:guard:size") {
  return e.origin === KIT_ORIGIN && typeof e.data === "object" && e.data !== null && e.data.name === name;
}

/**
 * Subscribe an email to the Kit form. Posts form-encoded fields (no CORS
 * preflight). Kit may answer "quarantined" with a guard URL (a reCAPTCHA page);
 * the caller must show it, and the subscription only counts once the visitor
 * passes it. If the browser blocks reading the response, retry as no-cors and
 * treat the opaque response as sent; Kit de-duplicates subscribers.
 */
export async function subscribe(email: string, firstName?: string): Promise<SubscribeResult> {
  if (!kitEnabled()) {
    await submitForm({
      email,
      _subject: "New Via Salutis subscriber",
      _template: "table",
      _captcha: "false",
    });
    return { status: "sent" };
  }
  const url = `${KIT_ORIGIN}/forms/${KIT_FORM_ID}/subscriptions`;
  const body = new FormData();
  body.set("email_address", email);
  if (firstName) body.set("first_name", firstName);
  let response: Response;
  try {
    response = await fetch(url, { method: "POST", body, headers: { Accept: "application/json" } });
  } catch {
    await fetch(url, { method: "POST", body, mode: "no-cors" });
    return { status: "sent" };
  }
  if (!response.ok) throw new Error(`Kit returned ${response.status}`);
  const data = (await response.json().catch(() => ({}))) as KitResponse;
  if (data.status === "quarantined" && data.url?.startsWith(KIT_ORIGIN)) return { status: "guard", url: data.url };
  if (data.consent?.enabled && data.consent.url?.startsWith(KIT_ORIGIN)) return { status: "guard", url: data.consent.url };
  if (data.status && data.status !== "success") throw new Error(data.errors?.messages?.join(" ") || `Kit status ${data.status}`);
  return { status: "sent" };
}
