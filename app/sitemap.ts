import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { SCREEN_IDS, screenPath } from "@/lib/screens";

/**
 * Generated from the same screen registry the navbar uses, so a new screen
 * shows up here automatically instead of being forgotten.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return SCREEN_IDS.map((id) => {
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
}
