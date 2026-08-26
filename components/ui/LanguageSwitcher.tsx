"use client";

import { useLocale } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";

export function LanguageSwitcher({
  className = "",
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  const { locale, setLocale, dict } = useLocale();

  return (
    <div
      role="group"
      aria-label={dict.language.id === "ID" ? "Bahasa" : "Language"}
      className={`flex items-center gap-1 font-mono text-[0.7rem] tracking-[0.2em] uppercase ${className}`}
      {...rest}
    >
      {(["id", "en"] as const).map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="text-ivory-faint" aria-hidden="true">/</span>}
          <button
            type="button"
            onClick={() => {
              if (code !== locale) {
                trackEvent("language_change", {
                  from_language: locale,
                  to_language: code,
                  page_path: window.location.pathname,
                });
              }
              setLocale(code);
            }}
            aria-pressed={locale === code}
            // `min-h-6 min-w-6` gives the 24px WCAG 2.2 tap area without
            // touching the type: measured 18x17 before.
            className={`inline-flex min-h-6 min-w-6 items-center justify-center ${
              locale === code
                ? "text-gold"
                : "text-ivory-dim hover:text-ivory transition-colors"
            }`}
          >
            {dict.language[code]}
          </button>
        </span>
      ))}
    </div>
  );
}
