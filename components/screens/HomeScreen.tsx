import { Hero } from "@/components/hero/Hero";
import { HeroBackdrop } from "@/components/hero/HeroBackdrop";
import { SiteFooter } from "@/components/layout/SiteFooter";

/**
 * The backdrop sits here rather than inside `<Hero>` for one reason: THE
 * ORIGIN paints the same image across the whole viewport, and the hero
 * section is shorter than that — it is `flex-1` above the footer, so its box
 * was the viewport minus the footer. Two different boxes meant `cover`
 * resolved to two different crops, and the picture visibly jumped the instant
 * the opening handed over. `.screen-scroll` is exactly one viewport tall, so
 * anchoring the plate here makes the two boxes identical.
 */
export function HomeScreen() {
  return (
    <div className="screen-scroll relative">
      <HeroBackdrop />
      <div className="relative flex min-h-full flex-col">
        <Hero />
        <SiteFooter />
      </div>
    </div>
  );
}
