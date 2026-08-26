"use client";

import { site, contact } from "@/lib/site";
import { useT } from "@/lib/i18n";
import { useScreenNav } from "@/components/experience/ScreenNavProvider";
import { screenPath, type ScreenId } from "@/lib/screens";

const FOOTER_SCREENS: ScreenId[] = ["work", "services", "ai", "about", "process", "contact"];

/**
 * Deliberately slim. It sits at the end of each screen's flex column, so on a
 * screen whose content already fits it rests on the bottom edge without
 * introducing any scrolling — the one-screen model stays intact.
 *
 * No invented legal pages: only routes that actually exist are linked.
 */
export function SiteFooter() {
  const t = useT();
  const { navigate } = useScreenNav();

  const goTo = (id: ScreenId) => (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(id);
  };

  return (
    <footer className="border-ink-line shrink-0 border-t">
      <div className="mx-auto flex w-full max-w-[1680px] flex-col gap-5 px-5 py-6 sm:px-6 md:flex-row md:items-end md:justify-between md:px-10 lg:px-16">
        <div className="min-w-0">
          <p className="text-ivory text-[0.9rem] font-medium tracking-[0.36em]">
            {site.name}
          </p>
          <p className="text-ivory-dim mt-2 text-[0.85rem] leading-relaxed">
            {site.descriptor}
            <span aria-hidden="true" className="text-ivory-faint px-2">
              ·
            </span>
            {contact.city}, {contact.country}
          </p>
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          <nav aria-label={site.name}>
            {/*
              `min-h-6` on each link, not a larger font: the tap area reaches
              the 24px WCAG 2.2 minimum while the type stays exactly as
              designed. Measured at 14px tall before, which also put the rows
              inside the 24px spacing exception once they wrapped on a phone.
            */}
            <ul className="flex list-none flex-wrap gap-x-6 gap-y-2">
              {FOOTER_SCREENS.map((id) => (
                <li key={id}>
                  <a
                    href={screenPath(id)}
                    onClick={goTo(id)}
                    className="text-ivory-dim hover:text-gold inline-flex min-h-6 items-center font-mono text-[0.68rem] tracking-[0.18em] uppercase transition-colors duration-400"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <p className="text-ivory-faint font-mono text-[0.7rem] tracking-[0.14em] uppercase">
            © {site.copyrightYear} {site.name}. {t.common.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
