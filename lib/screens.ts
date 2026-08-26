/**
 * Order follows the Phase 2 information architecture: the visitor moves from
 * what we made, to what we offer, to who we are, and only then to contact.
 * Sitemap priority and the footer both read from this order.
 */
export const SCREEN_IDS = ["home", "work", "services", "ai", "about", "process", "contact"] as const;

export type ScreenId = (typeof SCREEN_IDS)[number];

export const screenPathMap: Record<ScreenId, string> = {
  home: "/",
  work: "/work",
  services: "/services",
  ai: "/ai",
  about: "/about",
  process: "/process",
  contact: "/contact",
};

export function screenPath(id: ScreenId): string {
  return screenPathMap[id];
}

export function screenFromPath(pathname: string): ScreenId {
  const entry = (Object.entries(screenPathMap) as [ScreenId, string][]).find(
    ([, path]) => path === pathname,
  );
  return entry?.[0] ?? "home";
}
