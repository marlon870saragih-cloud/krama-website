# Source assets

Master files that the site is built *from*, not files the site serves.

Nothing here is inside `public/`, so nothing here is downloadable by visitors
or shipped in a deploy — but it stays in version control, which is the point.

| File | Role |
|---|---|
| `krama-origin-hero.png` | Master plate for THE ORIGIN and the Hero backdrop. The browser is served `public/images/krama-origin-hero.webp` (304 KB), generated from this file. |

Regenerating the delivered WebP:

```
npx sharp-cli -i assets/krama-origin-hero.png -o public/images/krama-origin-hero.webp -f webp -q 84
```

Working material that is *not* version-controlled — the raw photographs, the
stock archives, the storyboard — stays in the project root and is listed in
`.gitignore`.
