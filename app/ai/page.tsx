import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Agentic AI",
  description: "AI yang bekerja. KRAMA membantu menemukan proses bisnis mana yang berpotensi diubah menjadi workflow berbasis AI agent.",
  path: "/ai",
});

export default function AiPage() {
  return <ScreenStage />;
}
