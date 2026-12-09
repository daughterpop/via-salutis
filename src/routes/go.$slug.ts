import { createFileRoute } from "@tanstack/react-router";
import { GO_NAMES, goReferralBySlug } from "@/lib/referral-go";

/**
 * /go/<slug>: counted referral redirect.
 *
 * Why not a plain 302? Vercel Web Analytics is client-side: its script
 * (/_vercel/insights/script.js) runs in the browser and POSTs the pageview.
 * A server 302 never renders a document, so nothing would be counted. Instead
 * this route returns a small 200 HTML page that loads the analytics script
 * directly in <head> and only then navigates on to the partner URL. The
 * analytics POST uses fetch keepalive, so it survives the navigation.
 *
 * The page is noindex (meta + X-Robots-Tag), kept out of the sitemap, and
 * disallowed in robots.txt. Links to it carry rel="sponsored nofollow".
 */

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** JSON for an inline <script>, safe against </script> breakouts. */
function jsonForScript(value: string) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

function redirectPage(name: string, destination: string) {
  const safeName = escapeHtml(name);
  const safeDest = escapeHtml(destination);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<noscript><meta http-equiv="refresh" content="0;url=${safeDest}"></noscript>
<title>Continuing to ${safeName} · Via Salutis</title>
<script defer src="/_vercel/insights/script.js" data-sdkn="@vercel/analytics"></script>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f6f3ec;color:#1a1714;font-family:"Source Sans 3",system-ui,-apple-system,sans-serif;text-align:center}
  main{padding:2rem 1.25rem;max-width:28rem}
  p{line-height:1.6}
  .muted{color:#6b645a;font-size:.9rem}
  a{color:#8c3d32;font-weight:600}
</style>
</head>
<body>
<main>
  <p>Taking you to ${safeName}&hellip;</p>
  <p class="muted">If nothing happens, <a id="continue" href="${safeDest}" rel="sponsored nofollow noopener">continue to ${safeName}</a>.</p>
  <p class="muted">Affiliate referral link.</p>
</main>
<script>
(function () {
  var dest = ${jsonForScript(destination)};
  var done = false;
  function go() {
    if (done) return;
    done = true;
    window.location.replace(dest);
  }
  var s = document.querySelector('script[src*="/_vercel/insights/script.js"]');
  // Leave once the analytics script has run (it queues its pageview with
  // keepalive), with a short grace period; never wait more than 1.5 s.
  if (s) {
    s.addEventListener("load", function () { setTimeout(go, 300); });
    s.addEventListener("error", go);
  } else {
    setTimeout(go, 300);
  }
  setTimeout(go, 1500);
})();
</script>
</body>
</html>
`;
}

export const Route = createFileRoute("/go/$slug")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const referral = goReferralBySlug(params.slug);
        if (!referral) {
          return new Response("Not found", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" },
          });
        }
        const name = GO_NAMES[referral.id] ?? referral.id;
        return new Response(redirectPage(name, referral.href), {
          status: 200,
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
    },
  },
});
