import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { LocaleProvider } from "@/lib/i18n";
import { ScreenNavProvider } from "@/components/experience/ScreenNavProvider";
import { OriginOverlay } from "@/components/experience/OriginOverlay";
import { Analytics } from "@/components/analytics/Analytics";
import { organizationJsonLd } from "@/lib/structured-data";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...pageMetadata({
    title: site.name,
    // The homepage carries the brand line rather than the "Page — KRAMA" pattern.
    fullTitle: `${site.name} — Studio Teknologi Digital & Solusi AI`,
    description: site.description,
    path: "/",
  }),
  /*
   * The PNG sizes are listed explicitly rather than left to Next's
   * `app/icon.png` convention, because the same files have to be named again
   * in `app/manifest.ts` — one folder, `public/brand/`, keeps the two lists
   * pointing at the same artwork.
   *
   * No `shortcut` entry: `app/favicon.ico` already emits the .ico link, and
   * declaring /brand/favicon.ico (a byte-identical copy) only added a second
   * tag for browsers to choose between.
   */
  icons: {
    icon: [
      { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/brand/krama-icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/brand/krama-icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/brand/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      // The pre-paint script below stamps an attribute React did not render.
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="bg-ink text-ivory flex h-full flex-col">
        {/*
          Runs before the first paint, so THE ORIGIN is decided while the page
          is still parsing and Hero never flashes behind it. Everything it
          touches is wrapped in try/catch: if storage is unavailable the answer
          is simply "do not play", which is also what happens when this script
          never runs at all.

          In development the opening replays on every load so it can be
          reviewed, and `?origin=1` forces it too. Production keeps the
          once-per-session rule — the forced replay is gated behind DEV so it
          can never reach a visitor.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var DEV=${process.env.NODE_ENV === "development"};var d=document.documentElement;try{var forced=DEV&&/[?&]origin=1(&|$)/.test(location.search);var p=location.pathname==="/"&&(DEV||forced||!sessionStorage.getItem("krama-origin-seen"))&&!matchMedia("(prefers-reduced-motion: reduce)").matches;if(p)sessionStorage.setItem("krama-origin-seen","1");d.setAttribute("data-origin",p?"play":"skip")}catch(e){d.setAttribute("data-origin","skip")}})()`,
          }}
        />
        <a
          href="#main"
          className="focus:bg-ink-raised focus:text-ivory sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-none focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <LocaleProvider>
          <ScreenNavProvider>
            <Navbar />
            {/*
              `min-h-0` is load-bearing, not decoration. A flex item defaults
              to `min-height: auto`, which refuses to shrink below its own
              content — so a tall page grew `main` past the viewport, and
              since `body` is `overflow: hidden` (globals.css, the one-screen
              model) everything below the fold was clipped and unreachable.
              Capping it here is what lets `.screen-scroll` resolve its
              `height: 100%` against the viewport and actually scroll.

              The one-viewport screens never revealed this because their
              content fits; the Samarinda landing pages are the first routes
              tall enough to hit it.
            */}
            <main id="main" className="min-h-0 flex-1">
              {children}
            </main>
            <OriginOverlay />
          </ScreenNavProvider>
        </LocaleProvider>

        {/*
          Site-wide identity for search engines. Server-rendered so a crawler
          sees it without running JavaScript, and built from the same contact
          data the Contact screen displays.
        */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
