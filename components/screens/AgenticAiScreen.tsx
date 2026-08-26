"use client";

import { useState } from "react";
import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { aiUseCaseIds, type AiUseCaseId } from "@/lib/data";
import { DetailPanel } from "@/components/ui/DetailPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";

export function AgenticAiScreen() {
  const t = useT();
  const [openId, setOpenId] = useState<AiUseCaseId | null>(null);
  const active = openId ? t.ai.useCases[openId] : null;
  const waHref = active
    ? buildWhatsappLink(`${active.title} — ${t.contact.waMessage}`)
    : buildWhatsappLink(t.contact.waMessage);

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <section className="screen-pad mx-auto w-full max-w-[1680px] px-5 sm:px-6 md:px-10 lg:px-16">
          <header>
            <span
              data-reveal
              className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
            >
              {t.nav.ai}
            </span>
            <h1
              data-reveal="fade"
              style={{ ["--delay" as string]: "80ms" }}
              className="text-ivory mt-3 max-w-[20ch] text-[clamp(1.6rem,6.4vw,2.6rem)] leading-[1.08] font-medium tracking-tight text-balance"
            >
              {t.ai.headline}
            </h1>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "140ms" }}
              className="text-gold mt-4 text-lg font-medium tracking-tight md:text-xl"
            >
              {t.ai.tagline}
            </p>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "200ms" }}
              className="text-ivory-dim mt-2 max-w-[68ch] text-[0.95rem] leading-relaxed text-pretty"
            >
              {t.ai.supporting}
            </p>
          </header>

          <div className="mt-8">
            <h2 className="text-ivory-faint font-mono text-[0.68rem] tracking-[0.25em] uppercase">
              {t.ai.storyLabel}
            </h2>
            <ol className="story-chain mt-5 flex list-none flex-wrap items-start gap-x-3 gap-y-5 sm:flex-nowrap sm:gap-x-0">
              {t.ai.story.map((label, i) => (
                <li
                  key={label}
                  className="flex shrink-0 items-center sm:min-w-0 sm:shrink sm:grow last:sm:grow-0"
                >
                  <div
                    className="story-node flex w-[10ch] flex-col items-center gap-2"
                    style={{ ["--delay" as string]: `${i * 120}ms` }}
                  >
                    <span
                      aria-hidden="true"
                      className="border-gold-deep/70 text-gold flex h-9 w-9 items-center justify-center rounded-full border font-mono text-xs"
                    >
                      {i + 1}
                    </span>
                    <span className="text-ivory-dim text-center font-mono text-[0.62rem] leading-tight tracking-[0.08em] uppercase">
                      {label}
                    </span>
                  </div>
                  {i < t.ai.story.length - 1 && (
                    // Hidden while the row wraps on phones, where a connector
                    // would dangle off the end of a line pointing at nothing.
                    <span
                      aria-hidden="true"
                      className="story-link bg-ink-line mx-2 hidden h-px min-w-4 sm:block sm:flex-1"
                      style={{
                        ["--delay" as string]: `${i * 120 + 60}ms`,
                        ["--signal-delay" as string]: `${i * 550}ms`,
                      }}
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>

          <ul
            data-reveal="fade"
            style={{ ["--delay" as string]: "320ms" }}
            className="border-ink-line bg-ink-line mt-9 grid list-none grid-cols-1 gap-px overflow-hidden border sm:grid-cols-2 lg:grid-cols-4"
          >
            {aiUseCaseIds.map((id, i) => {
              const item = t.ai.useCases[id];
              return (
                <li key={id} className="flex">
                  <button
                    type="button"
                    onClick={() => setOpenId(id)}
                    aria-haspopup="dialog"
                    className="group bg-ink hover:bg-ink-raised flex w-full flex-col items-start p-6 text-left transition-colors duration-500 md:p-7"
                  >
                    <span className="text-ivory-faint group-hover:text-gold font-mono text-xs transition-colors duration-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ivory mt-3 text-base font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1 md:text-lg">
                      {item.title}
                    </span>
                    <span className="text-ivory-dim mt-2 text-[0.9rem] leading-relaxed">
                      {item.description}
                    </span>
                    <span className="text-ivory-faint group-hover:text-gold mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[0.68rem] tracking-[0.15em] uppercase transition-colors duration-500">
                      {t.ai.viewDetail}
                      <span aria-hidden="true">↗</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div
            data-reveal="fade"
            style={{ ["--delay" as string]: "400ms" }}
            className="mt-9 flex justify-center"
          >
            <a
              href={buildWhatsappLink(t.contact.waMessage)}
              onClick={() => trackEvent("whatsapp_click", { source: "ai", page_path: "/ai" })}
              target="_blank"
              rel="noopener noreferrer"
              className="border-gold-deep/70 text-ivory hover:border-gold hover:bg-gold/8 hover:text-gold inline-flex min-h-12 items-center border px-7 text-center font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-500 ease-[var(--ease-krama)]"
            >
              {t.ai.cta}
            </a>
          </div>
        </section>

        <DetailPanel
          open={openId !== null}
          onClose={() => setOpenId(null)}
          eyebrow={t.nav.ai}
          title={active?.title ?? ""}
          closeLabel={t.common.close}
        >
          {active && (
            <div className="flex flex-col gap-6">
              <p className="text-ivory-dim text-[0.95rem] leading-relaxed md:text-base">
                {active.description}
              </p>

              {(
                [
                  ["problem", active.problem],
                  ["workflow", active.workflow],
                  ["role", active.role],
                  ["nextStep", active.nextStep],
                ] as const
              ).map(([key, value]) => (
                <div key={key}>
                  <h4 className="text-gold font-mono text-[0.68rem] tracking-[0.2em] uppercase">
                    {t.ai.detailLabels[key]}
                  </h4>
                  <p className="text-ivory-dim mt-2 text-[0.95rem] leading-relaxed md:text-base">
                    {value}
                  </p>
                </div>
              ))}

              <a
                href={waHref}
                onClick={() => trackEvent("whatsapp_click", { source: "ai_detail", page_path: "/ai" })}
                target="_blank"
                rel="noopener noreferrer"
                className="border-gold-deep/70 text-ivory hover:border-gold hover:bg-gold/8 hover:text-gold mt-1 inline-flex min-h-12 w-fit items-center border px-6 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-500"
              >
                {t.ai.cta}
              </a>
            </div>
          )}
        </DetailPanel>
        <SiteFooter />
      </div>
    </div>
  );
}
