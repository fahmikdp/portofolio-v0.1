# Fahmi Kurnia Dwiputra — Portfolio

Clean, static-first engineering portfolio built with **Astro 5**, **Svelte 5**, and **Tailwind CSS v4**, configured for **Cloudflare Pages**.

## Project Structure

- `src/data/portfolio.ts` — Single source of truth for profile info, projects, experience, education, certifications, and skills. Edit this file to update content or add GitHub/Figma links per project.
- `src/layouts/BaseLayout.astro` — Document shell, metadata, fonts, and flash-free light/dark theme initialization.
- `src/pages/index.astro` — Main editorial page layout and print-friendly CV styling.
- `src/components/` — Interactive Svelte 5 islands:
  - `ProjectExplorer.svelte` — Discipline filter tabs (`All Work`, `Backend & Systems`, `Full-Stack & UI/UX`) and expandable architecture/UI notes.
  - `ThemeToggle.svelte` — Light/dark theme switcher persisted in `localStorage`.
  - `CopyEmailButton.svelte` — One-click clipboard copy with fallback.
- `public/_headers` — Cloudflare Pages security & immutable asset cache headers.

## Local Development

```bash
npm install
npm run dev
```

Build and typecheck before deploying:

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this repository to GitHub (`https://github.com/fahmikdp/portofolio-v0.1.git`).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select `portofolio-v0.1`.
3. Use these build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. `.node-version` is included so Cloudflare Pages uses Node 20+ automatically.
