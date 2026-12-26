# clive-website

Official website for **Clive** — Hive blockchain CLI/TUI wallet.

## Documentation

- [design-system.md](./design-system.md) — Design system spec, tokens, layout, A11y
- [docs/HANDOFF.md](./docs/HANDOFF.md) — Implementation priorities, A11y test plan, build status
- [docs/OPEN_QUESTIONS.md](./docs/OPEN_QUESTIONS.md) — Outstanding decisions
- [docs/SEO_ASSETS.md](./docs/SEO_ASSETS.md) — Favicon, OG images, generation workflow

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm dev
```

Starts local dev server at `http://localhost:4321`.

## Build

```bash
pnpm build
```

Output goes to `dist/`.

## Preview

```bash
pnpm preview
```

## Tech stack

- [Astro 7](https://astro.build) — static site generator
- [Tailwind CSS 4](https://tailwindcss.com) — CSS-first, via `@tailwindcss/vite`
- [SolidJS](https://solidjs.com) — interactive islands (CopyButton, MobileNav, InstallTabs)
- TypeScript strict mode

## Project structure

```
clive-website/
├── public/
│   ├── _headers         # Unused on Vercel (headers live in vercel.json)
│   ├── _redirects       # Unused on Vercel
│   ├── favicon.svg
│   └── og-default.svg   # OpenGraph fallback image
├── src/
│   ├── components/      # Astro + SolidJS components
│   ├── config/
│   │   └── links.ts     # Centralized external URL registry (single source of truth)
│   ├── layouts/         # BaseLayout
│   ├── pages/           # File-based routing (index.astro, 404.astro)
│   └── styles/
│       ├── tokens.css   # Tailwind 4 @theme design tokens
│       └── global.css   # @import "tailwindcss" entry point
├── astro.config.mjs
├── vercel.json          # Vercel project config: build settings + headers
└── tsconfig.json
```

## Updating external links

All hardcoded URLs (GitLab, install scripts, Hive ecosystem) are registered in
`src/config/links.ts`. Edit that file when a URL changes — no grep needed.

## Deployment

Static build (`dist/`) — uploaded as-is, no SSR runtime required. Node >=22.23.4
at build time. Hosted on **Vercel**, configured in `vercel.json`.

### Vercel (production)

The Vercel project is connected to GitHub (`KKocot/clive-website`) — deploys
are triggered automatically:

- Push to `main` → **production deploy** (`https://clive-website-alpha.vercel.app`,
  later `clive.openhive.network` once DNS is wired).
- Push to any other branch → **preview deploy**.
- Pull request → preview deploy with a unique preview URL posted to the PR.

Manual CLI deploys are still available but unused in the standard flow:

- `pnpm deploy:vercel` — manual production deploy (bypasses Git).
- `pnpm deploy:vercel:preview` — manual preview deploy.

Build settings (auto-detected from `vercel.json`):

- Framework: Astro
- Build: `pnpm build`
- Output: `dist`
- Node: 22 (from `.nvmrc`)

Headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy,
Permissions-Policy, asset cache, sitemap content-type) are declared in
`vercel.json` — Vercel ignores `public/_headers` and `public/_redirects`.

Custom domain: Vercel dashboard → project → Settings → Domains → Add
`clive.openhive.network`. CF DNS: `CNAME clive.openhive.network →
cname.vercel-dns.com` (proxied off — DNS-only — for Vercel-managed SSL).
Verify `site` in `astro.config.mjs` matches before the first prod deploy so
sitemap links resolve correctly.

## Deploy notes

The `site` field in `astro.config.mjs` already points at
`https://clive.openhive.network`. Update it before the first production
deploy if the final domain changes.
