# School microsites

Each school's microsite home is one content file here:

| File | Page now | Subdomain later |
|---|---|---|
| `business.ts` | `/business` | business.sgtuniversity.ac.in |
| `engineering.ts` | `/engineering` | engineering.sgtuniversity.ac.in |
| `law.ts` | `/law` | law.sgtuniversity.ac.in |
| `design.ts` | `/design` | design.sgtuniversity.ac.in |

`/design` has its own layout: `src/pages/design.astro`, `src/components/design/` and
`src/styles/school-design.css`. Its content is still `design.ts`, edited like any other school's; the asterisks in
titles are ignored there, because that page sets its headings by weight instead of italics.

`/business` has its own layout too: `src/pages/business.astro`, `src/components/business/` and
`src/styles/school-business.css`. Its content is still `business.ts` and `data/programmes.ts`, edited as before.
- **Companies**: the cards under the hero are the careers block's `recruiters` and the `org` of each of its `alumni`.
  A company's logo is matched by name in `src/components/business/logos.ts`; without one its name is set in type.
- **Partners** show their logos only, found the same way; the name and note are in the logo's alternative text. A partner
  university gets its line on the map once its place is in `src/components/business/world.ts`.
- **The figures** in About are beads on a counting frame, up to 20 on a rod; "100%" is a full rod. A larger number is
  shown without beads.
- **Dean**: the cut-out at the table is `faculty/dean-cm.cutout.webp`, made from `dean-cm.jpg`. With a new photo and no
  `.cutout.webp` of the same name, the photo hangs on the wall as it is.
- **Faculty** appear in the order of the list, in slides that follow from how many there are. Local copies of the
  photographs are in `src/media/schools/business/faculty/`, under the live site's file names (spaces as hyphens).
- **Student life** shows the student-life items and the news together, each story once.
- **Programmes**: the plan is drawn from each programme's `duration`. If programmes are added or removed, the live hero
  follows, but its still pictures in `src/media/schools/business/room/` show 11 undergraduate, 4 postgraduate and
  1 doctoral place.

The page template (`src/pages/[school].astro`) is the same for every school. Coordinators change
content, never layout.

## How a page is built

A school is its identity (name, hero, contacts) plus `sections`: a list of blocks, rendered in the
order you list them. The school's sticky menu is built from the blocks that have a `nav` label.

| Block (`kind`) | Use it for |
|---|---|
| `intro` | Who we are: 2-3 short paragraphs, a photo, 4 figures, approvals |
| `programmes` | Pulled from `data/programmes.ts`; add a programme there, not here |
| `chapters` | The story: photo beside text, sides alternate. 2-4 chapters |
| `cards` | Centres, labs, clubs, careers paths. 3-8 cards |
| `leader` | The dean's message |
| `people` | Faculty to meet (up to 8) and a link to the full list |
| `careers` | Placement figures, alumni, recruiters |
| `partners` | Approvals, partner universities, industry partners |
| `news` | The 4 latest items show; older ones drop off |
| `faq` | Questions applicants ask |

- **Reorder:** move a block up or down the list.
- **Hide without deleting:** add `hidden: true`.
- **Add a block:** copy one of the same kind and give it a new `id`.
- **New school:** copy a file, change it, add it to `index.ts`.

## House style

- Titles: short, one idea. Wrap one word in `*asterisks*` to set it in italics.
- Text: two or three sentences per block; link out for the rest.
- Every figure carries its year or source in `note`.
- Photos: landscape, people doing something, no posters or text-heavy banners.
- Update `updated` at the bottom whenever you check the content.

## Editing in the CMS

The same pages can come from the Strapi CMS (`cms/` in this workspace). Each block kind is a
component of the School type's `sections` dynamic zone (`cms/src/components/blocks/`, their parts in
`cms/src/components/site/`), and `editor-scope` limits each coordinator to their own school.

- **Off by default.** Without `STRAPI_URL` in `apps/web-v3/.env` the site builds from these files.
- **On:** a school published in the CMS with a hero image, hero title, contact band and at least
  one section replaces the file with the same slug; a CMS school with no file here is added after
  them. Schools without those fields (web-v2 only) are skipped, and the build says why.
- **Seed:** `cd cms && node scripts/seed-v3.mjs [law …]` copies these files into the CMS (photos
  included, bundled and live-site ones), publishes them, and writes `STRAPI_URL` and a read-only
  `STRAPI_TOKEN` to `apps/web-v3/.env`. Re-running updates the schools; it never duplicates files.
  Once editors work in the CMS, re-seeding overwrites their changes, so stop using these files then.
- **See changes:** the site reads the CMS once per build or dev-server start, so rebuild (or
  restart `pnpm dev:v3`) after publishing. CMS photos are downloaded and optimised at build; the
  built site never links to the CMS.
- A CMS that is configured but unreachable fails the build, rather than publishing stale pages.
- A new school also needs its faculty slug in `microsites` in `data/site.ts` for the menus to link to it.
