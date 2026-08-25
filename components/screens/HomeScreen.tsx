import { Hero } from "@/components/hero/Hero";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function HomeScreen() {
  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <Hero />
        <SiteFooter />
      </div>
    </div>
  );
}
