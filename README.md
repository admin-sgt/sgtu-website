# SGT University website — design system and Astro workspace

New website for sgtuniversity.ac.in, built on the **SGTU Brand Book v1** (Nov 2026,
`SGTU Brand Book v1.pdf` in this folder). One landing page plus microsites for the 19
faculties, centres of excellence, departments, clubs and offices, all on one domain.

This step delivers the **design system** and the **project setup**. Pages are scaffolds:
no landing or microsite page has been designed yet.

```bash
pnpm install
pnpm dev               # website            http://localhost:4321
pnpm dev:styleguide    # design-system docs http://localhost:4322
pnpm dev:all           # Postgres + Strapi CMS :1337 + web-v3 :4330 (scripts/dev.sh --help)
pnpm tokens            # regenerate colour tokens after editing palette.ts
pnpm build             # build both apps (sequential)
pnpm check             # astro check in both apps
```

Node 22.12+ (the token script runs TypeScript directly, so 22.18+ for `pnpm tokens`), pnpm 12.

## Workspace

| Path | Package | What |
|---|---|---|
| `packages/design-system` | `@sgtu/design-system` | Tokens, base CSS, 48 Astro components, brand assets, UI icons |
| `apps/web` | `@sgtu/web` | The website: landing page + every microsite, routed from the site registry |
| `apps/styleguide` | `@sgtu/styleguide` | Design-system reference: foundations, components, microsite rules (noindex) |

### Design system

| Path | What |
|---|---|
| `src/tokens/palette.ts` | Brand colours exactly as in the brand book (p21–22). **Source of truth** |
| `scripts/build-tokens.ts` | Generates `src/tokens/generated/colors.css`: tints (90/70/40/10 %), neutrals, text-safe `-strong` shades, `[data-accent]` blocks. Prints a contrast report |
| `src/tokens/core.css` | Type scale, spacing, layout, radius, elevation, motion, z-index |
| `src/tokens/semantic.css` | Semantic roles per surface (`data-surface="light|muted|tint|brand|deep|ink"`) |
| `src/styles/` | Fonts (Fraunces with opsz axis + Inter, self-hosted), reset, base type, layout primitives (`.container .stack .cluster .grid .split .section`), `.prose`, forms |
| `src/components/` | `brand/` Logo, SiteLockup, Mascot · `primitives/` Button, Tag, Icon, Img, TitlePair, Callout, MetaList · `layout/` Section, SectionHeader, PageHeader, ColourField, BaseHead · `blocks/` Hero, CtaBanner, ImageText, Notice, AnnouncementBar · `content/` cards, StatGroup, Quote, Steps, Accordion, Tabs, DataTable, Media, Gallery, VideoEmbed, LogoWall · `navigation/` SiteHeader, SiteFooter, Breadcrumbs, SubNav, Pagination, SkipLink · `forms/` |
| `src/assets/brand/` | Logo (full/stacked × positive/negative/mono), crest, NAAC shield, mascot — extracted as vectors from the brand book PDF |

Import components by path: `import Button from "@sgtu/design-system/components/primitives/Button.astro"`,
and the stylesheet once per app: `import "@sgtu/design-system/styles.css"`.

### Microsites

`apps/web/src/content/sites.json` is the site registry (an Astro content collection,
schema in `src/content.config.ts`). One entry per site sets its `path`, lockup name,
`accent`, parent and navigation; `[...site].astro` builds a home for each, and
`SiteLayout` renders the right header, lockup, accent and footer band. URLs keep today's
`/{school}` paths; centres live at `/centres/{slug}`, clubs at `/clubs/{slug}`.
Later the collection can load from Strapi without changing pages.

Faculty accents follow their cluster: health = Mint, science/tech = Sky, business/law =
Gold, arts/media/education = Magenta. Centres default to Purple, clubs to Coral.

## Rules the code enforces

- Components use semantic tokens only; colour comes from the surface and the accent.
- Primary actions and links stay SGTU Blue on every microsite; the accent is decoration.
- Logo never below the brand book's digital minimum (full 320 px, stacked 160 px).
- No inline scripts or styles in the website build (`inlineStylesheets: "never"`,
  `assetsInlineLimit: 0`), so a strict CSP works. Only JSON-LD data blocks are inline.
- JavaScript only in SiteHeader (panels, drawer, search dialog), Tabs and VideoEmbed.

## Decisions that differ from the brand book (confirm with Brand Communication)

1. **White on Cyan is not used.** The brand book (p23) marks it acceptable; it is 2.5:1 and
   fails WCAG AA. Cyan is used for edges, lines and fills behind Almost Black text.
2. **Body copy is Inter Regular (400), not Light (300)**, for on-screen legibility at 16–17 px.
3. **Neutral greys and `-strong` text shades are added**; the brand book has none. All are
   derived from brand colours (see `build-tokens.ts`).
4. **Logo artwork blue is `#005ca8`**, slightly different from the palette's SGTU Blue
   `#0063a8`. The artwork is used as supplied.

## Open items

- Official logo, mascot and icon SVG/PNG masters from Brand Communication (current files
  are extracted from the PDF; the SGTU icon set on p46 is not yet available as SVG).
- Unit naming: the brand book's lockup example says "School of …", the current site
  "Faculty of …". The registry uses "Faculty of …" until confirmed.
- Brand positioning tagline (brand book p6–7 is a placeholder).
- Site search engine (architecture doc §10) — `SearchForm` only needs an action URL.
- Hosting, CSP headers, Strapi loader for the registry and pages: not part of this step.
