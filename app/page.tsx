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
        to every route, and /process, /contact and the rest each fetched a
        stage they never paint.

        Two links rather than one because the stylesheet hands phones a
        smaller cut of the same master. `media` makes the preload pick the
        same file the CSS will, so the right one arrives early and the other
        is never asked for.
      */}
      <link
        rel="preload"
        as="image"
        href="/images/krama-origin-hero-sm.webp"
        media="(max-width: 480px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/images/krama-origin-hero.webp"
        media="(min-width: 481px)"
        fetchPriority="high"
      />
      <ScreenStage />
    </>
  );
}
