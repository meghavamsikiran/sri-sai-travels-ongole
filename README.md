# Sri Sai Travels Ongole — Web Application

Production website for **Sri Sai Travels, Ongole** (`https://srisaitravelsongole.com`), built with React 19, TypeScript, Vite, Tailwind CSS v4, and Framer Motion.

## Features
- Full **English / Telugu / Hindi** localization via `Record<Lang, ...>` dictionaries (`src/data/translations.ts`, `src/data/uiCopy.ts`, `src/data/routes.ts`).
- Dedicated prerendered SEO routes for `/about`, `/services`, `/gallery`, `/contact`, `/book`, and 4 flagship route guides.
- Interactive scroll-driven Route Atlas, Journey Timeline, Gallery Lightbox with keyboard/touch support, and WhatsApp quote builder.
- Automated build guardrails via `scripts/verify-site.mjs`.

## Commands
- `npm run dev` — Start local Vite dev server.
- `npm run lint` — Run Oxlint checks.
- `npm run build` — Type-check (`tsc -b`), bundle with Vite, prerender all SEO routes, and run `scripts/verify-site.mjs`.
- `npm run verify` — Run automated site verification checks against `src/`, `public/`, `scripts/`, and `dist/`.

## Adding Client Trip Photos
Drop `.jpg`, `.jpeg`, `.png`, or `.webp` files into `src/assets/trips/` and rebuild — Vite automatically includes them in the Client Trip Gallery.

See [AGENTS.md](./AGENTS.md) for required copy, domain, localization, and routing conventions.
