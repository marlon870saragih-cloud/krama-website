"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent, type CtaLocation, type LandingService } from "@/lib/analytics";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { landingPath, otherLandings, type LandingId } from "@/lib/landing";
import { screenPath } from "@/lib/screens";

/**
 * The shared furniture of a Samarinda landing page — and only the furniture.
 *
 * These pages answer a search, which takes more words than the one-screen
 * stage holds, so they scroll. They scroll inside `.screen-scroll` rather
 * than the window because `html, body` are `overflow: hidden` site-wide
 * (globals.css) — the page-level scrollbar does not exist here and is not
 * being reintroduced for three routes.
 *
 * What is NOT shared is the composition. Each page assembles its own
 * sections in its own order, because a visitor looking for a website, a
 * visitor drowning in spreadsheets, and a visitor wondering what an AI agent
 * even is need to be met with different arguments — not the same page with
 * the nouns swapped.
 *
 * `data-reveal` is used in the hero only. It fires on mount, and on a page
 * this tall that would mean every section below the fold finishing its
 * entrance long before anyone scrolls to it.
 */

const HEADING = "text-ivory text-[clamp(1.35rem,4.5vw,2rem)] leading-[1.15] font-medium tracking-tight text-balance";
const BODY = "text-ivory-dim text-[0.95rem] leading-relaxed text-pretty md:text-base";
const EYEBROW = "text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase";
const CARD = "border-ink-line bg-ink-raised/60 border p-5 md:p-6";
const BUTTON =
  "border-ink-line text-ivory hover:border-gold hover:text-gold group inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400";
const BUTTON_LEAD = `${BUTTON} border-gold-deep/70 hover:bg-gold/8`;

export { HEADING, BODY, EYEBROW, CARD, BUTTON, BUTTON_LEAD };

/** Every section on these pages: an h2, an optional standfirst, then content. */
export function Section({
  title,
  intro,
  children,
  className = "",
}: {
  title: string;
  intro?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`border-ink-line border-t pt-10 md:pt-14 ${className}`}>
      <h2 className={HEADING}>{title}</h2>
      {intro && <p className={`${BODY} mt-3 max-w-[62ch]`}>{intro}</p>}
      {children}
    </section>
  );
}

/** A plain grid of point/explanation pairs. Used for problems and offers. */
export function CardGrid({
  items,
  columns = 3,
}: {
  items: { title: string; body: string }[];
  columns?: 2 | 3;
}) {
  const cols = columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <ul className={`mt-7 grid list-none gap-3 ${cols} md:mt-9`}>
      {items.map((item) => (
        <li key={item.title} className={CARD}>
          <h3 className="text-ivory text-[1.02rem] leading-snug font-medium tracking-tight">
            {item.title}
          </h3>
          <p className="text-ivory-dim mt-2 text-[0.9rem] leading-relaxed text-pretty">
            {item.body}
          </p>
        </li>
      ))}
    </ul>
  );
}

/**
 * A numbered sequence. An ordered list, so the order survives with styles
 * off — these are steps, and the number carries real information.
 */
