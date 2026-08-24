# OneMind Landing Page

Next.js 14 (App Router) + TypeScript + CSS Modules. No UI framework —
plain, hand-tuned CSS so it stays easy to theme.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Requires internet access on first build/dev
run so Next.js can fetch Space Grotesk / Inter / JetBrains Mono from
Google Fonts (`next/font/google`) — normal for any Next.js site, just
flagging it in case your build environment is offline/sandboxed.

```bash
npm run build
npm start
```

## Where things are

- `app/layout.tsx` — fonts + page metadata
- `app/globals.css` — design tokens (`:root` variables), buttons, resets,
  scroll-reveal utility classes
- `components/` — one section per file, each with its own `.module.css`
- `lib/useReveal.ts` — small IntersectionObserver hook that powers the
  scroll-in animations (`.reveal` class)

## Links already wired up

- **Try It Free** buttons → `https://app.onemind.life`
- **Join the global chat** links → `/c/GLOBAL`

Both are defined as constants near the top of each component
(`APP_URL`) if you need to change them later — search the repo for
`app.onemind.life` to find every instance.

## Adding the demo video

Open `components/VideoDemo.tsx`. Drop your file at
`public/videos/onemind-demo.mp4` (or use a hosted URL) and set:

```ts
const videoSrc: string | null = "/videos/onemind-demo.mp4";
const posterSrc: string | null = "/videos/onemind-demo-poster.jpg";
```

Until then it shows an animated "coming soon" placeholder instead of a
broken player.

## Testimonials

`components/Testimonials.tsx` currently has clearly-labeled placeholder
quotes ("beta tester"). Swap in real quotes from actual early users
before launch — the section is written to work with 3–4 entries as-is.
Only keep the star ratings if they reflect real feedback.

## Theme

Two visual registers, intentionally bridged:

- **Paper mode** (white/teal-tint backgrounds) for most marketing
  sections — matches the request for a white-background site.
- **Panel mode** (`--ink-panel`, near-black deep teal) for the hero's
  decision-card, the video section, the "No accounts" band, and the
  footer — this is the same dark palette as the OneMind app UI, so the
  marketing site visually hands off to the product instead of feeling
  like a different brand.

All colors/fonts are CSS variables in `app/globals.css` — change the
palette in one place.

## Responsiveness

Every section has its own breakpoints in its `.module.css` (collapses
grids from 3–4 columns down to 2, then 1; nav collapses to a slide-down
mobile menu under 860px). Reduced-motion users get all animations
disabled automatically (`prefers-reduced-motion` in `globals.css`).
