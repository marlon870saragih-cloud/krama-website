"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useT } from "@/lib/i18n";
import { trackEvent } from "@/lib/analytics";

/** Matches the 5s CSS timeline in globals.css: the curtain is gone by here. */
const ORIGIN_TOTAL_MS = 5000;
/**
 * How long the Hero's own reveal ladder still has to run once it starts —
 * four headline lines, description, CTA, plus the 1.15s each takes. The
 * `settling` state has to outlast this, or the delay offset disappears from
 * under a running animation and the whole Hero snaps into place at once.
 */
const ORIGIN_SETTLE_MS = 2600;
/** The quick way out when someone presses Skip. */
const ORIGIN_EXIT_MS = 320;

/**
 * THE ORIGIN — the wayang stage revealing itself.
 *
 * Two kinds of layer over the real Hero, which stays on screen underneath the
 * whole time and is never copied:
 *
 *   dark    theatrical blackout, fading across the whole sequence
 *   gates   two masked copies of the Hero's own backdrop, standing in for the
 *           gunungan, drawn toward the centre and then returning home
 *
 * Both reach opacity 0 before the overlay leaves, so by the closing frame the
 * overlay paints nothing at all and unmounting it is a no-op. That is what
 * finally removed the jump: an earlier version painted its own copy of the
 * stage, and although every CSS value matched, the copy and the Hero were
 * rasterised through different compositing paths — the Hero sits inside
 * `.screen-pane`, which carries a filter and `will-change`. Matching values
 * was not enough; not painting at all is.
 *
 * The gates are copies of their own source pixels, so when they arrive at
 * translateX(0) they line up exactly and dissolve without anything shifting.
 * There is no seam to hide because nothing was ever cut.
 *
 * Everything visible is CSS; this component only moves the state along. The
 * overlay is hidden by default and shown only once the pre-paint script
 * stamps `data-origin="play"`, so a failure of JavaScript leaves the visitor
 * with Home rather than a locked door.
 *
 *   play → settling → done        the curtain runs its course
 *   play → exiting → settling → done   someone pressed Skip
 *
 * `settling` is the state with no visuals of its own: the overlay is already
 * gone, and it exists only to keep the Hero's reveal offset alive until the
 * last line has finished arriving.
 */
export function OriginOverlay() {
  const pathname = usePathname();
  const t = useT();
  // Rendered identically on the server and the first client pass so hydration
  // matches; the effect below drops it when there is nothing to play.
  const [present, setPresent] = useState(true);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const after = (ms: number, fn: () => void) => {
    timers.current.push(setTimeout(fn, ms));
  };

  useEffect(() => {
    const root = document.documentElement;
    const playing = root.dataset.origin === "play";

    if (!playing) {
      // Nothing to play — leave on the next tick rather than during the
      // effect, while the markup is still `display: none` and invisible.
      after(0, () => setPresent(false));
    } else {
      after(ORIGIN_TOTAL_MS, () => {
        root.dataset.origin = "settling";
        setPresent(false);
        // Engagement, not a conversion: it separates visitors who watched the
        // opening from those who skipped it.
        trackEvent("origin_complete");
        after(ORIGIN_SETTLE_MS, () => {
          root.dataset.origin = "done";
        });
      });
    }

    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  // Only "/" opens with the curtain; a deep link must land on what was asked
  // for. Keeping the markup off other routes also keeps the master image out
  // of their CSS match set entirely.
  if (!present || pathname !== "/") return null;

  const skip = () => {
    // Emptied in place, not replaced: the effect's cleanup closes over this
    // exact array and would otherwise lose track of anything scheduled next.
    timers.current.splice(0).forEach(clearTimeout);
    const root = document.documentElement;

    // Rewind the Hero's offset to this moment. The reveals are timed from
    // page load, so an offset of "now" makes them begin immediately and still
    // arrive in their proper order, rather than all at once.
    root.style.setProperty("--origin-offset", `${Math.round(performance.now())}ms`);
    root.dataset.origin = "exiting";
    trackEvent("origin_skip");

    after(ORIGIN_EXIT_MS, () => {
      root.dataset.origin = "settling";
      setPresent(false);
      after(ORIGIN_SETTLE_MS, () => {
        root.dataset.origin = "done";
      });
    });
  };

  return (
    <div className="origin-overlay">
      <div aria-hidden="true" className="origin-layer origin-dark" />
      <div aria-hidden="true" className="origin-layer origin-gate--l">
        <div className="origin-gate__apron" />
        <div className="krama-stage origin-gate__face" />
      </div>
      <div aria-hidden="true" className="origin-layer origin-gate--r">
        <div className="origin-gate__apron" />
        <div className="krama-stage origin-gate__face" />
      </div>

      <button
        type="button"
        onClick={skip}
        className="origin-skip font-mono text-[0.68rem] tracking-[0.2em] uppercase"
      >
        {t.common.skip}
      </button>
    </div>
  );
}
