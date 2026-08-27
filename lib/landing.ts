/**
 * The Samarinda service landing pages.
 *
 * These are NOT screens. The one-screen stage in `lib/screens.ts` holds the
 * brand experience — one viewport, no page scroll, cross-fade between routes.
 * These pages exist to answer a search, which needs more words than one
 * viewport holds, so they scroll inside `.screen-scroll` instead and are
 * registered here, separately, so the two ideas never get confused.
 *
 * One page per search intent, deliberately. A second URL aimed at the same
 * intent ("jasa website samarinda" alongside "jasa pembuatan website
 * samarinda") would split the signal between two pages that both deserve to
 * rank, and neither would.
 */
export const LANDING_IDS = ["website", "application", "ai"] as const;

export type LandingId = (typeof LANDING_IDS)[number];

export const landingPathMap: Record<LandingId, string> = {
  website: "/jasa-pembuatan-website-samarinda",
  application: "/jasa-pembuatan-aplikasi-samarinda",
  ai: "/solusi-ai-samarinda",
};

export function landingPath(id: LandingId): string {
  return landingPathMap[id];
}

/** The other two landing pages, for the "lihat juga" links at the foot of each. */
export function otherLandings(id: LandingId): LandingId[] {
  return LANDING_IDS.filter((other) => other !== id);
}
