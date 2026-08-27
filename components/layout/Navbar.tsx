"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";
import { useT, buildWhatsappLink } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";
import { useScreenNav } from "@/components/experience/ScreenNavProvider";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { screenPath, type ScreenId } from "@/lib/screens";

const NAV_SCREENS: ScreenId[] = ["work", "services", "ai", "about", "contact"];

export function Navbar() {
  const { current, navigate } = useScreenNav();
  /*
   * The real URL, not `screenPath(current)`. The screen registry answers
   * "home" for any route it does not own, so on a Samarinda landing page the
   * navbar's CTA was reporting `page_path: "/"` — which would have credited
   * the homepage for every conversion those pages earn.
   */
  const pathname = usePathname();
  const t = useT();
  const [menuOpen, setMenuOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const waHref = buildWhatsappLink(t.contact.waMessage);

  // Each screen scrolls inside its own `.screen-scroll` container, so there is
  // no window scroll to listen to. Scroll events don't bubble but they do
  // capture, so one capturing listener covers whichever screen is mounted.
  useEffect(() => {
    const onScroll = (e: Event) => {
      const el = e.target;
      if (el instanceof HTMLElement && el.classList.contains("screen-scroll")) {
        setLifted(el.scrollTop > 8);
      }
    };
    document.addEventListener("scroll", onScroll, true);
    return () => document.removeEventListener("scroll", onScroll, true);
  }, []);

  // A freshly mounted screen starts at scrollTop 0 — drop the lifted state in
  // the render pass rather than an effect, so the bar never flashes opaque.
  const [lastScreen, setLastScreen] = useState(current);
  if (lastScreen !== current) {
    setLastScreen(current);
    setLifted(false);
    setMenuOpen(false);
  }

  const opaque = lifted || menuOpen;

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const goTo = (id: ScreenId) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    navigate(id);
  };

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ease-[var(--ease-krama)]",
        opaque
          ? "border-ink-line bg-ink/92 border-b backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-ink/85 via-ink/45 to-transparent",
      ].join(" ")}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[var(--nav-h)] max-w-[1680px] items-center justify-between px-6 md:px-10 lg:px-16"
      >
        <a
          href={screenPath("home")}
          onClick={goTo("home")}
          aria-label={`${site.name} — ${t.nav.home}`}
          className="group inline-flex shrink-0 items-center"
        >
          <Image
            src="/brand/krama-logo.webp"
            alt="KRAMA — Studio Teknologi Digital & Solusi AI"
            width={640}
            height={170}
            priority
            sizes="(max-width: 639px) 136px, 156px"
            className="h-auto w-[136px] transition-opacity duration-500 group-hover:opacity-85 sm:w-[156px]"
          />
        </a>

        <div className="hidden items-center gap-9 lg:flex">
          <ul className="flex items-center gap-9">
            {NAV_SCREENS.map((id) => (
              <li key={id}>
                <a
                  href={screenPath(id)}
                  onClick={goTo(id)}
                  aria-current={current === id ? "page" : undefined}
                  className={`font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400 ${
                    current === id ? "text-gold" : "text-ivory-dim hover:text-ivory"
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>

          <LanguageSwitcher />

          <a
            href={waHref}
            onClick={() => trackEvent("project_start", { source: "navbar", page_path: pathname })}
            target="_blank"
            rel="noopener noreferrer"
            className="border-ink-line text-ivory hover:border-gold hover:text-gold border px-5 py-2.5 font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400"
          >
            {t.nav.startProject}
          </a>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="text-ivory-dim hover:text-ivory -mr-2 flex min-h-11 min-w-11 items-center justify-end font-mono text-[0.72rem] tracking-[0.2em] uppercase transition-colors duration-400"
          >
            {menuOpen ? t.common.close : t.common.menu}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-ink-line bg-ink/97 border-t backdrop-blur-md lg:hidden"
      >
        <ul className="flex flex-col px-6 py-3 md:px-10">
          {NAV_SCREENS.map((id) => (
            <li key={id}>
              <a
                href={screenPath(id)}
                onClick={goTo(id)}
                aria-current={current === id ? "page" : undefined}
                className={`flex min-h-12 items-center font-mono text-[0.8rem] tracking-[0.2em] uppercase transition-colors ${
                  current === id ? "text-gold" : "text-ivory-dim hover:text-ivory"
                }`}
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
          <li className="pt-2 pb-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("project_start", { source: "navbar", page_path: pathname });
                setMenuOpen(false);
              }}
              className="border-ink-line text-ivory hover:border-gold hover:text-gold inline-flex min-h-12 items-center border px-5 font-mono text-[0.75rem] tracking-[0.2em] uppercase transition-colors"
            >
              {t.nav.startProject}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
