# Source assets

Master files that the site is built *from*, not files the site serves.

Nothing here is inside `public/`, so nothing here is downloadable by visitors
or shipped in a deploy — but it stays in version control, which is the point.

| File | Role |
|---|---|
| `krama-origin-hero.png` | Master plate for THE ORIGIN and the Hero backdrop. The browser is served two derivatives of this file: `public/images/krama-origin-hero.webp` (1672px, 304 KB) above 480px, and `public/images/krama-origin-hero-sm.webp` (1288px, 189 KB) at or below it. |

Both derivatives come from this one master, so the two never drift apart. The
phone cut exists because below 480px the stage is sized to `contain` and spans
exactly the viewport width: 430 CSS px at 3x asks for 1290 device pixels, and
1672 was 115 KB of detail no phone could resolve.

Regenerating the delivered WebPs:

```
npx sharp-cli -i assets/krama-origin-hero.png -o public/images/krama-origin-hero.webp -f webp -q 84
npx sharp-cli -i assets/krama-origin-hero.png -o public/images/krama-origin-hero-sm.webp -f webp -q 82 resize 1288
```

If either is regenerated, check that both still resolve through `--stage-src`
in `app/globals.css` and that the preloads in `app/page.tsx` still name them —
a preload that misses its breakpoint costs a second download of a stage the
visitor never sees.

Working material that is *not* version-controlled — the raw photographs, the
stock archives, the storyboard — stays in the project root and is listed in
`.gitignore`.
