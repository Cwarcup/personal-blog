# cwarcup.com Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Next.js blog with a static, keyboard-themed job-hunting site on Cloudflare that leads with Curtis's Claude Code work.

**Architecture:** An Astro 5 project with `output: 'static'` builds plain HTML into `dist/`. Cloudflare Workers serves `dist/` as static assets, with `_redirects` for old URLs. Content lives in typed Astro content collections (`src/content/work/*.md`) and one site config (`src/data/site.ts`). The only client JS is a tiny keyboard-shortcut script.

**Tech Stack:** Astro 5, TypeScript, plain CSS (custom properties, no Tailwind), `@fontsource-variable/*` for self-hosted fonts, `@astrojs/sitemap`, Vitest plus `node-html-parser` for tests, Wrangler for Cloudflare.

**Spec:** `docs/superpowers/specs/2026-12-17-site-rebuild-design.md`

## Global Constraints

- Static output only. There is no server code, and the only JS is `src/scripts/shortcuts.ts`.
- Node ≥ 22 (local is 24). Astro 5.x, Wrangler 4.x.
- Open-to-roles copy, exactly: `Open to remote roles across North America.`
- Never mention excluded projects. Terms are listed in the gitignored `private/banned-terms.txt` (one per line), and the guard test enforces it. Do not add projects beyond the four case studies, the two client sites and the archive line.
- Strata council: general terms only. No building name, people, vendors, disputes or figures.
- GlassesCMS: no screenshots, and the store is not named. Use a diagram.
- Home Budget: no real figures. The image must use sample data.
- Keyboard theming must never hide content. Every keycap is a real `<a href>` that works without JS.
- Respect `prefers-reduced-motion`. Lighthouse performance, accessibility and SEO are about 100.
- Public repo: no personal data beyond the name, email and LinkedIn/GitHub that are already public.

## Review Focus

1. **Shortcuts firing at the wrong time.** Cmd/Ctrl+R must reload rather than go to the résumé. Typing in a field, or holding Alt/Shift, must not navigate. (Task 3 test.)
2. **Banned terms leaking** into the built HTML, `src/` content or image alt text. (Task 2 guard, run again after every content task.)
3. **The essay's old URL being swallowed** by the `/blog/*` catch-all instead of reaching the essay's new URL. (Task 6 test.)
4. **Status switched off** must render nothing: no empty pill and no leftover dot. (Task 4 test.)
5. **The printed résumé** must hide the nav, footer and shortcut hints. (Task 5 test.)

---

### Task 1: Scaffold Astro and clear out Next.js

**Files:**
- Delete: `pages/ components/ layouts/ lib/ scripts/ css/ data/ next.config.js jsconfig.json postcss.config.js tailwind.config.js prettier.config.js .eslintrc* package.json.bak` and the old `package.json`/`package-lock.json`. Keep `public/static/images/avatar.jpg`, `public/static/favicons/`, and the essay's images if any.
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `wrangler.jsonc`, `vitest.config.ts`, `src/pages/index.astro` (placeholder), `tests/build.test.ts`, `.gitignore` additions (`dist/`, `.wrangler/`, `private/`)

**Interfaces:**
- Produces the scripts `npm run dev`, `npm run build` (`astro build`) and `npm test` (`npm run build && vitest run`). Also produces the test helper `tests/helpers.ts` with `loadPage(path: string): HTMLElement`, which reads `dist/<path>/index.html` (or `dist/index.html` for `/`) and parses it with `node-html-parser`.

- [ ] **Step 1:** Run `git stash push -m "abandoned next14 upgrade"` to set aside the uncommitted Next 14 work (reversible), then run `git rm -r` on the delete list above.
- [ ] **Step 2:** Create the Astro project files. In `astro.config.mjs`, set `output: 'static'`, `site: 'https://cwarcup.com'`, `trailingSlash: 'ignore'` and the `@astrojs/sitemap` integration. In `wrangler.jsonc`, set `name: "cwarcup"`, `compatibility_date: "2026-12-01"` and `assets: { directory: "./dist", not_found_handling: "404-page" }`.
- [ ] **Step 3: Write the failing test** `tests/build.test.ts`, "home page builds": `loadPage('/')` has an `<h1>` whose text contains `Curtis Warcup`.
- [ ] **Step 4:** Run `npm test`. Expected: FAIL (the placeholder has no h1 text).
- [ ] **Step 5:** Make the placeholder `index.astro` render `<h1>Curtis Warcup</h1>`. Run `npm test`. Expected: PASS.
- [ ] **Step 6:** Commit with `chore: replace Next.js blog with Astro static scaffold`.

### Task 2: Site config, content schema and banned-terms guard

