import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Cara Kami Bekerja",
  description:
    "Bagaimana KRAMA membawa sebuah ide dari pemahaman masalah, perancangan, pembangunan hingga production.",
  path: "/process",
});

export default function ProcessPage() {
  return <ScreenStage />;
}
