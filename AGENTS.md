# Sri Sai Travels Ongole — Project Conventions

Every future edit in this repository **must** follow these guardrails (enforced automatically by `scripts/verify-site.mjs` on every `npm run build` and TypeScript `Record<Lang, ...>`):

1. **Full EN / TE / HI Localization:** Never hardcode user-facing English copy in components. Put shared UI strings in `src/data/uiCopy.ts` (navbar, `Services +` menu, footer, sub-pages, booking form) or `src/data/translations.ts` / `src/data/routes.ts` using `Record<Lang, ...>` so TypeScript fails the build if any language key is missing.
2. **Domain & Canonical URL:** Primary production URL is **`https://srisaitravelsongole.com`** (`www` 308 redirects to apex). Never re-introduce `vercel.app` URLs.
3. **Business Terminology & Vehicle Capacity:**
   - Strictly **`12+1 seater`** max (never `14-seater` or `17-seater`).
   - Do **not** use `"rental"` / `"rentals"` / `"AutoRental"` — use **Tempo Travels & Chauffeur-Driven AC Cars / Service**.
   - Do **not** mention `1996` (use **`30+ years experience`**).
4. **Exact Location Coordinates:** **`15.492883, 80.047844`** (`https://maps.google.com/?q=15.492883,80.047844`). Do not revert to `15.5057, 80.0499` or `maps.app.goo.gl`.
5. **Routes & Prerendering:** Every page path added in `App.tsx` must also be added to `scripts/prerender-routes.mjs` and `public/sitemap.xml` so direct refreshes return `200 OK`.
6. **Before Pushing:** Always pass `npm run lint && npm run build`.

