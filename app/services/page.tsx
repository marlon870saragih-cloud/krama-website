import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Layanan",
  description: "Website, aplikasi bisnis, solusi AI, dan Agentic AI — empat kemampuan yang membawa ide menjadi sistem yang bekerja.",
  path: "/services",
});

export default function ServicesPage() {
  return <ScreenStage />;
}
