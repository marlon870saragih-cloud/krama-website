"use client";

import { useScreenNav } from "./ScreenNavProvider";
import { ScreenPane } from "./ScreenPane";
import { ScreenView } from "./ScreenView";

/**
 * The one-screen stage: renders the active screen, and — for the brief
 * transition window — the screen just left, so the cinematic swap has both
 * ends to animate between. Mounted identically by every route's page.tsx;
 * `ScreenNavProvider` (in the root layout) derives which screen is "active"
 * from the current URL, so this component's output is the same regardless
 * of which page.tsx rendered it.
 */
export function ScreenStage() {
  const { current, previous } = useScreenNav();

  return (
    <div className="relative h-[100svh] w-full overflow-hidden">
      {previous && (
        <ScreenPane key={`exit-${previous}`} mode="exit">
          <ScreenView id={previous} />
        </ScreenPane>
      )}
      <ScreenPane key={`enter-${current}`} mode="enter">
        <ScreenView id={current} />
      </ScreenPane>
    </div>
  );
}
