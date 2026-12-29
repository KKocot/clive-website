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
│   ├── _headers         # Cloudflare Pages format; CSP differs from vercel.json
│   ├── _redirects       # Cloudflare Pages format; no rules defined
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
├── vercel.json          # Build settings + headers, applied only when hosted on Vercel
└── tsconfig.json
```

## Updating external links

All hardcoded URLs (GitLab, install scripts, Hive ecosystem) are registered in
`src/config/links.ts`. Edit that file when a URL changes — no grep needed.

## Deployment

The client hosts and deploys the site. This repository publishes nothing
automatically: pushes and pull requests do not trigger a deploy.

- Build: `pnpm build` (Node >=24)
- Output: `dist/` — static files, no SSR runtime required

### Response headers

Headers (CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy,
Permissions-Policy, asset cache, `.wasm` and sitemap content types) are defined
in `vercel.json`, which takes effect only when the site is hosted on Vercel. On
any other host, configure the same headers there.

## Deploy notes

- `site` in `astro.config.mjs` points at `https://clive.openhive.network`.
  Update it before building if the domain changes; sitemap links depend on it.
- Do not run the `deploy:vercel*` scripts without prior agreement: they would
  create a new Vercel project.
