import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tentang KRAMA",
  description:
    "Kenali KRAMA, studio teknologi digital Indonesia yang membangun website, aplikasi bisnis dan solusi berbasis AI.",
  path: "/about",
  // Already carries the brand, so the usual "Page + KRAMA" suffix would repeat it.
  fullTitle: "Tentang KRAMA",
});

export default function AboutPage() {
  return <ScreenStage />;
}
