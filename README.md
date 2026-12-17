# cwarcup.com

Personal site of Curtis Warcup. Static [Astro](https://astro.build) site, served by Cloudflare Workers static assets.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # builds, then runs the Vitest suite
```

`npm test` needs `private/banned-terms.txt` (gitignored, one term per line). The privacy test fails the build if any term appears in `src/`, `public/` or `dist/`.

## Edit content

- **Open-to-roles status:** `src/data/site.ts` → `status`. Set the `STATUS_ENABLED=false` environment variable to hide it without a code change.
- **Case studies:** `src/content/work/*.md`. `order` sets their position on the home page.
- **Résumé:** `src/pages/resume.astro`. Visitors save it as a PDF from the browser's print dialog.
- **Old URLs:** `public/_redirects`. The first matching rule wins.

## Deploy

Pushing to `main` deploys through Cloudflare Workers Builds (build: `npm run build`, deploy: `npx wrangler deploy`). To deploy by hand: `npm run deploy`. For Cloudflare Web Analytics, set `PUBLIC_CF_BEACON_TOKEN` at build time.
