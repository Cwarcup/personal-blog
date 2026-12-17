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

Every push to `main` deploys automatically. Cloudflare Workers Builds is connected to this repo: it runs `npm run build`, then `npx wrangler deploy`, to the `cwarcup` Worker, which serves cwarcup.com and www.cwarcup.com. Build logs are in the Cloudflare dashboard under Workers & Pages → cwarcup → Deployments.

To deploy by hand: `npm run deploy`. For Cloudflare Web Analytics, set `PUBLIC_CF_BEACON_TOKEN` as a build variable.
