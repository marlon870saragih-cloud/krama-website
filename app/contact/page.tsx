import type { Metadata } from "next";
import { ScreenStage } from "@/components/experience/ScreenStage";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Kontak",
  description: "Punya ide, masalah bisnis, atau proses yang ingin diperbaiki? Mari mulai dengan percakapan bersama KRAMA di Samarinda.",
  path: "/contact",
});

export default function ContactPage() {
  return <ScreenStage />;
}
