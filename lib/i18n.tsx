"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import id from "@/locales/id.json";
import en from "@/locales/en.json";
import { contact } from "@/lib/site";

export type Locale = "id" | "en";

const dictionaries = { id, en };

type Dict = typeof id;

const STORAGE_KEY = "krama-locale";
const LOCALE_EVENT = "krama-locale-change";

/**
 * Reads the active locale straight from the browser (localStorage, then
 * `navigator.languages`) so the value is always current — see
 * `useSyncExternalStore` below for how this stays in sync with React.
 */
function readLocale(): Locale {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "id" || stored === "en") return stored;
  } catch {
    // localStorage may be unavailable (privacy mode) — fall through.
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  const prefersEnglish = langs.some((l) => l?.toLowerCase().startsWith("en"));
  return prefersEnglish ? "en" : "id";
}

/** The documented fallback — used for the server-rendered pass only. */
function getServerLocale(): Locale {
  return "id";
}

function subscribeLocale(callback: () => void) {
  window.addEventListener(LOCALE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

export function buildWhatsappLink(message: string): string {
  return `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(message)}`;
}

type LocaleContextValue = {
  locale: Locale;
  dict: Dict;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  // useSyncExternalStore renders "id" (getServerLocale) for the SSR pass and
  // hydration, then swaps to the real client value on the next tick — the
  // React-documented way to read an external, client-only preference
  // without a hydration mismatch.
  const locale = useSyncExternalStore(subscribeLocale, readLocale, getServerLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dict: dictionaries[locale],
      setLocale: (next) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // ignore — preference just won't persist this session
        }
        window.dispatchEvent(new Event(LOCALE_EVENT));
      },
    }),
    [locale],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

/** Typed dictionary for the active locale — the primary way to read copy. */
export function useT() {
  return useLocale().dict;
}

function getPath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

/**
 * Dynamic dot-path lookup for runtime-only keys — project/service/AI
 * use-case ids that aren't known until render (`work.projects.${id}.title`).
 */
export function useDynamicT() {
  const { dict } = useLocale();
  return (path: string): string => {
    const value = getPath(dict, path);
    return typeof value === "string" ? value : path;
  };
}
