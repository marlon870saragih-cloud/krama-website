"use client";

import Image from "next/image";
import { useT } from "@/lib/i18n";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { useScreenNav } from "@/components/experience/ScreenNavProvider";
import { screenPath } from "@/lib/screens";

const GUNUNGAN_SRC = "/images/gunungan-about.webp";

/**
 * Opacity is the one number worth tuning by eye. Nudged a little above the
 * brief's 15–25% band after review: the gunungan needs to read as a gunungan,
 * and at 25% it sat too far back. Still well under the copy.
 */
const GUNUNGAN_OPACITY_DESKTOP = 0.3;
const GUNUNGAN_OPACITY_MOBILE = 0.14;

/**
 * Source is 722x941 — cropped from the supplied photograph to sit close to the
 * desktop panel's own ratio, so `object-cover` scales the image DOWN to fit
 * rather than up. The earlier asset was wider than it was tall relative to the
 * panel, which forced a 1.14x upscale before the display's own 1.5x device
 * ratio even applied; that, not the file size, is what read as blur.
 *
 * The photograph ships with its own dark-brown ground rather than cut out, so
 * the blend is done with a mask instead: the left edge dissolves toward the
 * copy and the top and bottom fade out, leaving no rectangle for the eye to
 * catch. Two gradients combined with `intersect` — one horizontal, one
 * vertical — because a single gradient can only fade one axis.
 */
const maskX =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.28) 24%, #000 58%)";
const maskYDesktop =
  "linear-gradient(to bottom, transparent 0%, #000 14%, #000 84%, transparent 100%)";
const maskYMobile =
  "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.5) 30%, #000 100%)";

function maskStyle(masks: string[]): React.CSSProperties {
  const value = masks.join(", ");
  return {
    maskImage: value,
    WebkitMaskImage: value,
    maskComposite: "intersect",
    WebkitMaskComposite: "source-in",
  } as React.CSSProperties;
}

/**
 * Rendered twice rather than once with responsive masks, because a mask is an
 * inline style and inline styles cannot carry a breakpoint. Both instances
 * point at the same file, so the browser fetches it once.
 */
function Gunungan() {
  return (
    <>
      {/* Desktop — a column of light on the right, clear of the copy. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[40%] max-w-[34rem] lg:block"
        style={{ ...maskStyle([maskX, maskYDesktop]), opacity: GUNUNGAN_OPACITY_DESKTOP }}
      >
        <Image
          src={GUNUNGAN_SRC}
          alt=""
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Mobile and tablet — atmosphere behind the lower half, dimmer still. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[58%] lg:hidden"
        style={{ ...maskStyle([maskYMobile]), opacity: GUNUNGAN_OPACITY_MOBILE }}
      >
        <Image
          src={GUNUNGAN_SRC}
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-bottom"
        />
      </div>
    </>
  );
}

export function AboutScreen() {
  const t = useT();
  const { navigate } = useScreenNav();

  const goToProcess = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate("process");
  };

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        {/*
          `isolate` scopes the gunungan's negative z-index to this section, so
          it reliably sits behind the copy without depending on which ancestor
          happens to create a stacking context.

          `screen-pad-tall` widens the navbar clearance for this screen only —
          see the rule beside `.screen-pad` in globals.css for why it has to
          live there rather than as a `pt-*` utility here.
        */}
        <section className="screen-pad screen-pad-tall relative isolate mx-auto flex w-full max-w-[1680px] flex-1 flex-col px-5 sm:px-6 md:px-10 lg:px-16">
          <Gunungan />

          <header className="relative max-w-[46rem] lg:max-w-[60%]">
            <span
              data-reveal
              className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
            >
              {t.nav.about}
            </span>
            <h1
              data-reveal="fade"
              style={{ ["--delay" as string]: "80ms" }}
              className="text-ivory mt-3 text-[clamp(1.6rem,7vw,2.6rem)] leading-[1.05] font-medium tracking-tight text-balance"
            >
              {t.about.title}
            </h1>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "160ms" }}
              className="text-ivory-dim mt-4 max-w-[58ch] text-[0.95rem] leading-relaxed text-pretty md:text-base"
            >
              {t.about.intro}
            </p>
          </header>

          {/*
            The belief line is the argument the rest of the screen rests on, so
            it is set larger than body copy and given its own rule — the same
            device the other screens use to separate a statement from prose.
          */}
          <p
            data-reveal="fade"
            style={{ ["--delay" as string]: "240ms" }}
            className="border-ink-line text-ivory relative mt-8 max-w-[46rem] border-t pt-7 lg:max-w-[60%] text-[clamp(1.05rem,3.4vw,1.35rem)] leading-[1.45] font-medium tracking-tight text-pretty md:mt-10 md:pt-9"
          >
            {t.about.belief}
          </p>

          <div className="relative mt-9 grid max-w-[64rem] gap-8 md:mt-12 md:gap-10 lg:max-w-[60%] xl:grid-cols-2 xl:gap-14">
            <section
              data-reveal="fade"
              style={{ ["--delay" as string]: "320ms" }}
              className="min-w-0"
            >
              <h2 className="text-ivory-faint font-mono text-[0.68rem] tracking-[0.22em] uppercase">
                {t.about.nameLabel}
              </h2>
              <p className="text-ivory-dim mt-3 max-w-[52ch] text-[0.95rem] leading-relaxed text-pretty md:text-base">
                {t.about.nameBody}
              </p>
            </section>

            <section
              data-reveal="fade"
              style={{ ["--delay" as string]: "400ms" }}
              className="min-w-0"
            >
              <h2 className="text-ivory-faint font-mono text-[0.68rem] tracking-[0.22em] uppercase">
                {t.about.philosophyLabel}
              </h2>
              <p className="text-ivory-dim mt-3 max-w-[52ch] text-[0.95rem] leading-relaxed text-pretty md:text-base">
                {t.about.philosophyBody}
              </p>
            </section>
          </div>

          {/*
            Capability words, not a framework logo wall — KRAMA sells the
            outcome, not the stack.
          */}
          <section
            data-reveal="fade"
            style={{ ["--delay" as string]: "480ms" }}
            className="relative mt-10 mb-4 md:mt-14 lg:max-w-[60%]"
          >
            <h2 className="text-ivory-faint font-mono text-[0.68rem] tracking-[0.22em] uppercase">
              {t.about.capabilitiesLabel}
            </h2>
            <ul className="mt-4 flex list-none flex-wrap gap-x-8 gap-y-3">
              {t.about.capabilities.map((label) => (
                <li
                  key={label}
                  className="text-ivory text-[0.95rem] font-medium tracking-tight md:text-base"
                >
                  {label}
                </li>
              ))}
            </ul>
          </section>

          <div
            data-reveal="fade"
            style={{ ["--delay" as string]: "560ms" }}
            className="relative mt-9 mb-4 md:mt-12 lg:max-w-[60%]"
          >
            <a
              href={screenPath("process")}
              onClick={goToProcess}
              className="text-ivory hover:text-gold group inline-flex min-h-11 items-center gap-2 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400"
            >
              <span className="border-b border-current pb-1">{t.about.ctaProcess}</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-400 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </section>

        <SiteFooter />
      </div>
    </div>
  );
}
