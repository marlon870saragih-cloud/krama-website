import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Karya Terpilih",
  description: "Produk dan sistem digital yang telah dibangun KRAMA — dari website korporat hingga platform operasional.",
  path: "/work",
});

export default function WorkPage() {
  return <ScreenStage />;
}
