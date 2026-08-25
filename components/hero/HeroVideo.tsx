"use client";

import { useEffect, useRef, useState } from "react";
import { media } from "@/lib/site";

/**
 * Cinematic backdrop for the hero.
 *
 * Layout: a right-hand panel on desktop, a bottom band on mobile — both
 * feathered into the page background with a mask so there is no hard edge,
 * and both wide enough that `object-fit: cover` never crops into the Kayonan.
 *
 * Degradation: `poster` covers the pre-play frame; a decode/network failure
 * swaps in the same still permanently; reduced-motion users get the still and
 * no playback.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);
  const [stillOnly, setStillOnly] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      setStillOnly(query.matches);
      const video = videoRef.current;
      if (!video) return;
      if (query.matches) video.pause();
      else void video.play().catch(() => {});
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  const showStill = failed || stillOnly;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {/* Media frame: bottom band on mobile, right panel from lg up. */}
      <div
        className="absolute inset-x-0 bottom-0 h-[42svh] [mask-image:linear-gradient(to_top,black_58%,transparent_100%)] md:h-[56svh] lg:inset-y-0 lg:right-0 lg:left-auto lg:h-full lg:w-[66%] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_38%)]"
      >
        {showStill ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={media.heroPoster}
            alt=""
            className="h-full w-full object-cover [object-position:99%_50%]"
          />
        ) : (
          <video
            ref={videoRef}
            className="h-full w-full object-cover [object-position:99%_50%]"
            src={media.heroVideo}
            poster={media.heroPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            onError={() => setFailed(true)}
          />
        )}
      </div>

      {/* Readability scrim — keeps the left column dark without flattening the video. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--color-ink)_0%,color-mix(in_srgb,var(--color-ink)_88%,transparent)_34%,transparent_66%)]" />
      {/* Vertical settle: navbar area and the very bottom stay grounded. */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--color-ink)_70%,transparent)_0%,transparent_22%,transparent_72%,color-mix(in_srgb,var(--color-ink)_75%,transparent)_100%)]" />
    </div>
  );
}
