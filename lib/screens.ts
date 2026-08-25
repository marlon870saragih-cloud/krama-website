export const SCREEN_IDS = ["home", "work", "services", "ai", "contact"] as const;

export type ScreenId = (typeof SCREEN_IDS)[number];

export const screenPathMap: Record<ScreenId, string> = {
  home: "/",
  work: "/work",
  services: "/services",
  ai: "/ai",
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
