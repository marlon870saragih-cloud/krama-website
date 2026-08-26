"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { useT, useDynamicT } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { projects, type Project } from "@/lib/data";
import { DetailPanel } from "@/components/ui/DetailPanel";
import { SiteFooter } from "@/components/layout/SiteFooter";

const PREVIEW_SIZES = "(min-width: 1024px) 32vw, (min-width: 640px) 46vw, 82vw";

/**
 * The case-study visual — a real screenshot of the live site when one exists
 * at `project.image`, otherwise a neutral holding frame. Never a stand-in
 * image of something else.
 */
function ProjectPreview({
  project,
  sizes = PREVIEW_SIZES,
  priority = false,
}: {
  project: Project;
  sizes?: string;
  priority?: boolean;
}) {
  const t = useT();

  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={t.work.imageAlt.replace("{name}", project.name)}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-top transition-transform duration-700 ease-[var(--ease-krama)] group-hover:scale-[1.03]"
      />
    );
  }

  return (
    <div className="bg-[radial-gradient(ellipse_70%_65%_at_50%_38%,color-mix(in_srgb,var(--color-gold-deep)_14%,transparent),transparent)] absolute inset-0 flex items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-ink-line h-8 w-8"
        >
          <rect x="4" y="8" width="40" height="32" rx="1" />
          <circle cx="16" cy="18" r="3.2" />
          <path d="M6 33l11-11 8 8 6-6 11 11" />
        </svg>
        <span className="text-ivory-faint font-mono text-[0.68rem] tracking-[0.2em] uppercase">
          {t.work.previewPending}
        </span>
      </div>
    </div>
  );
}

