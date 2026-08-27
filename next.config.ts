import type { NextConfig } from "next";

/**
 * Headers every response carries. Deliberately conservative — Phase 4 is a
 * hardening pass, not a security redesign, and a header that breaks the site
 * is worse than a header that is missing.
 *
 * Not here, and on purpose:
 *
 *   Content-Security-Policy
 *     THE ORIGIN, the fonts, the Maps embed and gtag.js would all need to be
 *     enumerated, and a mistake shows up as a blank stage rather than an
 *     error. It belongs in its own phase, behind a report-only run first.
 *
 *   Strict-Transport-Security
 *     HSTS tells browsers to refuse http:// for months. On 25 August 2026
 *     https://kramain.com went down while http:// still worked (see
 *     deploy/README.md) — with HSTS in force that outage would have been a
 *     total blackout with no fallback and no quick undo. Worth adding once
 *     the 443 vhost has proven stable, not on go-live day.
 */
const securityHeaders = [
  // Stops a browser from re-interpreting a response as a type we did not send.
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Nobody needs to frame this site; clickjacking gets nothing to work with.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Send the full URL to ourselves, origin-only to anyone else.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // The site asks for none of these — say so, for the page and its iframes.
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
];

const nextConfig: NextConfig = {
  // Keeps the dev overlay out of hero screenshots; no effect on production.
  devIndicators: false,

  // `X-Powered-By: Next.js` names the framework and version family to anyone
  // running a scanner. It buys the visitor nothing.
  poweredByHeader: false,

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
