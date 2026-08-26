/**
 * Single source of truth for KRAMA brand, contact and media config.
 * Never hardcode any of this inside a component — import from here.
 *
 * Visible copy (nav labels, headlines, service/AI text) lives in
 * `locales/id.json` and `locales/en.json` instead — see `lib/i18n.tsx`.
 */

export const site = {
  name: "KRAMA",
  /** Positioning line — used in the footer and as the OG image subtitle. */
  descriptor: "Digital Technology Studio",
  domain: "kramain.com",
  url: "https://kramain.com",
  /** Homepage meta description. Indonesian, matching the site's default locale. */
  description:
    "KRAMA membangun website, aplikasi bisnis, dan sistem berbasis AI yang bekerja di balik operasional perusahaan.",
  /**
   * Kept a literal rather than `new Date()` so the statically generated HTML
   * and the hydrated client can never disagree on it.
   */
  copyrightYear: 2026,
} as const;

export const contact = {
  company: "KRAMA",
  street: "Jl. Abdul Azis Samad No. 59B",
  city: "Samarinda",
  country: "Indonesia",
  /** Local format, for display. */
  phone: "087785233624",
  /** E.164 without the plus, for wa.me / tel: links. */
  phoneIntl: "6287785233624",
  website: "https://kramain.com",
} as const;

/**
 * Google Maps is addressed by search query, never by hand-picked lat/long —
 * inventing coordinates would put the pin in the wrong place. `output=embed`
 * is the keyless embed, so no Maps API billing is involved.
 */
const mapsQuery = encodeURIComponent(
  `${contact.street}, ${contact.city}, ${contact.country}`,
);

export const links = {
  tel: `tel:+${contact.phoneIntl}`,
  mapsEmbed: `https://www.google.com/maps?q=${mapsQuery}&output=embed`,
  maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
} as const;

/*
 * The hero video and its poster were retired in Phase 2C, when the Hero moved
 * to the wayang stage image so THE ORIGIN could end on exactly the frame the
 * Hero begins with. Both files are still in `public/` in case that decision is
 * revisited; the config entries are gone because nothing imported them, and a
 * pointer nothing follows is worse than no pointer.
 *
 *   public/video/krama-hero.mp4        2.6 MB
 *   public/assets/krama-hero-poster.jpg  68 KB
 */
