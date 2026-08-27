import type { Metadata } from "next";
import { AiLanding } from "@/components/landing/AiLanding";
import { pageMetadata } from "@/lib/seo";
import { landingPath } from "@/lib/landing";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { screenPath } from "@/lib/screens";

const path = landingPath("ai");

export const metadata: Metadata = pageMetadata({
  title: "Solusi AI Samarinda",
  fullTitle: "Solusi AI untuk Bisnis Samarinda | KRAMA",
  description:
    "KRAMA membantu bisnis di Samarinda memakai AI untuk pekerjaan nyata: membaca dokumen, mencari informasi di arsip perusahaan, dan menjalankan alur kerja dengan pengawasan.",
  path,
});

export default function AiLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Solusi AI dan Agentic AI",
              description:
                "Perancangan dan penerapan solusi berbasis AI untuk pekerjaan bisnis: pemrosesan dokumen, asisten pengetahuan internal, otomasi alur kerja, dan AI agent dengan titik persetujuan manusia.",
              serviceType: "Solusi AI Bisnis",
              path,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Beranda", path: screenPath("home") },
              { name: "Layanan", path: screenPath("services") },
              { name: "Solusi AI Samarinda", path },
            ]),
          ),
        }}
      />
      <AiLanding />
    </>
  );
}
