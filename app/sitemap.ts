import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { SCREEN_IDS, screenPath } from "@/lib/screens";
import { LANDING_IDS, landingPath } from "@/lib/landing";

/**
 * Generated from the two registries the site actually navigates by — the
 * screens the navbar uses and the Samarinda landing pages — so a new route
 * shows up here automatically instead of being forgotten.
 *
 * The landing pages sit at 0.9: below the homepage, above the brand screens.
 * They are the pages built to answer a search, and priority is the one place
 * in this file where that difference can be stated.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const screens = SCREEN_IDS.map((id) => {
    const path = screenPath(id);
    return {
      // Root emitted without a trailing slash, matching the canonical
      // URL Next.js normalises `alternates.canonical: "/"` to.
      url: `${site.url}${path === "/" ? "" : path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: id === "home" ? 1 : 0.8,
    };
  });

  const landings = LANDING_IDS.map((id) => ({
    url: `${site.url}${landingPath(id)}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...screens, ...landings];
}
