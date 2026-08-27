# KRAMA — kramain.com

Official website for KRAMA, an Indonesian digital technology studio.
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · CSS-only animation.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Deploying is a separate story — see [deploy/README.md](deploy/README.md).

## Phase status

Phases 1–3 shipped the site: hero, THE ORIGIN opening, the seven screens,
ID/EN, GA4, structured data and the mobile pass. Phase 4 was the go-live
hardening pass — security headers, icons, metadata and production QA.

## How the site is put together

Every route renders the same `<ScreenStage />`. Which screen is visible comes
from the URL, not from which `page.tsx` did the rendering — so a route file's
real job is to carry its own metadata. Screens cross-fade rather than reload.

| Path | Purpose |
| --- | --- |
| `lib/site.ts` | Brand, domain and contact details. **Single source of truth** — never duplicate this in a component. |
| `lib/screens.ts` | The screen registry: ids, URLs, and the order the footer and sitemap follow. |
| `lib/data.ts` | Structured, language-independent data — the real projects on Work, the service and AI-use-case ids. |
| `locales/id.json`, `locales/en.json` | All visible copy, keyed by the ids above. Both files must stay in step. |
| `lib/seo.ts` | `pageMetadata()` — one title/description pair in, canonical + Open Graph + Twitter out. |
| `lib/analytics.ts` | The only file that talks to GA4, and the closed list of events. No-ops without a measurement ID. |
| `app/globals.css` | Design tokens (`@theme`), the screen transitions and THE ORIGIN. |
| `components/experience/` | The stage: screen navigation, panes, and the opening. |
| `components/screens/` | One component per screen. |
| `public/brand/` | The logo lockups and every icon size. `app/manifest.ts` and `app/layout.tsx` both point here. |
| `public/images/` | The stage art. `krama-origin-hero-sm.webp` is the phone cut, gated at 480px in CSS **and** in the preload on `/`. |

## Adding a screen

Add the id to `SCREEN_IDS` and `screenPathMap` in `lib/screens.ts`, write the
component under `components/screens/`, register it in `ScreenView`, and create
`app/<path>/page.tsx` exporting `pageMetadata()` and rendering `<ScreenStage />`.
The footer, the sitemap and the transitions pick it up with no further edits.

Copy goes in **both** `locales/id.json` and `locales/en.json` — a key present
in one and missing from the other is a runtime hole, not a type error.

## House rules

- No invented content. No portfolio, testimonial, client logo, statistic,
  price or certification that KRAMA cannot stand behind. `lib/data.ts` lists
  shipped work only.
- `public/` holds what the site ships. Working files — source art, exports,
  reference images — stay at the repo root and are gitignored.
- Animation is CSS. No Framer Motion, no GSAP.
