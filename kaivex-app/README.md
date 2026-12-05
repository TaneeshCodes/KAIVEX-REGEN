# Kaivex — React / Next.js app

This folder turns the Kaivex landing page into a **Next.js 14 + TypeScript + Tailwind CSS** app with a shadcn-compatible structure, and uses the supplied `ReadingMorphCard` as the featured **services card**.

The original static site is still at `../index.html`. This app is the React version.

## What is here

```
kaivex-app/
├─ app/
│  ├─ globals.css          # Tailwind + the ported Kaivex styles
│  ├─ layout.tsx           # fonts, metadata, <body>
│  ├─ page.tsx             # landing page composition
│  └─ icon.png             # favicon
├─ components/
│  ├─ site/                # nav, hero, services, process, about, contact, footer, modal
│  └─ ui/
│     ├─ reading-morph-card.tsx   # the supplied component
│     └─ button.tsx               # shadcn button (scaffolding / ready to use)
├─ lib/
│  ├─ services.ts          # service content mapped onto the morph card
│  └─ utils.ts             # cn() helper used by shadcn
├─ public/
│  ├─ assets/hero-card-*.webp
│  ├─ kaivex-icon-trans.png
│  └─ White_clouds_drifting_in_sky_232d021e_1080p.mp4
├─ components.json         # shadcn CLI config
├─ tailwind.config.ts
├─ postcss.config.mjs
└─ tsconfig.json
```

## Run it

Node.js LTS is installed and the dependencies are already installed. To start the dev server:

```powershell
cd C:\Users\tanee\Desktop\KAIVEX\kaivex-app
npm run dev
```

Open <http://localhost:3000>.

Production check (this passes as of the last edit):

```powershell
npm run build
npm start
```

If you ever need to reinstall Node, use:

```powershell
winget install OpenJS.NodeJS.LTS
```

The project was built and checked with Node 26.14.0, npm 11.21.3, and Next.js 14.2.35.

## shadcn setup

The project already has the shadcn requirements:

- `components.json` with the `new-york` style, RSC, TSX, CSS variables, and the `@/*` alias
- `app/globals.css` with Tailwind directives and the shadcn HSL tokens
- `lib/utils.ts` with `cn()`
- `components/ui/` as the component destination
- `tailwindcss-animate`, `class-variance-authority`, `clsx`, `tailwind-merge`, and `lucide-react`

You can add more shadcn components normally:

```powershell
npx shadcn@latest add card
npx shadcn@latest add input
```

### Why `/components/ui`?

It is the path configured in `components.json`:

```json
"aliases": {
  "components": "@/components",
  "ui": "@/components/ui",
  "utils": "@/lib/utils",
  "lib": "@/lib",
  "hooks": "@/hooks"
}
```

The shadcn CLI writes new primitives to `components/ui`, and generated imports assume that location. Keeping the folder and alias intact means `npx shadcn add ...` works without path rewrites, and custom site components can live beside it in `components/site` without being overwritten.

## The services card

`components/site/services-section.tsx` renders one `ReadingMorphCard` as the featured service. The five service buttons on the left swap the card's:

- `title` / `author`
- `synopsis`
- four stats (the last one is `restOnly`, shown only on the dark face)
- five carousel scenes

All content lives in `lib/services.ts`. Edit that file to change copy, stats, tints, or image URLs.

The card is loaded with `next/dynamic` and `ssr: false` because it measures its hidden ghost layouts on mount. The skeleton in the same section reserves the card's size, so there is no layout shift while it hydrates.

`onResume` is wired to smooth-scroll to the contact section.

The card was verified in the browser: hover/focus opens the light face, the service buttons swap the card copy and scenes, the carousel arrows/dots advance, and the card closes back to the dark face. One small robustness change was made to the supplied component: after a re-measure mid-morph (new content, resize, or webfont load) it restarts the spring from its current value instead of freezing between faces.

### Images

The service carousel uses Unsplash images (all URLs were checked and return `200`). The hero and video assets are local files copied from the static site. If you want fully local service imagery, drop files into `public/services/` and replace the `img(...)` URLs in `lib/services.ts`.

## Notes

- The page keeps the original palette, Inter + Instrument Serif typography, hero collage, sky video band, contact video/form, solutions modal, and footer.
- Scroll reveals are handled by `components/site/reveal-effects.tsx` (IntersectionObserver + a passed-element safety net).
- `prefers-reduced-motion` is respected by the reveals, hero parallax, and the morph card.
- The solutions modal is managed by `components/site/solutions-modal.tsx` and opened from the hero's **Explore solutions** button.
