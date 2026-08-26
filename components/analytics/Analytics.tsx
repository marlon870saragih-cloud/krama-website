"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA_MEASUREMENT_ID, analyticsEnabled, trackPageView } from "@/lib/analytics";

/**
 * Google Analytics 4, loaded only when a real Measurement ID is configured.
 *
 * `afterInteractive` keeps it behind everything that matters: the stage image
 * is preloaded, THE ORIGIN runs on CSS, and neither waits on this. Analytics
 * is never allowed in front of the Hero.
 *
 * Screens change without a document load here, so pageviews are sent by hand
 * on every pathname change — the automatic one is switched off in the config
 * below, which is also what stops the landing screen counting twice.
 */
export function Analytics() {
  const pathname = usePathname();
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!analyticsEnabled || !pathname) return;
    // React may run this effect again for the same path; only a real change
    // is a pageview.
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    trackPageView(pathname);
  }, [pathname]);

  if (!analyticsEnabled) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="krama-ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}',{send_page_view:false});`}
      </Script>
    </>
  );
}
