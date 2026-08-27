/**
 * The one place that talks to Google Analytics.
 *
 * Everything here is a no-op unless a real Measurement ID is configured, so
 * the site behaves identically with analytics absent, blocked, or misspelt —
 * development needs no ID, and an ad blocker is not a failure.
 *
 * Nothing that describes a *person* may be sent. Parameters describe the
 * interface and the context: which CTA, which page, which project. Never the
 * phone number, never the WhatsApp message, never anything typed by a visitor.
 */

const RAW_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";

/** GA4 measurement IDs always look like `G-XXXXXXXXXX`. */
export const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/i.test(RAW_ID) ? RAW_ID : "";

export const analyticsEnabled = GA_MEASUREMENT_ID !== "";

/**
 * The events KRAMA measures, as a closed set. A typo becomes a compile error
 * rather than a metric that silently never arrives.
 *
 *   project_start    the primary CTA — strong project intent
 *   whatsapp_click   any other WhatsApp link
 *   phone_click      a tel: link
 *   portfolio_click  opening a real project
 *   map_click        the outbound Maps link, never the embed loading itself
 *   language_change  the ID/EN switch
 *   origin_skip      someone chose to skip the opening
 *   origin_complete  the opening ran its course — engagement, not conversion
 *
 * The three `seo_*` events belong to the Samarinda landing pages. They are
 * separate from the events above rather than folded into them because the
 * question they answer is different: not "did anyone contact us" but "did
 * the page that search sent them to do its job". Mixing the two would make
 * the brand site and the landing pages indistinguishable in the report.
 *
 *   seo_service_cta_click  a call to action on a landing page
 *   seo_portfolio_click    a project opened from a landing page
 *   seo_contact_click      a landing page visitor reaching for contact
 */
export type AnalyticsEvent =
  | "project_start"
  | "whatsapp_click"
  | "phone_click"
  | "portfolio_click"
  | "map_click"
  | "language_change"
  | "origin_skip"
  | "origin_complete"
  | "seo_service_cta_click"
  | "seo_portfolio_click"
  | "seo_contact_click";

/**
 * Which landing page an `seo_*` event came from. Sent as `service`, and
 * closed to these three so a fourth page cannot quietly invent a value the
 * report does not know how to group.
 */
export type LandingService = "website" | "application" | "ai";

/** Where on a landing page a call to action sat. */
export type CtaLocation = "hero" | "sticky" | "section" | "faq" | "final";

/** What the visitor was sent to. */
export type DestinationType = "whatsapp" | "phone" | "internal" | "external";

/** Where in the interface an interaction happened. */
export type EventSource =
  | "navbar"
  | "hero"
  | "process"
  | "contact"
  | "ai"
  | "ai_detail"
  | "work";

type ParamValue = string | number | boolean;
export type EventParams = Record<string, ParamValue | undefined>;

type DataLayerWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * gtag.js drains `window.dataLayer` when it finishes loading, so a call made
 * before the script arrives is queued rather than lost. Creating the array
 * here — rather than assuming the inline snippet ran first — is what makes
 * that ordering safe.
 */
function push(...args: unknown[]): void {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  if (typeof w.gtag === "function") {
    w.gtag(...args);
    return;
  }
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push(args);
}

/** Drops keys with no value so GA never receives `undefined`. */
function clean(params?: EventParams): Record<string, ParamValue> {
  const out: Record<string, ParamValue> = {};
  if (!params) return out;
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") out[k] = v;
  }
  return out;
}

export function trackEvent(name: AnalyticsEvent, params?: EventParams): void {
  if (!analyticsEnabled) return;
  push("event", name, clean(params));
}

/**
 * Sent by hand for every screen, including the first.
 *
 * The GA config deliberately sets `send_page_view: false`: navigation here is
 * client-side, so the automatic pageview would fire once at load and never
 * again — and leaving it on would double-count the landing screen against
 * this call.
 */
export function trackPageView(path: string): void {
  if (!analyticsEnabled) return;
  push("event", "page_view", {
    page_path: path,
    page_location: `https://kramain.com${path === "/" ? "" : path}`,
  });
}