export function WorkScreen() {
  const t = useT();
  const td = useDynamicT();
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const railRef = useRef<HTMLUListElement>(null);

  // Scroll affordances. Seeded as "nothing to scroll" so the server render and
  // the client's first paint agree and no controls flash in on desktop, where
  // three cards already fit; the real measurements land right after mount.
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const [progress, setProgress] = useState(0);

  // With few enough projects to fit on screen there is nothing to page through,
  // so the controls stay out of the way rather than sitting permanently
  // disabled. They appear on their own as soon as the rail overflows.
  const scrollable = !(atStart && atEnd);

  const measure = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const max = rail.scrollWidth - rail.clientWidth;
    setAtStart(rail.scrollLeft <= 1);
    setAtEnd(max <= 1 || rail.scrollLeft >= max - 1);
    setProgress(max <= 1 ? 0 : rail.scrollLeft / max);
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    measure();
    rail.addEventListener("scroll", measure, { passive: true });
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    return () => {
      rail.removeEventListener("scroll", measure);
      observer.disconnect();
    };
  }, [measure]);

  const scrollByCard = (dir: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    // One card plus its gap, so a nudge always lands on a card edge.
    const card = rail.querySelector("li");
    const step = card
      ? card.getBoundingClientRect().width + 20
      : rail.clientWidth * 0.8;
    rail.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="screen-scroll">
      <div className="flex min-h-full flex-col">
        <section className="screen-pad mx-auto flex flex-1 w-full max-w-[1680px] flex-col px-5 sm:px-6 md:px-10 lg:px-16">
          <header className="min-w-0">
            <span
              data-reveal
              className="text-gold font-mono text-[0.7rem] tracking-[0.28em] uppercase"
            >
              {t.nav.work}
            </span>
            <h1
              data-reveal="fade"
              style={{ ["--delay" as string]: "80ms" }}
              className="text-ivory mt-3 text-[clamp(1.6rem,7vw,2.6rem)] leading-[1.05] font-medium tracking-tight text-balance"
            >
              {t.work.title}
            </h1>
            <p
              data-reveal="fade"
              style={{ ["--delay" as string]: "160ms" }}
              className="text-ivory-dim mt-2 max-w-[58ch] text-[0.95rem] leading-relaxed text-pretty"
            >
              {t.work.intro}
            </p>
          </header>

          <div className="mt-6 flex min-h-0 min-w-0 flex-1 flex-col justify-center md:mt-8">
            {/*
            The gallery rail is the only horizontally scrollable thing on the
            page. `min-w-0` on every flex ancestor stops the rail from widening
            its parents, which is what would otherwise push the body into
            horizontal overflow. Negative margins let cards bleed to the screen
            edge while their resting position stays on the content grid.
          */}
            <ul
              ref={railRef}
              tabIndex={0}
              role="region"
              aria-label={t.work.title}
              className="gallery-rail -mx-5 flex list-none snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-1 sm:-mx-6 sm:px-6 md:-mx-10 md:px-10 lg:-mx-16 lg:px-16"
            >
              {projects.map((project, i) => (
                <li
                  key={project.id}
                  className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30%]"
                >
                  {/*
                  A card carries two actions, so it is NOT itself a button —
                  an <a> nested inside role="button" is ambiguous to keyboard
                  and screen-reader users. Instead the title holds the real
                  button and stretches an invisible overlay across the card
                  (`card-hit`), while the visit link sits above that overlay.
                  Mouse users still click anywhere; assistive tech sees exactly
                  one button and one link.
                */}
                  <article className="group border-ink-line hover:border-gold-deep bg-ink-raised relative flex h-full flex-col overflow-hidden border transition-colors duration-500">
                    <div className="relative aspect-video w-full overflow-hidden">
                      {/*
                      Only the first slide is reliably above the fold — on a
                      phone the rest sit off-screen in the rail, so preloading
                      them just burns bandwidth and trips the browser's
                      "preloaded but unused" warning.
                    */}
                      <ProjectPreview project={project} priority={i === 0} />
                      <span
                        aria-hidden="true"
                        className="from-ink/55 absolute inset-0 bg-gradient-to-t to-transparent opacity-80 transition-opacity duration-700 ease-[var(--ease-krama)] group-hover:opacity-40"
                      />
                    </div>
                    <div className="border-ink-line flex flex-1 flex-col border-t px-5 py-5 sm:px-6 sm:py-6">
                      <h2 className="text-lg font-medium tracking-tight md:text-xl">
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => setOpenProject(project)}
                          className="card-hit text-ivory group-hover:text-gold text-left transition-colors duration-500"
                        >
                          {project.name}
                        </button>
                      </h2>
                      <p className="text-gold/85 mt-1.5 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
                        {td(`work.projects.${project.id}.category`)}
                      </p>
                      <p className="text-ivory-dim mt-3 line-clamp-2 text-[0.9rem] leading-relaxed">
                        {td(`work.projects.${project.id}.description`)}
                      </p>
                      <a
                        href={project.url}
                        onClick={() => trackEvent("portfolio_click", { project: project.id, page_path: "/work" })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ivory-dim hover:text-gold relative z-10 mt-auto inline-flex w-fit items-center gap-2 pt-5 font-mono text-[0.7rem] tracking-[0.14em] uppercase transition-colors duration-500"
                      >
                        <span className="border-b border-transparent pb-0.5 transition-colors duration-500 group-hover:border-current hover:border-current">
                          {t.work.visit}
                        </span>
                        <span
                          aria-hidden="true"
                          className="transition-transform duration-500 group-hover:translate-x-1"
                        >
                          ↗
                        </span>
                      </a>
                    </div>
                  </article>
                </li>
              ))}
            </ul>

            {/*
            Scroll affordance: a hairline progress rule plus explicit controls,
            for people who won't discover the swipe. The row keeps its height
            either way so revealing it never shifts the cards.
          */}
            <div className="mt-5 flex min-h-11 items-center gap-5">
              {scrollable && (
                <>
                  <div
                    aria-hidden="true"
                    className="bg-ink-line relative h-px min-w-0 flex-1 overflow-hidden"
                  >
                    <span
                      className="bg-gold-deep absolute inset-y-0 left-0 w-1/3 transition-transform duration-300 ease-out"
                      style={{ transform: `translateX(${progress * 200}%)` }}
                    />
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => scrollByCard(-1)}
                      disabled={atStart}
                      aria-label={t.work.prev}
                      className="border-ink-line text-ivory-dim hover:border-gold-deep hover:text-gold disabled:hover:border-ink-line disabled:hover:text-ivory-dim flex h-11 w-11 items-center justify-center border transition-colors duration-400 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <span aria-hidden="true">←</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollByCard(1)}
                      disabled={atEnd}
                      aria-label={t.work.next}
                      className="border-ink-line text-ivory-dim hover:border-gold-deep hover:text-gold disabled:hover:border-ink-line disabled:hover:text-ivory-dim flex h-11 w-11 items-center justify-center border transition-colors duration-400 disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <DetailPanel
          open={openProject !== null}
          onClose={() => setOpenProject(null)}
          eyebrow={t.nav.work}
          title={openProject?.name ?? ""}
          closeLabel={t.common.close}
        >
          {openProject && (
            <div className="flex flex-col gap-6">
              <div className="border-ink-line relative aspect-video w-full overflow-hidden border">
                <ProjectPreview
                  project={openProject}
                  sizes="(min-width: 640px) 480px, 100vw"
                />
              </div>
              <div>
                <span className="text-gold font-mono text-[0.7rem] tracking-[0.18em] uppercase">
                  {td(`work.projects.${openProject.id}.category`)}
                </span>
                <p className="text-ivory-dim mt-3 text-[0.95rem] leading-relaxed md:text-base">
                  {td(`work.projects.${openProject.id}.description`)}
                </p>
              </div>
              <a
                href={openProject.url}
                onClick={() => trackEvent("portfolio_click", { project: openProject.id, page_path: "/work" })}
                target="_blank"
                rel="noopener noreferrer"
                className="border-gold-deep/70 text-ivory hover:border-gold hover:bg-gold/8 hover:text-gold mt-1 inline-flex min-h-12 w-fit items-center gap-2 border px-6 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-500 ease-[var(--ease-krama)]"
              >
                {t.work.visit}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </DetailPanel>
        <SiteFooter />
      </div>
    </div>
  );
}