**Files:**
- Create: `src/data/site.ts`, `src/content.config.ts`, `private/banned-terms.txt` (gitignored; Curtis fills it in, and the executor seeds it from the spec's exclusions), `tests/privacy.test.ts`

**Interfaces:**
- Produces `site` (default export):
  ```ts
  { name: 'Curtis Warcup'; title: string; tagline: string; email: string;
    links: { github: string; linkedin: string };
    status: { enabled: boolean; text: 'Open to remote roles across North America.' };
    analyticsToken?: string /* import.meta.env.PUBLIC_CF_BEACON_TOKEN */ }
  ```
- Produces the `work` collection. Its schema: `title: string, summary: string (≤160 chars), order: number, stack: string[], role: string, sourceUrl?: url, figure: { src: string, alt: string, kind: 'diagram'|'screenshot' }`.

- [ ] **Step 1: Write the failing test** `tests/privacy.test.ts`, "no banned term appears in src or dist". It reads every term in `private/banned-terms.txt`, fails with a clear message if the file is missing, and checks every file under `src/` and `dist/` case-insensitively. Each match is reported with its file path.
- [ ] **Step 2:** Run it without the file. Expected: FAIL, "private/banned-terms.txt missing". Then create the file. Expected: PASS.
- [ ] **Step 3:** Write `site.ts` and `content.config.ts` as above. `npm run build` passes.
- [ ] **Step 4:** Commit with `feat: site config, work collection schema, privacy guard`.

### Task 3: Base layout, design tokens and keycap navigation

**Files:**
- Create: `src/layouts/Base.astro`, `src/styles/tokens.css`, `src/styles/global.css`, `src/components/KeycapNav.astro`, `src/components/Keycap.astro`, `src/scripts/shortcuts.ts`, `tests/shortcuts.test.ts`

**Interfaces:**
- Produces `Base.astro` props `{ title: string; description: string; path: string }`. It renders the meta tags, OG image `/static/images/twitter-card.png`, the analytics beacon only when `site.analyticsToken` is set, `<KeycapNav current={path}>` and a footer.
- Produces `SHORTCUTS: Record<string, string> = { h: '/', w: '/#work', r: '/resume', c: '/#contact' }` and `shortcutFor(e: Pick<KeyboardEvent,'key'|'metaKey'|'ctrlKey'|'altKey'|'shiftKey'>, target: { tagName: string; isContentEditable: boolean }): string | null`.
- Produces `Keycap.astro` props `{ key: string; href: string; label: string; current?: boolean }`. It renders `<a href aria-current><kbd>{key}</kbd> {label}</a>`.

- [ ] **Step 1: Write the failing tests** in `tests/shortcuts.test.ts`:
  - `shortcutFor({key:'r'}, {tagName:'BODY',isContentEditable:false}) === '/resume'`
  - `'R'` (uppercase, caps lock on) also gives `'/resume'`
  - `metaKey:true` or `ctrlKey:true` or `altKey:true` gives `null` (Cmd+R reloads)
  - `shiftKey:true` gives `null`
  - target `INPUT`, `TEXTAREA`, `SELECT` or contenteditable gives `null`
  - unknown key `'x'` gives `null`
- [ ] **Step 2:** Run `npx vitest run tests/shortcuts.test.ts`. Expected: FAIL.
- [ ] **Step 3:** Implement `shortcutFor`, and wire a single `keydown` listener in `Base.astro` that runs `location.assign`. Add a pressed-key flash only when motion is not reduced.
- [ ] **Step 4:** Tests PASS. In `dist/index.html`, every nav item is an `<a>` with a real `href` (add that assertion to `build.test.ts`).
- [ ] **Step 5:** Design pass (follow `frontend-design:frontend-design`). Dark and light themes via `prefers-color-scheme`. Keycap accent palette in `tokens.css`. One self-hosted display font plus a system body stack. Visible focus rings. Contrast AA or better.
- [ ] **Step 6:** Commit with `feat: base layout, keycap nav, keyboard shortcuts`.

### Task 4: Home page

**Files:**
- Modify: `src/pages/index.astro`
- Create: `src/components/Status.astro`, `WorkList.astro`, `HowIWork.astro`, `ClientWork.astro`, `CareerPath.astro`, `Contact.astro`; `tests/home.test.ts`

**Interfaces:**
- Consumes `site`, `getCollection('work')` sorted by `order`, and `Base.astro`.
- `Status.astro` renders nothing when `site.status.enabled` is false.

- [ ] **Step 1: Write failing tests** in `tests/home.test.ts`:
  - `#work` contains 4 links to `/work/<slug>`, in `order`
  - the status text equals `Open to remote roles across North America.` when it is enabled
  - when the status is disabled (the test builds with `STATUS_ENABLED=false`, which `site.ts` reads), there is no `[data-status]` element
  - `#contact` contains a `mailto:` link plus the GitHub and LinkedIn URLs from `site.links`
  - client work links to `https://straightflushplumbing.ca` and `https://rankinspence.ca` (check the first URL with Curtis before launch)
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Build the sections in the spec's order: hero (name, one-line pitch, status), selected work, "How I work with Claude" (custom skills, MCP servers, scheduled agents and meeting→minutes, described generically), client work, career path (Apple 7 yrs / team of 100+ → bootcamp → 14 Oranges → AI-native full-stack), archive line (`Older projects → github.com/Cwarcup`), contact.
- [ ] **Step 4:** Tests PASS, and the privacy test PASSES.
- [ ] **Step 5:** Commit with `feat: home page`.

### Task 5: Case studies and résumé

**Files:**
- Create: `src/content/work/home-budget.md` (order 1), `strata-council-toolkit.md` (2), `glasses-cms.md` (3), `whatsapp-mcp.md` (4); `src/pages/work/[slug].astro`; `src/pages/resume.astro`; `src/styles/print.css`; `public/work/*.svg` (diagrams for the council toolkit and GlassesCMS); `public/work/home-budget.png` (sample-data image); `tests/work.test.ts`, `tests/resume.test.ts`

**Interfaces:**
- Consumes the `work` schema from Task 2 and `Base.astro`.

- [ ] **Step 1: Write failing tests:**
  - each of the 4 `/work/<slug>` pages has an h1 equal to its `title` and an `<img>` with non-empty alt
  - `glasses-cms` and `strata-council-toolkit` have `figure.kind === 'diagram'`
  - only `whatsapp-mcp` may set `sourceUrl`
  - `/resume` has sections `#experience`, `#projects`, `#skills`, `#education`
  - `print.css` contains a `@media print` rule that hides `nav`, `footer` and `[data-shortcut-hint]`
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Write the case studies (problem → what I built → how I used Claude → result). Sources: the Claude artifact "Home budget dashboard" (described only, no figures), `~/code/council` (general terms only), `~/code/glasses-cms/README.md`, and the local diff in `~/code/whatsapp-mcp` (`git diff --stat` there). WhatsApp: say plainly it's a fork of the open-source server. Leave out `sourceUrl` until Curtis pushes a public fork.
- [ ] **Step 4:** Write the résumé from `~/code/latex-resume/resume.tex`, adding the four projects. Open every line Curtis must confirm (current role and dates) with a `<!-- CONFIRM -->` comment, and list them in the PR description.
- [ ] **Step 5:** Tests PASS, and the privacy test PASSES.
- [ ] **Step 6:** Commit with `feat: case studies and printable résumé`.

### Task 6: Kept essay and redirects

**Files:**
- Create: `src/pages/writing/from-apple-retail-to-remote-web-development.md` (moved from `data/blog/posts/…`, frontmatter adapted to a `Base`-wrapped layout), `public/_redirects`, `tests/redirects.test.ts`

**Interfaces:**
- Produces `_redirects` with, in this order:
  ```
  /blog/posts/from-apple-retail-to-remote-web-development  /writing/from-apple-retail-to-remote-web-development  301
  /blog/*   /  301
  /posts    /  301
  /tags/*   /  301
  /tags     /  301
  /tools    /  301
  /about    /  301
  /projects /#work  301
  /static/curtis_warcup_resume.pdf  /resume  301
  /static/Curtis_Warcup_Resume.pdf  /resume  301
  ```

- [ ] **Step 1: Write failing tests:** parse `dist/_redirects` with a first-match-wins resolver, `resolve(path): {to, status} | null`. Assert that the essay's old URL resolves to the `/writing/...` URL, `/blog/algo/fizzbuzz` resolves to `/`, `/projects` resolves to `/#work`, `/resume` resolves to `null`, and `dist/writing/from-apple-retail-to-remote-web-development/index.html` exists.
- [ ] **Step 2:** Run. Expected: FAIL.
- [ ] **Step 3:** Add the essay and `_redirects`. Remove `public/static/*resume*.pdf`.
- [ ] **Step 4:** Tests PASS. Commit with `feat: keep one essay, redirect old blog URLs`.

### Task 7: Verify and deploy to a preview URL

**Files:**
- Modify: `README.md` (how to run, edit the status, deploy)

- [ ] **Step 1:** `npm test` passes in full.
- [ ] **Step 2:** `npx astro preview` and check in the in-app browser: the keyboard shortcuts, light and dark themes, the mobile width, print preview of `/resume`, and JS disabled.
- [ ] **Step 3:** Run `npx lighthouse http://localhost:4321 --only-categories=performance,accessibility,seo --quiet --chrome-flags=--headless` on `/`, `/work/glasses-cms` and `/resume`. Expected: each category ≥ 95. Fix anything lower.
- [ ] **Step 4:** Run `npx wrangler deploy --dry-run`. Expected: succeeds and lists the `dist` assets.
- [ ] **Step 5:** Commit, push the branch, and open a PR listing every `<!-- CONFIRM -->` line.
- [ ] **Step 6 (Curtis):** In Cloudflare, create the Worker from the GitHub repo (Workers Builds: build `npm run build`, deploy `npx wrangler deploy`) and review the `*.workers.dev` URL. Add cwarcup.com to Cloudflare and switch its nameservers away from Vercel at the registrar. Set `PUBLIC_CF_BEACON_TOKEN`. Retire the Vercel project once DNS has moved.
