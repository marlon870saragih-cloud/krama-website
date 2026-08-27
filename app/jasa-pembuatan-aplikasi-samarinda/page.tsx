import type { Metadata } from "next";
import { ApplicationLanding } from "@/components/landing/ApplicationLanding";
import { pageMetadata } from "@/lib/seo";
import { landingPath } from "@/lib/landing";
import { breadcrumbJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { screenPath } from "@/lib/screens";

const path = landingPath("application");

export const metadata: Metadata = pageMetadata({
  title: "Jasa Pembuatan Aplikasi Samarinda",
  fullTitle: "Jasa Pembuatan Aplikasi Samarinda | KRAMA",
  description:
    "KRAMA membangun aplikasi dan sistem bisnis kustom untuk perusahaan di Samarinda — dashboard operasional, alur kerja, pengelolaan dokumen, dan integrasi antar sistem.",
  path,
});

export default function ApplicationLandingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            serviceJsonLd({
              name: "Jasa Pembuatan Aplikasi Bisnis",
              description:
                "Perancangan dan pembangunan aplikasi bisnis kustom: sistem alur kerja, dashboard operasional, pengelolaan dokumen, portal pelanggan, dan integrasi antar sistem.",
              serviceType: "Pembuatan Aplikasi Bisnis",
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
              { name: "Jasa Pembuatan Aplikasi Samarinda", path },
            ]),
          ),
        }}
      />
      <ApplicationLanding />
    </>
  );
}
