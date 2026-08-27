"use client";

import Link from "next/link";
import { useState } from "react";
import { useT } from "@/lib/i18n";
import { serviceIds, type ServiceId } from "@/lib/data";
import { DetailPanel } from "@/components/ui/DetailPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { landingPath, type LandingId } from "@/lib/landing";

/**
 * Which Samarinda landing page reads further on a given service. Both AI
 * services point at the same page on purpose: one search intent deserves one
 * page, and a second URL aimed at the same query would only split the signal
 * between two pages that each half-rank.
 *
 * Added in Phase 5A. The panel's layout is untouched — this is one link at
 * the end of copy the panel already showed.
 */
const SERVICE_LANDING: Partial<Record<ServiceId, LandingId>> = {
  website: "website",
  application: "application",
  ai: "ai",
  agentic: "ai",
};

export function ServicesScreen() {
  const t = useT();
  const [openId, setOpenId] = useState<ServiceId | null>(null);
  const active = openId ? t.services.items[openId] : null;

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <section className="screen-pad mx-auto flex flex-1 w-full max-w-[1680px] flex-col px-5 sm:px-6 md:px-10 lg:px-16">
          <header>
            <span
              data-reveal
              className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
            >
              {t.nav.services}
            </span>
            <h1
              data-reveal="fade"
              style={{ ["--delay" as string]: "80ms" }}
              className="text-ivory mt-3 text-[clamp(1.6rem,7vw,2.6rem)] leading-[1.05] font-medium tracking-tight text-balance"
            >
              {t.services.title}
            </h1>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "160ms" }}
              className="text-ivory-dim mt-2 max-w-[58ch] text-[0.95rem] leading-relaxed text-pretty"
            >
              {t.services.intro}
            </p>
          </header>

          <ul
            data-reveal="fade"
            style={{ ["--delay" as string]: "240ms" }}
            className="border-ink-line mt-7 flex list-none flex-col border-t md:mt-9"
          >
            {serviceIds.map((id, i) => {
              const item = t.services.items[id];
              return (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setOpenId(id)}
                    aria-haspopup="dialog"
                    className="group border-ink-line hover:bg-ink-raised flex w-full items-start gap-5 border-b px-2 py-5 text-left transition-colors duration-500 md:items-center md:gap-10 md:px-4 md:py-7"
                  >
                    <span className="text-ivory-faint group-hover:text-gold mt-1 w-6 shrink-0 font-mono text-sm tabular-nums transition-colors duration-500 md:mt-0 md:text-base">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1 lg:max-w-[62rem]">
                      <span className="text-ivory block text-xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-2xl lg:text-3xl">
                        {item.title}
                      </span>
                      <span className="text-ivory-dim mt-1.5 block max-w-[62ch] text-[0.9rem] leading-relaxed opacity-75 transition-opacity duration-500 group-hover:opacity-100 md:text-base">
                        {item.summary}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-ivory-faint group-hover:text-gold mt-1 shrink-0 font-mono text-lg transition-[color,transform] duration-500 group-hover:translate-x-1 md:mt-0"
                    >
                      ↗
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        <DetailPanel
          open={openId !== null}
          onClose={() => setOpenId(null)}
          eyebrow={t.nav.services}
          title={active?.title ?? ""}
          closeLabel={t.common.close}
        >
          {active && (
            <>
              <p className="text-ivory-dim text-[0.95rem] leading-relaxed md:text-base">
                {active.summary}
              </p>
              <p className="text-ivory-dim mt-4 text-[0.95rem] leading-relaxed md:text-base">
                {active.detail}
              </p>
              {openId && SERVICE_LANDING[openId] && (
                <Link
                  href={landingPath(SERVICE_LANDING[openId])}
                  className="text-ivory-dim hover:text-gold group mt-6 inline-flex min-h-11 items-center gap-2 font-mono text-[0.7rem] tracking-[0.18em] uppercase transition-colors duration-400"
                >
                  {t.landing[SERVICE_LANDING[openId]].crumb}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-400 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              )}
            </>
          )}
        </DetailPanel>
        <SiteFooter />
      </div>
    </div>
  );
}
