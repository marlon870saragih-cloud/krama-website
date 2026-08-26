"use client";

import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";
import { contact, links, site } from "@/lib/site";
import { SiteFooter } from "@/components/layout/SiteFooter";

/**
 * One reachable channel. The rule sits *under* each row, so the last row's
 * rule doubles as the separator between the channel list and the location
 * block — and no rule ever runs across the map below it.
 */
function ContactRow({
  label,
  href,
  value,
  external = false,
  event,
}: {
  label: string;
  href: string;
  value: string;
  external?: boolean;
  /** Fired on activation; the row itself never delays the outbound action. */
  event?: AnalyticsEvent;
}) {
  return (
    <div className="border-ink-line border-b py-4">
      <span className="text-ivory-faint block font-mono text-[0.66rem] tracking-[0.2em] uppercase">
        {label}
      </span>
      <a
        href={href}
        onClick={event ? () => trackEvent(event, { source: "contact", page_path: "/contact" }) : undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="text-ivory-dim hover:text-gold group mt-2 inline-flex min-h-11 items-center gap-2 text-[0.98rem] transition-colors duration-400 sm:min-h-0"
      >
        <span className="border-ivory-faint/40 group-hover:border-gold border-b pb-0.5 transition-colors duration-400">
          {value}
        </span>
        <span
          aria-hidden="true"
          className="text-ivory-faint group-hover:text-gold text-xs transition-[color,transform] duration-400 group-hover:translate-x-0.5"
        >
          ↗
        </span>
      </a>
    </div>
  );
}

export function ContactScreen() {
  const t = useT();
  const waHref = buildWhatsappLink(t.contact.waMessage);

  return (
    <div className="screen-scroll relative">
      <div className="flex min-h-full flex-col">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,color-mix(in_srgb,var(--color-gold-deep)_16%,transparent),transparent)]"
        />

        {/*
          `justify-center-safe` centres the block while it fits and falls back
          to top alignment the moment it doesn't — plain `justify-center` would
          push the heading up under the fixed navbar on short viewports.
        */}
        <section className="screen-pad relative mx-auto flex flex-1 w-full max-w-[1680px] flex-col justify-center-safe px-5 sm:px-6 md:px-10 lg:px-16">
          {/*
            Two columns from lg up: the invitation on the left, the ways to
            actually reach KRAMA on the right. Roughly 55/45 so the map reads
            as part of the information column rather than a strip pinned to
            the far right. At one column the right-hand block falls underneath.
          */}
          <div className="grid gap-12 pt-1 md:pt-3 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:items-start lg:gap-20">
            <div className="min-w-0">
              <span
                data-reveal
                className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
              >
                {t.nav.contact}
              </span>

              <h1
                data-reveal="fade"
                style={{ ["--delay" as string]: "80ms" }}
                className="text-ivory mt-4 max-w-[17ch] text-[clamp(1.9rem,7.5vw,4rem)] leading-[1.04] font-medium tracking-tight text-balance"
              >
                {t.contact.title}
              </h1>

              <p
                data-reveal="fade"
                style={{ ["--delay" as string]: "160ms" }}
                className="text-ivory-dim mt-5 max-w-[54ch] text-[0.98rem] leading-relaxed md:text-[1.05rem]"
              >
                {t.contact.supporting}
              </p>

              <div
                data-reveal="fade"
                style={{ ["--delay" as string]: "240ms" }}
                className="mt-9"
              >
                <a
                  href={waHref}
                  onClick={() => trackEvent("project_start", { source: "contact", page_path: "/contact" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-gold-deep/70 text-ivory hover:border-gold hover:bg-gold/8 hover:text-gold inline-flex min-h-13 items-center gap-3 border px-8 font-mono text-[0.75rem] tracking-[0.22em] uppercase transition-colors duration-500 ease-[var(--ease-krama)]"
                >
                  {t.contact.cta}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            {/*
              WhatsApp → phone → website → location → map, in that order, as
              one continuous <address>. The map is the tail of the location
              entry, not a widget parked beside it, so it inherits the column's
              left edge and runs out to the container's right edge.

              No headings inside <address> — the HTML content model forbids
              them — so every label is the same mono caption.
            */}
            <address
              data-reveal="fade"
              style={{ ["--delay" as string]: "340ms" }}
              className="min-w-0 not-italic lg:pt-2"
            >
              <ContactRow
                label="WhatsApp"
                href={waHref}
                value={t.contact.waAction}
                event="whatsapp_click"
                external
              />
              <ContactRow
                label={t.contact.phoneLabel}
                href={links.tel}
                value={contact.phone}
                event="phone_click"
              />
              <ContactRow
                label="Website"
                href={site.url}
                value={site.domain}
                external
              />

              <div className="mt-6">
                <span className="text-ivory-faint block font-mono text-[0.66rem] tracking-[0.2em] uppercase">
                  {t.contact.mapLabel}
                </span>
                <p className="text-ivory-dim mt-2 text-[0.95rem] leading-relaxed">
                  {contact.street}
                  <br />
                  {contact.city}, {t.contact.region}, {contact.country}
                </p>

                <div className="border-ink-line mt-5 overflow-hidden border">
                  <iframe
                    src={links.mapsEmbed}
                    title={t.contact.mapTitle}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="map-embed block h-60 w-full border-0 xl:h-66"
                  />
                </div>

                <a
                  href={links.maps}
                  onClick={() => trackEvent("map_click", { source: "contact", page_path: "/contact" })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory-dim hover:text-gold group mt-3 inline-flex min-h-11 items-center gap-2 font-mono text-[0.68rem] tracking-[0.16em] uppercase transition-colors duration-400"
                >
                  <span className="border-b border-transparent pb-0.5 transition-colors duration-400 group-hover:border-current">
                    {t.contact.openMaps}
                  </span>
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-400 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </address>
          </div>
        </section>
        <SiteFooter />
      </div>
    </div>
  );
}
