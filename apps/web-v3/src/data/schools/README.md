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
- **News**: every event takes its turn, newest first, not only the latest 4. They are in `design-events.ts`; a new one needs
  a line there and a photo in `src/media/schools/design/events/`.
- **Careers**: everyone in `alumni` walks past in one line. A portrait less than 240 pixels wide is shown small and round.
- **People**: everyone in the list walks past in one line, in its order. Someone photographed against a grey wall, or from further away than
  the rest, has a cut-out in `src/media/schools/design/teachers/cut/`, 480 × 672 and named after them
  (`mr-robin-singh.webp`). Without one the photo is shown as it is.
- **Inner pages** (`/design/programmes/…`, `/design/professors/…`, `/design/news-and-events/…`, labs, placements and the rest)
  are in `src/pages/design/`, with their styles in `src/styles/school-design-pages.css`. Their content is in `src/design/`:
  `programmes.ts`, `team.json`, `articles.json`, `rooms.ts` and `experts.ts`. A new event needs an entry in `articles.json`
  as well as its line in `design-events.ts`.

`/business` has its own layout too: `src/pages/business.astro`, `src/components/business/` and
`src/styles/school-business.css`. Its content is still `business.ts` and `data/programmes.ts`, edited as before.
- **Inner pages** (`/business/programmes/…`, `/business/professors/…`, `/business/news-and-events/…`, dean, teachers, placements,
  journal) are in `src/pages/business/`, with their styles in `src/styles/school-business-pages.css`. Their content is in
  `src/business/`: `programmes.ts`, `team.json`, `articles.json`. A new event is an entry in `articles.json` and photos in
  `src/media/schools/business/events/`. `pages.ts` (`here`) turns an official address into the page here, where there is one.
- **Companies**: the cards under the hero are the careers block's `recruiters` and the `org` of each of its `alumni`.
  A company's logo is matched by name in `src/components/business/logos.ts`; without one its name is set in type.
- **Partners** show their logos only, found the same way, in two rows that keep moving; the logos go into the upper and the
  lower row in turn. The name and note are in the logo's alternative text. The country in an item's `note` is lit on the map,
  with a line to Gurugram, also when the partner has no logo and so is not in the rows. A second group with logos gets two rows
  and its title of its own. A group without a single logo is the countries the university is linked with in another way:
  they get a ring and no line. A country the map does not know yet goes into `src/components/business/world.ts`.
  The map counts its countries itself, but the numbers in the block's title and text and in the hero's badge are typed:
  change them together.
- **Accreditations** is a second `partners` block, with the id `accreditations`. Its marks hang in frames above the contact
  section.
- **The figures** in About are beads on a counting frame, up to 20 on a rod; "100%" is a full rod. A larger number is
  shown without beads.
- **Dean**: the cut-out at the table is `faculty/dean-cm.cutout.webp`, made from `dean-cm.jpg`. With a new photo and no
  `.cutout.webp` of the same name, the photo hangs on the wall as it is.
- **Faculty** pass by in one moving row, in the order of the list. Local copies of the photographs are in
  `src/media/schools/business/faculty/`, under the live site's file names (spaces as hyphens).
- **How you learn**: each item of the `chapters` block is a folder of one file, in the order of the list. Its `kicker` is
  on the folder's tab, its photograph and text are inside. One folder is open at a time.
- **Student life** shows the student-life items and the news together, each story once, as a chart: small photographs on its
  axis, in the order of the list, each starting as bars. An item's `more` is further photos of the same thing, shown beside the
  first. Local copies are in `src/media/schools/business/`. How large a photo is and where to look in it is a line with its file
  name under "Where to look in each photograph" in the stylesheet; without one it is as large as they get, 3 to 2. An item
  without a photo is written on a ruled page.
- **Programmes**: the plan is drawn from each programme's `duration`. The table in the hero has a chair for each programme
  and seats up to 16 students; further chairs stay empty. The live tables follow the list, but their still pictures in
  `src/media/schools/business/room/` (`board-*`, `head-*`) show 16 places.
- **The students at the table** are drawn 3D figures in the school's uniform, portraits of nobody. Do not give them names.
  They were made in Blender with MPFB from MakeHuman's asset packs, which list every part used as CC0 (free to use, no
  credit needed); three hair files still carry the exporter's standard AGPL line. The blazer, tie and crest follow the
  photographs of the school. `room/students.bin` holds their shapes and poses, `room/students*.webp` what they are painted
  with, and `src/components/business/students.ts` reads them.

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
