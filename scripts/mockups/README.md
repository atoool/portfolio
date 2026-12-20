# App screen mockups

Every app screenshot on the site is generated here from HTML and CSS, so they share one look:
the portfolio's dark, warm backdrop, a caption in Geist and Instrument Serif, and a phone,
browser, desktop or TV frame.

- `kit.mjs` and `kit.css`: frames and UI building blocks. Phone UI is written in iPhone points (390 wide).
- `apps/*.mjs`: one entry per app (`id` matches the archive id), each with its screens.
- `apps/00-live.mjs`: Voicenotes, Buy Me a Coffee and Biolink use their official store screenshots
  from `store/`, unchanged, placed on the backdrop.

Render all apps, or only some:

```bash
node scripts/mockups/render.mjs
node scripts/mockups/render.mjs vcare-app-car-wash nesto-dubai
```

Output goes to `public/img/apps/<id>-<n>.webp`, and `src/data/screens.ts` is rewritten with the list
of screens per app. Rendering uses the installed Google Chrome through `playwright-core`; set
`CHROME_PATH` to use another Chromium.
