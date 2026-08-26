"use client";

import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { SiteFooter } from "@/components/layout/SiteFooter";

/**
 * Stagger between steps. Five steps at 160ms each, plus the 0.8s node
 * animation, lands the last one at roughly 1.45s — inside the brief's 1.5–2s
 * window, and every word is readable from the first frame because the reveal
 * only moves opacity and a fraction of a line height.
 */
const STEP_STAGGER_MS = 160;

export function ProcessScreen() {
  const t = useT();
  const waHref = buildWhatsappLink(t.contact.waMessage);
  const steps = t.process.steps;

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <section className="screen-pad screen-pad-tall mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 sm:px-6 md:px-10 lg:px-16">
          <header className="max-w-[46rem]">
            <span
              data-reveal
              className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
            >
              {t.nav.process}
            </span>
            <h1
              data-reveal="fade"
              style={{ ["--delay" as string]: "80ms" }}
              className="text-ivory mt-3 text-[clamp(1.6rem,7vw,2.6rem)] leading-[1.05] font-medium tracking-tight text-balance"
            >
              {t.process.title}
            </h1>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "160ms" }}
              className="text-ivory-dim mt-4 max-w-[58ch] text-[0.95rem] leading-relaxed text-pretty md:text-base"
            >
              {t.process.intro}
            </p>
          </header>

          {/*
            One list, two readings. Below `xl` the chain runs down the page
            with the rail on the left; from `xl` it turns and runs across, the
            numbers on one line and the copy hanging beneath them. An ordered
            list either way, so the sequence survives with styles off.

            The turn happens at `xl`, not `lg`: at 1024px five columns measure
            176px each — about 20 characters a line once padding is taken out,
            which shreds these sentences into ragged towers. From 1280px the
            copy column clears 200px and the longest step settles at five
            lines, which reads as a caption rather than a wreck.
          */}
          <ol className="mt-9 flex list-none flex-col md:mt-12 xl:flex-row">
            {steps.map((s, i) => {
              const last = i === steps.length - 1;
              return (
                <li
                  key={s.label}
                  className="group flex gap-5 xl:flex-1 xl:flex-col xl:gap-0"
                >
                  {/* The rail: number, then the line reaching to the next step. */}
                  <div className="flex flex-col items-center xl:w-full xl:flex-row xl:items-center">
                    <span
                      aria-hidden="true"
                      className="story-node story-node-lit border-gold-deep/60 text-gold group-hover:border-gold flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-mono text-[0.78rem] tabular-nums transition-colors duration-500"
                      style={{ ["--delay" as string]: `${i * STEP_STAGGER_MS}ms` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {!last && (
                      <>
                        <span
                          aria-hidden="true"
                          className="story-link story-link-y bg-ink-line my-2 w-px flex-1 xl:hidden"
                          style={{
                            ["--delay" as string]: `${i * STEP_STAGGER_MS + 80}ms`,
                          }}
                        />
                        <span
                          aria-hidden="true"
                          className="story-link bg-ink-line mx-3 hidden h-px flex-1 xl:block"
                          style={{
                            ["--delay" as string]: `${i * STEP_STAGGER_MS + 80}ms`,
                            ["--signal-delay" as string]: `${i * 600}ms`,
                          }}
                        />
                      </>
                    )}

                    {/*
                      Past the last step the rail keeps going and dissolves,
                      rather than stopping dead and leaving 05 stranded with a
                      fifth of the row empty beside it. It also says what
                      BERKEMBANG says: the work does not end at launch.
                    */}
                    {last && (
                      <span
                        aria-hidden="true"
                        className="story-link story-link-tail from-ink-line mx-3 hidden h-px flex-1 bg-gradient-to-r to-transparent xl:block"
                        style={{
                          ["--delay" as string]: `${i * STEP_STAGGER_MS + 80}ms`,
                        }}
                      />
                    )}
                  </div>

                  <div
                    className="story-node min-w-0 pb-9 xl:pt-6 xl:pr-6 xl:pb-0"
                    style={{ ["--delay" as string]: `${i * STEP_STAGGER_MS + 40}ms` }}
                  >
                    <h2 className="text-ivory font-mono text-[0.72rem] tracking-[0.22em] uppercase">
                      {s.label}
                    </h2>
                    <p className="text-ivory-dim mt-2.5 max-w-[42ch] text-[0.9rem] leading-relaxed text-pretty md:text-[0.95rem]">
                      {s.body}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>

          {/*
            Closing CTA. Reuses the site-wide WhatsApp link rather than
            introducing a contact form — there is one way to start a
            conversation with KRAMA and it is the same everywhere.
          */}
          <div
            data-reveal="fade"
            style={{ ["--delay" as string]: "900ms" }}
            className="border-ink-line mt-4 mb-4 border-t pt-8 md:mt-8 md:pt-10"
          >
            <p className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase">
              {t.process.ctaEyebrow}
            </p>
            <p className="text-ivory mt-3 max-w-[34ch] text-[clamp(1.05rem,3.4vw,1.35rem)] leading-[1.45] font-medium tracking-tight text-balance">
              {t.process.ctaLine}
            </p>
            <a
              href={waHref}
              onClick={() => trackEvent("project_start", { source: "process", page_path: "/process" })}
              target="_blank"
              rel="noopener noreferrer"
              className="border-ink-line text-ivory hover:border-gold hover:text-gold group mt-5 inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400"
            >
              {t.nav.startProject}
              <span
                aria-hidden="true"
                className="transition-transform duration-400 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
