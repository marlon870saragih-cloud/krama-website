"use client";

import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { isScreenPath, screenFromPath, screenPath, type ScreenId } from "@/lib/screens";

/** Must match the CSS transition duration on `.screen-pane` in globals.css. */
const TRANSITION_MS = 700;

type ScreenNavContextValue = {
  current: ScreenId;
  /** Set only while a transition is in flight; the exiting screen. */
  previous: ScreenId | null;
  navigate: (id: ScreenId) => void;
};

const ScreenNavContext = createContext<ScreenNavContextValue | null>(null);

/**
 * Derives the active screen from the URL (via Next's router, so back/forward
 * and direct links to /work, /services, etc. all work natively) and tracks
 * the just-left screen for one transition cycle so both panes can be
 * rendered together while the cinematic swap plays out.
 */
export function ScreenNavProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const current = screenFromPath(pathname);

  const [previous, setPrevious] = useState<ScreenId | null>(null);
  const prevPathRef = useRef(pathname);
  const clearTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (prevPathRef.current === pathname) return;
    const leftPath = prevPathRef.current;
    prevPathRef.current = pathname;
    // Arriving from a Samarinda landing page there is no screen to animate
    // out — `screenFromPath` would answer "home" and the stage would fade a
    // Home screen the visitor never saw.
    if (!isScreenPath(leftPath)) {
      setPrevious(null);
      return;
    }
    setPrevious(screenFromPath(leftPath));
    clearTimeout(clearTimerRef.current);
    clearTimerRef.current = setTimeout(() => setPrevious(null), TRANSITION_MS);
    return () => clearTimeout(clearTimerRef.current);
  }, [pathname]);

  const navigate = (id: ScreenId) => {
    if (id === current) return;
    router.push(screenPath(id), { scroll: false });
  };

  return (
    <ScreenNavContext.Provider value={{ current, previous, navigate }}>
      {children}
    </ScreenNavContext.Provider>
  );
}

export function useScreenNav() {
  const ctx = useContext(ScreenNavContext);
  if (!ctx) throw new Error("useScreenNav must be used within ScreenNavProvider");
  return ctx;
}
