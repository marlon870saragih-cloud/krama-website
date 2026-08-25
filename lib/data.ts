/**
 * Structured, locale-independent data. Copy (titles, descriptions) lives in
 * `locales/*.json` keyed by these ids — components look up `id` in the
 * active translation rather than hardcoding text here.
 */

export type Project = {
  id: string;
  name: string;
  url: string;
  /**
   * Screenshot of the live site, 16:9, at `public/portfolio/<id>.webp`.
   * Omit it and the Work card falls back to a neutral "preview coming soon"
   * frame — nothing else needs changing.
   */
  image?: string;
  /**
   * "live"       — shipped and reachable at `url`
   * "in-progress" — real project, site not public yet (card renders, no link)
   */
  status: "live" | "in-progress";
};

/**
 * Real, shipped projects only — see PRD §34 "Do not invent".
 *
 * To add a project: append an entry here, drop a 16:9 screenshot at
 * `public/portfolio/<id>.webp`, and add its `category` + `description` under
 * `work.projects.<id>` in BOTH `locales/id.json` and `locales/en.json`.
 * The Work screen's responsive grid (3 per chapter on desktop, 2 on tablet,
 * 1 on mobile) and its pagination adapt automatically — no layout edits.
 */
export const projects: Project[] = [
  {
    id: "tribuana-agency",
    name: "Tribuana Agency",
    url: "https://tribuanagency.com",
    image: "/portfolio/tribuana-agency.webp",
    status: "live",
  },
  {
    id: "maritim-suite",
    name: "Maritim Suite",
    url: "https://maritim.tribuanagency.com",
    image: "/portfolio/maritim-suite.webp",
    status: "live",
  },
  {
    id: "salindia",
    name: "Salindia",
    url: "https://salindia.app",
    image: "/portfolio/salindia.webp",
    status: "live",
  },
];

export const serviceIds = ["website", "application", "ai", "agentic"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const aiUseCaseIds = [
  "customerService",
  "sales",
  "document",
  "reporting",
  "operations",
  "knowledge",
  "whatsapp",
  "custom",
] as const;
export type AiUseCaseId = (typeof aiUseCaseIds)[number];
