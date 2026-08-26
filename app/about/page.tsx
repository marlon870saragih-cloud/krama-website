import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tentang KRAMA",
  description:
    "Kenali KRAMA, studio teknologi digital Indonesia yang membangun website, aplikasi bisnis dan solusi berbasis AI.",
  path: "/about",
});

export default function AboutPage() {
  return <ScreenStage />;
}
