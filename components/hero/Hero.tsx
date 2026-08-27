"use client";

import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { useScreenNav } from "@/components/experience/ScreenNavProvider";

/** Delay ladder for the load sequence, in ms. */
const LINE_DELAY = 420;
const LINE_STEP = 130;

export function Hero() {
  const t = useT();
  const { navigate } = useScreenNav();
  const descriptionDelay = LINE_DELAY + t.hero.headline.length * LINE_STEP + 120;
  const ctaDelay = descriptionDelay + 240;
  const waHref = buildWhatsappLink(t.contact.waMessage);

  return (
    <section className="relative isolate flex min-h-0 flex-1 flex-col overflow-hidden pt-18">
      <div className="relative mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-6 md:px-10 lg:px-16">
        <div className="flex flex-1 flex-col justify-center pt-8 pb-[30svh] md:pb-[40svh] lg:max-w-[54%] lg:pt-0 lg:pb-24">
          <h1 className="text-ivory text-[clamp(2.6rem,10vw,3.4rem)] leading-[0.96] font-medium tracking-[-0.035em] md:text-[clamp(3rem,6vw,6.5rem)]">
            {t.hero.headline.map((line, i) => (
              <span key={line} className="headline-line">
                <span
                  data-reveal
                  className="block"
                  style={{ ["--delay" as string]: `${LINE_DELAY + i * LINE_STEP}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p
            data-reveal
            style={{ ["--delay" as string]: `${descriptionDelay}ms` }}
            className="text-ivory-dim mt-8 max-w-[500px] text-[0.98rem] leading-relaxed md:text-[1.05rem]"
          >
            {t.hero.description}
          </p>

          <div
            data-reveal
            style={{ ["--delay" as string]: `${ctaDelay}ms` }}
            className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4"
          >
            <a
              href={waHref}
              onClick={() => trackEvent("project_start", { source: "hero", page_path: "/" })}
              target="_blank"
              rel="noopener noreferrer"
              className="group border-gold-deep/70 text-ivory hover:border-gold hover:bg-gold/8 hover:text-gold relative border px-7 py-3.5 font-mono text-[0.7rem] tracking-[0.22em] uppercase transition-[color,border-color,background-color] duration-500 ease-[var(--ease-krama)]"
            >
              {t.hero.primaryCta}
            </a>

            {/*
              `py-2 -my-2` grows the tap target from 17px tall to a little
              over 33 without moving a pixel: the padding the finger gets is
              cancelled by the margin the layout sees, so the row height and
              the baseline against the primary CTA are unchanged.
            */}
            <button
              type="button"
              onClick={() => navigate("work")}
              className="text-ivory-dim hover:text-ivory group -my-2 inline-flex items-center gap-3 py-2 font-mono text-[0.7rem] tracking-[0.22em] uppercase transition-colors duration-500"
            >
              {t.hero.secondaryCta}
              <span
                aria-hidden="true"
                className="bg-ivory-faint group-hover:bg-gold h-px w-8 origin-left transition-[background-color,width] duration-500 ease-[var(--ease-krama)] group-hover:w-12"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
