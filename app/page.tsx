import { ScreenStage } from "@/components/experience/ScreenStage";

/**
 * Every route under Phase 2 renders the same `<ScreenStage />` — it derives
 * which screen is active from the current URL (see `ScreenNavProvider`), so
 * the visible output is identical regardless of which page.tsx rendered it.
 * This file's only job is to exist as the "/" route and carry its metadata.
 */
export default function HomePage() {
  return <ScreenStage />;
}
