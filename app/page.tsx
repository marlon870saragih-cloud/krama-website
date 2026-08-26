import { ScreenStage } from "@/components/experience/ScreenStage";

/**
 * Every route under Phase 2 renders the same `<ScreenStage />` — it derives
 * which screen is active from the current URL (see `ScreenNavProvider`), so
 * the visible output is identical regardless of which page.tsx rendered it.
 * This file's only job is to exist as the "/" route and carry its metadata.
 */
export default function HomePage() {
  return (
    <>
      {/*
        The stage is this page's largest paint and lives in CSS, which the
        browser only discovers after the stylesheet — preloading it is what
        keeps THE ORIGIN from starting on an empty frame.

        It belongs here rather than in the root layout: from there it applied
        to every route, and /process, /contact and the rest each fetched
        304KB they never paint.
      */}
      <link
        rel="preload"
        as="image"
        href="/images/krama-origin-hero.webp"
        fetchPriority="high"
      />
      <ScreenStage />
    </>
  );
}