export function StepList({ steps }: { steps: { label: string; body: string }[] }) {
  return (
    <ol className="border-ink-line mt-7 flex list-none flex-col border-t md:mt-9">
      {steps.map((step, i) => (
        <li
          key={step.label}
          className="border-ink-line flex gap-5 border-b py-5 md:gap-8 md:py-6"
        >
          <span
            aria-hidden="true"
            className="text-ivory-faint mt-0.5 w-7 shrink-0 font-mono text-[0.8rem] tabular-nums"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-ivory font-mono text-[0.72rem] tracking-[0.22em] uppercase">
              {step.label}
            </h3>
            <p className="text-ivory-dim mt-2 max-w-[64ch] text-[0.9rem] leading-relaxed text-pretty md:text-[0.95rem]">
              {step.body}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * Native `<details>`, deliberately. It is keyboard-operable and screen-reader
 * announced without a line of JavaScript, and the answers stay in the DOM
 * for a crawler whether or not anything is open.
 */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const t = useT();
  return (
    <Section title={t.landing.common.faqTitle}>
      <div className="border-ink-line mt-7 border-t md:mt-9">
        {items.map((item) => (
          <details key={item.q} className="border-ink-line group border-b">
            <summary className="text-ivory hover:text-gold flex cursor-pointer list-none items-start gap-4 py-4 text-[0.98rem] leading-snug font-medium tracking-tight transition-colors duration-300 md:py-5">
              <span className="min-w-0 flex-1">{item.q}</span>
              <span
                aria-hidden="true"
                className="text-ivory-faint group-open:text-gold mt-0.5 shrink-0 font-mono text-sm transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="text-ivory-dim max-w-[68ch] pb-5 text-[0.9rem] leading-relaxed text-pretty md:text-[0.95rem]">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}

/** WhatsApp, tracked as contact intent — the conversion these pages exist for. */
export function ContactCta({
  service,
  location,
  label,
  lead = false,
}: {
  service: LandingService;
  location: CtaLocation;
  label: string;
  lead?: boolean;
}) {
  const t = useT();
  return (
    <a
      href={buildWhatsappLink(t.contact.waMessage)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent("seo_contact_click", {
          service,
          page_path: landingPath(service),
          cta_location: location,
          destination_type: "whatsapp",
        })
      }
      className={lead ? BUTTON_LEAD : BUTTON}
    >
      {label}
      <span
        aria-hidden="true"
        className="transition-transform duration-400 group-hover:translate-x-0.5"
      >
        ↗
      </span>
    </a>
  );
}

/** A move deeper into the site, tracked so we can see the page hand over. */
export function InternalCta({
  service,
  location,
  href,
  label,
}: {
  service: LandingService;
  location: CtaLocation;
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      onClick={() =>
        trackEvent("seo_service_cta_click", {
          service,
          page_path: landingPath(service),
          cta_location: location,
          destination_type: "internal",
        })
      }
      className={BUTTON}
    >
      {label}
      <span
        aria-hidden="true"
        className="transition-transform duration-400 group-hover:translate-x-0.5"
      >
        →
      </span>
    </Link>
  );
}

/**
 * The page frame: breadcrumb, headline, the page's own sections, then the
 * cross-links and the site footer every screen already ends with.
 */
export function LandingShell({
  id,
  children,
}: {
  id: LandingId;
  children: ReactNode;
}) {
  const t = useT();
  const page = t.landing[id];
  const c = t.landing.common;

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <div className="screen-pad mx-auto w-full max-w-[1680px] px-5 sm:px-6 md:px-10 lg:px-16">
          <article className="max-w-[74rem]">
            <nav aria-label="Breadcrumb" data-reveal>
              {/*
                `min-h-6` on the links, matching SiteFooter: the tap area
                reaches the 24px WCAG 2.2 minimum while the type stays at the
                size the breadcrumb was designed for. Measured at 14px tall
                without it.
              */}
              <ol className="text-ivory-faint flex list-none flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[0.68rem] tracking-[0.16em] uppercase">
                <li>
                  <Link
                    href={screenPath("home")}
                    className="hover:text-gold inline-flex min-h-6 items-center transition-colors duration-300"
                  >
                    {c.home}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={screenPath("services")}
                    className="hover:text-gold inline-flex min-h-6 items-center transition-colors duration-300"
                  >
                    {c.services}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ivory-dim">
                  {page.crumb}
                </li>
              </ol>
            </nav>

            <header className="mt-8 max-w-[52rem] md:mt-10">
              <p
                data-reveal
                style={{ ["--delay" as string]: "60ms" }}
                className={EYEBROW}
              >
                {page.eyebrow}
              </p>
              <h1
                data-reveal="fade"
                style={{ ["--delay" as string]: "140ms" }}
                className="text-ivory mt-3 text-[clamp(1.75rem,6.2vw,3rem)] leading-[1.06] font-medium tracking-tight text-balance"
              >
                {page.h1}
              </h1>
              <p
                data-reveal="fade"
                style={{ ["--delay" as string]: "220ms" }}
                className={`${BODY} mt-5 max-w-[60ch] md:text-[1.05rem]`}
              >
                {page.lead}
              </p>
              <div
                data-reveal="fade"
                style={{ ["--delay" as string]: "300ms" }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <ContactCta service={id} location="hero" label={page.ctaPrimary} lead />
                <InternalCta
                  service={id}
                  location="hero"
                  href={screenPath("work")}
                  label={page.ctaSecondary}
                />
              </div>
            </header>

            <div className="mt-14 flex flex-col gap-10 md:mt-20 md:gap-14">{children}</div>

            {/*
              The other two landing pages. A visitor who arrived looking for a
              website and turns out to need a system should be able to cross
              over without going back to search.
            */}
            <Section title={c.alsoTitle} className="mt-10 md:mt-14">
              <ul className="mt-6 grid list-none gap-3 md:grid-cols-2">
                {otherLandings(id).map((other) => (
                  <li key={other}>
                    <Link
                      href={landingPath(other)}
                      onClick={() =>
                        trackEvent("seo_service_cta_click", {
                          service: id,
                          page_path: landingPath(id),
                          cta_location: "section",
                          destination_type: "internal",
                        })
                      }
                      className="border-ink-line hover:border-gold group block border p-5 transition-colors duration-400 md:p-6"
                    >
                      <span className="text-ivory group-hover:text-gold block text-[1.02rem] font-medium tracking-tight transition-colors duration-400">
                        {t.landing[other].h1}
                      </span>
                      <span className="text-ivory-dim mt-2 block max-w-[52ch] text-[0.88rem] leading-relaxed">
                        {t.landing[other].lead}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>

            {/* Closing conversion block. Same WhatsApp link as everywhere else. */}
            <Section title={page.final.title} className="mt-10 mb-14 md:mt-14 md:mb-20">
              <p className={`${BODY} mt-3 max-w-[58ch]`}>{page.final.body}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ContactCta service={id} location="final" label={page.final.cta} lead />
                <InternalCta
                  service={id}
                  location="final"
                  href={screenPath("work")}
                  label={page.final.ctaSecondary}
                />
              </div>
            </Section>
          </article>
        </div>

        <SiteFooter />
      </div>
    </div>
  );
}
