import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Share card, referenced explicitly rather than through Next's
 * `opengraph-image` file convention: a nested route that declares its own
 * `openGraph` object replaces the parent's entirely, so the convention's
 * image silently disappeared from every page except "/".
 */
export const ogImage = {
  url: "/og/krama-og.jpg",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.descriptor}. Wayang kulit yang disorot cahaya di atas latar gelap.`,
} as const;

/**
 * Builds a route's metadata from one title/description pair so every page
 * gets a matching canonical, Open Graph and Twitter card without repeating
 * the same object on each route. Copy here is Indonesian because Indonesian
 * is the site's default locale — the ID/EN switch is a client-side
 * preference and cannot change statically generated metadata.
 */
export function pageMetadata({
  title,
  description,
  path,
  fullTitle,
}: {
  title: string;
  description: string;
  path: string;
  /** Overrides the "Page — KRAMA" pattern, for the homepage brand line. */
  fullTitle?: string;
}): Metadata {
  const resolvedTitle = fullTitle ?? `${title} — ${site.name}`;
  const url = `${site.url}${path === "/" ? "" : path}`;

  return {
    title: resolvedTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: resolvedTitle,
      description,
      locale: "id_ID",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
    },
  };
}
