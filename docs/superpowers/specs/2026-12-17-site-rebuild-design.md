# cwarcup.com rebuild — design

## Intent

cwarcup.com becomes a job-hunting site. The old blog is no longer used. A recruiter or hiring manager should understand within 30 seconds who Curtis is, what he has built and how to reach him, and should remember the site afterwards.

The headline is "a developer who builds real tools with Claude Code". Client work and the Apple management background back that up.

## Goals

- One-page home: intro, "open to roles" status, four featured case studies, career path, contact.
- Four case studies, each covering the problem, what he built, how he used Claude, and the result:
  1. **Home Budget**: a household budget dashboard built as a Claude Duet data artifact.
  2. **Strata council toolkit**: tools that turn years of a volunteer council's email, chat, minutes and bylaws into something searchable and queryable. Includes search, a relationship graph, bylaw lookups with citations, and minutes drafted from meeting recordings. **Described in general terms only:** no building name, people, vendors, disputes or figures.
  3. **GlassesCMS**: replaces a 1996 Access application for a retail optical store. Covers customers, prescriptions, 127K SKUs, 630K historical orders, invoicing with GST/PST, and a full Access→Postgres migration. Built with Next.js 16, Prisma and Postgres. **No screenshots, and the store is not named.** Show it with an architecture/migration diagram instead.
  4. **WhatsApp MCP (fork)**: forked an open-source WhatsApp MCP server and changed it to fit his own setup (bridge connection handling, webhooks, audio, a macOS launchd install). Presented honestly as a fork with his changes.
- A **"How I work with Claude"** section listing his custom skills, MCP servers and workflow (search over his own records, meeting-to-minutes, scheduled agents), as concrete evidence for AI-native roles.
- **Client work** strip: Straight Flush Plumbing, Rankin Spence Group (live links).
- **Résumé as an HTML page** that prints to a clean one- to two-page PDF, replacing the stale PDF. No current résumé exists: write it fresh, starting from the June 2025 LaTeX résumé (`~/code/latex-resume`) and adding the Claude Code work above. Curtis confirms his current role and dates during copy review.
- **Open-to-roles status**: "Open to remote roles across North America." A single config value turns it on or off.
- **Career path**: Apple (7 years, team of 100+), bootcamp, 14 Oranges (PHP/WordPress, Ubuntu servers), then AI-native full-stack work.
- Keyboard identity: navigation drawn as keycaps that respond to keys (`H` home, `W` work, `R` résumé, `C` contact). Mouse and touch work normally.
- Hosted on Cloudflare as a static site, deployed from GitHub on push to `main`. Domain moves from Vercel.

## Non-goals

- Blog, tags, comments, newsletter, RSS, search, MDX tooling, Next.js.
- A CMS. Content lives in Markdown and data files in the repo.
- The older bootcamp projects as cards. They get one "Archive" line linking to GitHub.

## Anti-goals (failure even if it works)

- Any mention of excluded projects, which the owner has listed privately. The builder must not add projects beyond the ones named here.
- Specifics about the strata council (names, building, money, disputes).
- Personal financial figures from the budget dashboard. Use a blurred or sample-data screenshot only.
- A gimmick that slows a recruiter down: keyboard theming must never hide content or need a key press to read anything.
- Shipping JavaScript a recruiter has to wait for. The page should be essentially static HTML.

## Constraints

- Static output only. Cloudflare Workers with static assets (`wrangler.jsonc`, `assets.directory = ./dist`), connected through Workers Builds. Free tier.
- Must pass Lighthouse at about 100 for performance, accessibility and SEO. Respect `prefers-reduced-motion`. Full keyboard and screen-reader access.
- Keep old URLs from 404ing: `/blog/*`, `/posts`, `/tags/*`, `/tools` redirect (301) to `/` or the archive using a Cloudflare `_redirects` file. The one kept essay ("From Apple retail to remote web development") keeps a page, at a new URL that its old one redirects to.
- Repo is public: no private data in content or commit history.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **Astro, static output** (chosen) | Component authoring and Markdown content, zero JS by default, first-class Cloudflare deploy. One dependency tree to keep current. |
| Hand-written HTML/CSS | Nothing to upgrade ever, but case studies and the résumé page become copy-paste. |
| Hugo / Eleventy | Static too, but blog-shaped and templating-language-based. Less natural than Astro for a one-pager with a few rich pages. |
| Finish the Next 14 upgrade | Keeps a framework the site no longer needs and a template it has outgrown. Rejected by owner. |

Chosen by Curtis: Astro on Cloudflare.

## Decided with Curtis

- Purpose: job hunting.
- Platform: static site on Cloudflare, no Next.js.
- Concept: keycap-themed one-pager with case studies, HTML résumé, open-to-roles status.
- Lead with Claude Code work. Feature all four case studies above. WhatsApp MCP is a fork he modified.
- Résumé gets rewritten as part of this work. Open to any remote role in North America. No GlassesCMS screenshots.

## Left to the builder (Claude's calls, flagged for review)

- Start the new site in a fresh branch, replacing the repo contents. The old Next.js code stays in git history. The uncommitted Next 14 upgrade on `nextjs-update` is abandoned.
- Visual design: dark and light themes, a keycap accent palette, one display font plus a system body font, self-hosted. No Tailwind template look.
- Case study pages at `/work/<slug>`, written from what exists in each repo. Curtis reviews every line of copy before launch.
- Screenshots: Home Budget with sample or blurred data only. GlassesCMS and the council toolkit are shown as diagrams, not screenshots.
- Analytics: Cloudflare Web Analytics (cookie-free). Drop Google Analytics and Plausible.
- Sources: Home Budget is a Claude artifact (private). The council toolkit is a local folder with no repo. GlassesCMS is a private GitHub repo. The WhatsApp MCP fork's changes are local and uncommitted. So only the WhatsApp fork can link to source, and only once his changes are pushed to a public fork. The others get no "View source" link.
- Domain: cwarcup.com is registered through Tucows and uses Vercel nameservers. Launch order: deploy to a `*.workers.dev` URL, review it, add the domain to Cloudflare and switch nameservers (no registrar transfer needed), then retire the Vercel project.
- URLs: the kept essay moves to `/writing/from-apple-retail-to-remote-web-development`, and its old `/blog/posts/...` URL 301s there. This rule is listed first, because in `_redirects` the first matching rule wins. All other `/blog/*`, `/posts`, `/tags/*` and `/tools` go to `/` with a 301. There is no archive page: the home page has one "Archive" line linking to the old repo history and GitHub.
- Contact: mailto plus LinkedIn and GitHub. A Worker contact form and an "Ask about Curtis" AI box are deferred to a later phase.
