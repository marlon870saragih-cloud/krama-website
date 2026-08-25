"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * One "page" of the one-screen experience. `mode="enter"` starts off-screen
 * and animates in on mount; `mode="exit"` starts in place and immediately
 * animates out — the parent unmounts it once the CSS transition finishes.
 */
export function ScreenPane({ children, mode }: { children: ReactNode; mode: "enter" | "exit" }) {
  const [phase, setPhase] = useState<"enter-from" | "enter-to" | "exit">(
    mode === "enter" ? "enter-from" : "exit",
  );

  useEffect(() => {
    if (mode !== "enter") return;
    const raf = requestAnimationFrame(() => setPhase("enter-to"));
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  return (
    <div className="screen-pane" data-phase={phase} data-exiting={mode === "exit" || undefined}>
      {children}
    </div>
  );
}
