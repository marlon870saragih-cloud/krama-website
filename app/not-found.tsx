"use client";

import { useT } from "@/lib/i18n";
import { screenPath } from "@/lib/screens";

/**
 * The 404, in KRAMA's own language rather than Next's default plate.
 *
 * Deliberately plain: an eyebrow, a line, a way back. No illustration and no
 * animation — a visitor who lands here wants to leave, not to be entertained.
 *
 * The way back is an ordinary link rather than the screen-navigation system:
 * this page renders outside the screen registry, and a full navigation to "/"
 * is both simpler and certain to work from any bad address.
 */
export default function NotFound() {
  const t = useT();

  return (
    <div className="screen-scroll">
      <div className="screen-pad screen-pad-tall mx-auto flex min-h-full w-full max-w-[1680px] flex-col justify-center px-5 sm:px-6 md:px-10 lg:px-16">
        <span
          data-reveal
          className="text-gold font-mono text-[0.7rem] tracking-[0.3em] uppercase"
        >
          404
        </span>
        <h1
          data-reveal="fade"
          style={{ ["--delay" as string]: "80ms" }}
          className="text-ivory mt-3 max-w-[20ch] text-[clamp(1.6rem,7vw,2.6rem)] leading-[1.05] font-medium tracking-tight text-balance"
        >
          {t.notFound.title}
        </h1>
        <p
          data-reveal="fade"
          style={{ ["--delay" as string]: "160ms" }}
          className="text-ivory-dim mt-4 max-w-[52ch] text-[0.95rem] leading-relaxed text-pretty md:text-base"
        >
          {t.notFound.body}
        </p>
        <div data-reveal="fade" style={{ ["--delay" as string]: "240ms" }} className="mt-8">
          <a
            href={screenPath("home")}
            className="border-ink-line text-ivory hover:border-gold hover:text-gold inline-flex min-h-11 items-center border px-5 py-2.5 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400"
          >
            {t.notFound.cta}
          </a>
        </div>
      </div>
    </div>
  );
}
