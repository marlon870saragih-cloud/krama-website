import type { Metadata } from "next";
import { WebsiteLanding } from "@/components/landing/WebsiteLanding";
import { pageMetadata } from "@/lib/seo";
import { landingPath } from "@/lib/landing";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { screenPath } from "@/lib/screens";

const path = landingPath("website");

export const metadata: Metadata = pageMetadata({
  title: "Jasa Pembuatan Website Samarinda",
  // Carries its own brand, so the "Page — KRAMA" suffix would push the useful
  // words past where a search result truncates them.
  fullTitle: "Jasa Pembuatan Website Samarinda | KRAMA",
  description:
    "KRAMA membangun website untuk perusahaan dan bisnis di Samarinda — company profile, landing page, hingga aplikasi web kustom yang siap mendukung penjualan.",
  path,
});

export default function WebsiteLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Jasa Pembuatan Website",
              description:
                "Perancangan dan pembangunan website untuk perusahaan dan bisnis, dari company profile dan landing page hingga aplikasi web kustom.",
              serviceType: "Pembuatan Website",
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
              { name: "Jasa Pembuatan Website Samarinda", path },
            ]),
          ),
        }}
      />
      <WebsiteLanding />
    </>
  );
}
