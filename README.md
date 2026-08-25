# KRAMA — kramain.com

Official website for KRAMA, an Indonesian creative technology studio.
Next.js (App Router) · TypeScript · Tailwind CSS v4 · CSS-only animation.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Phase status

**Phase 1 (done)** — navigation, hero, video integration, CTAs, responsive
behaviour, video fallback, SEO foundation, design system.
Everything else is scaffolding only; no other section is implemented yet.

## Where things live

| Path | Purpose |
| --- | --- |
| `lib/site.ts` | Brand, contact, navigation, hero copy, services. **Single source of truth** — never duplicate this data in a component. |
| `app/globals.css` | Design tokens (`@theme`) and the entrance/scroll animations. |
| `components/layout/Navbar.tsx` | Transparent nav that darkens and blurs on scroll. |
| `components/hero/Hero.tsx` | Hero composition and load choreography. |
| `components/hero/HeroVideo.tsx` | Video layer, masks, scrims, poster/reduced-motion fallback. |
| `public/video/krama-hero.mp4` | **Prototype asset** (Hailuo). Replace this file to swap in the production video. |
| `public/assets/krama-hero-poster.jpg` | Poster + fallback still, extracted from the video. |

## Replacing the hero video

Drop the new file in as `public/video/krama-hero.mp4` and regenerate the poster:

```bash
ffmpeg -y -ss 2.6 -i public/video/krama-hero.mp4 -frames:v 1 -q:v 4 -vf scale=1600:-2 public/assets/krama-hero-poster.jpg
```

If the new footage frames its subject differently, adjust `object-position` in
`components/hero/HeroVideo.tsx` — the current `99%` keeps the wayang and the
Hailuo watermark fully inside the crop at every breakpoint.

## Adding sections (Phase 2+)

Add the component under `components/sections/`, give its root the `id` already
declared in `sections` in `lib/site.ts`, and render it in `app/page.tsx`. The
navbar picks it up with no further edits.

Order: Hero → About / Philosophy → Services → Process → Selected Work →
Why KRAMA → Agentic AI → Final CTA → Footer.
