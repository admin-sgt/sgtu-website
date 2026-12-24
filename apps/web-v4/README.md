# @sgtu/web-v4

The v3 website design on **Next.js 16** (App Router, React 19, Turbopack). Same pages, content,
tokens and look as `apps/web-v3` (Astro); only the framework differs.

```bash
pnpm dev:v4      # http://localhost:4350
pnpm --filter @sgtu/web-v4 build
pnpm --filter @sgtu/web-v4 check    # tsc
pnpm --filter @sgtu/web-v4 media    # regenerate src/lib/media.ts after adding/removing an image
```

## Layout

| Path | What |
|---|---|
| `src/app/layout.tsx`, `globals.css` | Root layout; global CSS in cascade layers (design system, then `site`) |
| `src/app/(site)/` | Pages with the standard chrome (Header, Footer, AI assistant) |
| `src/app/(landing)/` | Campaign landing pages with their own chrome |
| `src/components/` | Components, each `Name.tsx` + `Name.module.css` |
| `src/data/`, `src/media/`, `src/lib/cms.ts` | Content, images and the Strapi loader, as in v3 |
| `src/styles/site.css` | Global utility classes: `wrap`, `wrap-wide`, `band`, `btn`, `kicker`, `more`, `cover`, `[data-hue]` |

## Conventions (how v3's Astro maps to Next)

- **Server components by default.** Only interactive parts are `"use client"`; keep them small and
  pass data in as props. Never import `@/data/schools` (or `@/lib/cms`) from a client component:
  it reads the CMS with a top-level `await` on the server.
- **Styles: CSS Modules**, one per component, holding the v3 `<style>` block unchanged. Class names
  keep their v3 spelling: `className={s["info-btn"]}`, `className={cx("wrap-wide", s.bar)}`
  (`cx` from `@/lib/cx`). Global classes from `site.css` and the design system are plain strings.
  `:global(.x)` works as it did in Astro, for classes passed to child components (`<Icon className="chev" />`).
  Every selector in a module needs a local class or id, so prefix bare element or attribute
  selectors with the component's root class.
- **State, not DOM scripts.** v3's `<script>` blocks become React state and event handlers; state
  classes become `cx(s.x, open && s["is-open"])`. Imperative code that owns a canvas or a
  third-party library (three.js) runs in `useEffect` with a ref and cleans up after itself.
- **Images**: `next/image` with the bundled import (`import photo from "@/media/x.jpg"`), the v3
  `sizes` value, and `priority` where v3 had `loading="eager"`. No `<picture>` wrapper is emitted.
  For "all images in a folder" use `media` / `mediaIn()` from `@/lib/media` (Next has no glob import).
- **Metadata**: `export const metadata = pageMeta({ title, description, path })` from `@/lib/meta`.
- **Tabs**: `useTabs` from `@/hooks/useTabs`. **Scroller**, **Icon**, **FinalCallout** are shared.
- Env: `STRAPI_URL`, `STRAPI_TOKEN` (server), `NEXT_PUBLIC_AI_SEARCH_URL` (browser).
