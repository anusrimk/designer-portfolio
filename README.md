# Anusri Karmokar — Portfolio

Personal portfolio of Anusri Karmokar, product designer and UX strategist based in Mumbai. A single scrolling homepage (hero, selected works, a pinned digital archive, about, footer) plus a case study page for every project.

## Stack

- **Next.js 16** (App Router, Turbopack) and **React 19**. This Next.js version has breaking changes from older releases; check `node_modules/next/dist/docs/` before changing framework-level code (see `AGENTS.md`).
- **GSAP + ScrollTrigger** for scroll-driven motion on the homepage
- **Lenis** for smooth scrolling on every page
- **Tailwind CSS v4**, used mainly for its reset; almost all styling is plain CSS in `app/globals.css`
- Fonts via `next/font/local`: Playfair Display (serif) and Outfit (sans), bundled in `assets/fonts/` so builds don't depend on Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |

> If style changes stop showing up after `next.config.ts` changes (the dev server restarts itself), restart `npm run dev`.

## Project structure

```
app/
  layout.tsx            Root layout: fonts, metadata, custom cursor, smooth scroll
  page.tsx              Homepage and all of its GSAP scroll animations
  works/[slug]/         Case study pages for Selected Works
  project/[slug]/       Case study pages for the Archive
  globals.css           Design tokens and nearly all styles
  opengraph-image.tsx   Social preview image (1200×630), generated at build time
assets/fonts/           Site fonts (.woff2), plus .woff copies for the social preview (next/og can't read woff2)
components/             Page sections and shared UI
lib/
  works.ts              Selected Works content
  archive.ts            Archive content
  case-study.ts         Shared case study types
  cursor-preference.ts  Saved "Use default cursor" choice
  theme.ts              Light/dark theme: system default, saved choice
  smooth-scroll.ts      Access to the site-wide Lenis instance
public/
  works/<slug>/         Selected Works images
  archive/              Archive images
  Anusri-Karmokar-Resume.pdf
VOICE.md                Copywriting voice guide
```

## Editing content

Case studies are plain data. No component changes are needed to edit or add one.

- **Selected Works**: `lib/works.ts`. **Archive**: `lib/archive.ts`. Both use the `CaseStudy` type in `lib/case-study.ts`.
- Each case study has a `story` (key facts, plus an optional cover image and headline numbers), an `intro`, and a list of `sections`. `components/CaseStudyStory.tsx` lays them out. Without a cover, the page opens with type only.
- Sections are made of blocks: `p`, `quote` (a full-width dark statement), `list`, `flow` (steps drawn as a line), `questions` (large, on dark), `contrast` (two panels, e.g. found / changed) and `gallery` (one large image or an even pair, opening in a lightbox).
- Put images in `public/works/<slug>/` or `public/archive/` and reference them from the root, e.g. `"/archive/banking01.png"`. An optional `thumb` on a Selected Works item shows on hover in the homepage list.
- The Archive gallery is designed for **four cards** (four columns in `globals.css`, four flight paths in `app/page.tsx`). Each card shows its cover image, or its `questions` or `flow` if it has none. `cardPosition` on the cover picks what the tall crop keeps.
- **Renaming a slug changes the URL.** Add a redirect from the old path in `next.config.ts` so shared links keep working.
- **Resume**: replace `public/Anusri-Karmokar-Resume.pdf` (keep the filename) and every "Download Resume" link picks it up.

### Writing copy

Follow [`VOICE.md`](VOICE.md): designer-first positioning, results first, specific and in first person, British spelling, and no invented metrics. It ends with a prompt you can paste into Claude or ChatGPT.

## Theme

- Follows the visitor's system setting until they use the sun/moon button in the navbar. Their choice is then saved in the browser (`lib/theme.ts`).
- Dark colours are token overrides under `html[data-theme="dark"]` in `app/globals.css`. Use the tokens for anything on a light section, so it works in both themes.
- The Archive, About, "Worked with" and footer sections are dark in both themes.

## Motion

- **Tokens**: `--ease-out` and `--ease-in-out` in `:root` (`app/globals.css`). Use them for new UI motion.
- **Homepage scroll animations** live in one effect in `app/page.tsx`: works rows, watermark parallax, the morph circle, the dark-zone nav switch, the pinned Archive, and the footer name.
- **Hero portrait**: `components/HeroPortrait.tsx` cuts the portrait into its characters and draws them on a canvas, so they assemble on load, move away from the wand, and burst on click or tap. It only runs while something is moving. Tune the feel with the constants at the top of the file. If the portrait file changes, update `FILE` and `CELL` to match its size and character grid.
- **Archive**: `globals.css` holds the finished gallery, and `app/page.tsx` pins it and flies the title and cards in from outside. Tune the length with `end: "+=140%"`, and where each card comes from in `flights`. Below 1025px wide, each card swings in on its own instead.
- **Smooth scrolling**: `components/SmoothScroll.tsx`, mounted in the root layout. Read the instance with `getLenis()` from `lib/smooth-scroll.ts` (the lightbox uses it to pause scrolling).
- **Reduced motion** is respected everywhere: no smooth scrolling, no parallax or pinning (the Archive gallery is simply there), and entrances fade instead of moving.

## Deployment

Deployed on Vercel. Every push to `main` triggers a production deploy.
