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
- [SolidJS](https://solidjs.com) — interactive islands (BlogPosts, CopyButton, NavbarModeSwitch, TypewriterText, WorkflowTabs)
- TypeScript strict mode

## Project structure

```
clive-website/
├── public/
│   ├── _headers         # Response headers, Cloudflare Pages format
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
in two files: `vercel.json`, applied only on Vercel, and `public/_headers`
(copied to `dist/`), applied only by hosts that read the Cloudflare Pages format.
On any other host, configure the same headers there.

When changing the CSP, update both files: the policy must be identical.

## Deploy notes

- `site` in `astro.config.mjs` points at `https://clive.openhive.network`.
  Update it before building if the domain changes; sitemap links depend on it.
- Do not run the `deploy:vercel*` scripts without prior agreement: they would
  create a new Vercel project.
