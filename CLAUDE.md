# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev      # Start development server (Turbopack, outputs to .next/dev)
npm run build    # Production build (Turbopack by default)
npm run start    # Start production server
npm run lint     # Run ESLint directly (next lint was removed in v16)
```

No test runner is configured.

## Architecture

This is a **Next.js 16** app using the App Router (`app/` directory). Entry points:

- `app/layout.tsx` — root layout, sets fonts and HTML shell
- `app/page.tsx` — home route (`/`)
- `app/globals.css` — Tailwind v4 global styles (imported via `@import "tailwindcss"`)

Path alias `@/*` maps to the project root.

## Next.js 16 Breaking Changes

**Before writing any code**, read the relevant guide in `node_modules/next/dist/docs/`. Key v16 changes that differ from training data:

### APIs that are now async-only (sync access removed)
`cookies()`, `headers()`, `draftMode()`, route `params`, and page `searchParams` must all be awaited. Run `npx next typegen` to generate `PageProps`/`LayoutProps`/`RouteContext` helpers.

### `middleware` → `proxy`
Rename `middleware.ts` → `proxy.ts` and the exported function to `proxy`. The `edge` runtime is not supported in `proxy`; keep `middleware.ts` if you need edge runtime.

### Routing changes
- `next lint` command removed — use ESLint CLI directly (`eslint .`)
- Parallel route slots require explicit `default.js` files or builds fail
- PPR now uses `cacheComponents: true` in `next.config.ts` (not `experimental.ppr`)

### Caching API changes
- `revalidateTag(tag)` now requires a second `cacheLife` profile argument: `revalidateTag('posts', 'max')`
- `cacheLife` and `cacheTag` are stable — drop the `unstable_` prefix
- New `updateTag` (Server Actions only) for immediate cache invalidation
- New `refresh()` from `next/cache` to refresh the client router from a Server Action

### `next/image` breaking changes
- Local images with query strings require `images.localPatterns.search` config
- `images.minimumCacheTTL` default changed from 60s → 14400s (4h)
- `images.qualities` default is now `[75]` only
- `images.domains` deprecated — use `images.remotePatterns`
- `next/legacy/image` deprecated — use `next/image`

### Removed APIs
- `serverRuntimeConfig` / `publicRuntimeConfig` — use `process.env` / `NEXT_PUBLIC_` env vars
- `experimental.dynamicIO` → renamed to `cacheComponents`
- `devIndicators.appIsrStatus`, `buildActivity`, `buildActivityPosition` removed
- AMP support fully removed
- `unstable_rootParams` removed

### Turbopack is now default
Both `next dev` and `next build` use Turbopack. Custom `webpack` configs will break builds — use `--webpack` flag to opt out, or migrate to Turbopack config. `turbopack` config moved from `experimental.turbopack` to top-level `turbopack` in `next.config.ts`.

### Concurrent dev/build
`next dev` outputs to `.next/dev` (not `.next`). Turbopack trace: `npx next internal trace .next/dev/trace-turbopack`.
