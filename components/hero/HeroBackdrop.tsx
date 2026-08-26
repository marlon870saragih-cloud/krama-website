/**
 * The hero's visual: the wayang stage, full bleed, with its readability
 * scrims baked into the same element.
 *
 * THE ORIGIN no longer paints a copy of this. It only darkens it and slides
 * two masked gunungan across it, and by the closing frame every one of those
 * layers is fully transparent — so the moment the opening unmounts, these are
 * the pixels that were already on screen. The handover cannot shift anything
 * because nothing changes hands.
 *
 * A background image rather than `next/image` on purpose: the optimizer would
 * hand the Origin's gates a different derivative at a different scale, and
 * pixel identity is worth more here than a few kilobytes.
 */
export function HeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="krama-stage pointer-events-none absolute inset-0"
    />
  );
}
