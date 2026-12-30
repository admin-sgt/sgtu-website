# School microsites

Each school's microsite home is one content file here:

| File | Page now | Subdomain later |
|---|---|---|
| `business.ts` | `/cm` | business.sgtuniversity.ac.in |
| `engineering.ts` | `/engineering` | engineering.sgtuniversity.ac.in |
| `law.ts` | `/law` | law.sgtuniversity.ac.in |
| `design.ts` | `/fashion` | design.sgtuniversity.ac.in |
| `pharmacy.ts` | `/pharmacy` | pharmacy.sgtuniversity.ac.in |
| `ayurveda.ts` | `/ims` | not decided |

**Addresses** are those of sgtuniversity.ac.in, letter for letter, so that links and search results keep working when this site
takes over: `/fashion` is Design, `/cm` Commerce and Management, `/ims` Ayurveda, `/medical` Medicine, `/fnys` Naturopathy. The
content files, components and styles keep the schools' names. Give a new page the address its official one has. Official addresses
without a page of their own here lead on: `src/data/redirects.ts`.

`/fashion` has its own layout: `src/pages/fashion.astro`, `src/components/design/` and
`src/styles/school-design.css`. Its content is still `design.ts`, edited like any other school's; the asterisks in
titles are ignored there, because that page sets its headings by weight instead of italics.
- **News**: every event takes its turn, newest first, not only the latest 4. They are in `design-events.ts`; a new one needs
  a line there and a photo in `src/media/schools/design/events/`.
- **Careers**: everyone in `alumni` walks past in one line. A portrait less than 240 pixels wide is shown small and round.
- **People**: everyone in the list walks past in one line, in its order. Someone photographed against a grey wall, or from further away than
  the rest, has a cut-out in `src/media/schools/design/teachers/cut/`, 480 × 672 and named after them
  (`mr-robin-singh.webp`). Without one the photo is shown as it is.
- **Inner pages** (`/fashion/programmes/…`, `/fashion/professors/…`, `/fashion/news-and-events/…`, labs, placements and the rest)
  are in `src/pages/fashion/`, with their styles in `src/styles/school-design-pages.css`. Their content is in `src/design/`:
  `programmes.ts`, `team.json`, `articles.json`, `rooms.ts` and `experts.ts`. A new event needs an entry in `articles.json`
  as well as its line in `design-events.ts`.

`/cm` has its own layout too: `src/pages/cm.astro`, `src/components/business/` and
`src/styles/school-business.css`. Its content is still `business.ts` and `data/programmes.ts`, edited as before.
- **Inner pages** (`/cm/programmes/…`, `/cm/professors/…`, `/cm/news-and-events/…`, dean, teachers, placements,
  journal) are in `src/pages/cm/`, with their styles in `src/styles/school-business-pages.css`. Their content is in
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
- **Programmes**: the plan is drawn from each programme's `duration`. The table at the foot of the page has an empty chair
  for each of them. The live table follows the list, but its still pictures in `src/media/schools/business/room/`
  (`head-*`) show 16 chairs.
- **Hero**: the students stand in front of an exchange's flap board, which lists the school's programmes from `data/programmes.ts`
  (`components/business/board.ts`; its stills are `room/listing-*.webp`). They can, because the photograph has a second file with its background taken
  out, `mba-students.cutout.webp` beside `mba-students.jpg`. The photograph ends at the right-hand student's sleeve; in
  the cut-out the outside of that sleeve and jacket is retouched with the same fabric from the student on the left, and
  the whole is enlarged to twice the size for sharp screens. A new hero photograph without such a file is shown whole.
  The chart the board turns into now and then stands for no figures.

`/pharmacy` has its own layout as well: `src/pages/pharmacy.astro`, `src/components/pharmacy/` and
`src/styles/school-pharmacy.css`. Its content is `pharmacy.ts` and `data/programmes.ts`, with `pharmacy-details.ts` beside
them for what the shared blocks have no place for: each programme's fee, eligibility, job profiles and papers, vision and
mission, the laboratories' photographs, the photographs of student life, and the partners' agreements.
- **Photographs** stay at their addresses on the live site; a copy under the same file name (spaces as hyphens, no commas)
  in `src/media/schools/pharmacy/` is served in its place: `stories/`, `photos/`, `programmes/`. Without a copy a story's
  picture loads from the live site; a programme's is left out. In `photos/`, `about-*`, `row-*` and
  `step-pharmacopoeia-commission` are parts of official photographs, cut for their place on the page; `step-laboratory` is
  all of `pharmacy-about-banner`, without the dark layer over it and turned the right way round. The whole ones are kept:
  those of the stories in `stories/`, the others beside them.
- **Logos** are found by name in `companies/`, `partners/` and `accreditations/` there (`Sun Pharma` is `sun-pharma.svg`), an
  SVG before a WebP. All are shown at about the same area, and a WebP at no more than half its own width, so that it is sharp
  on every screen: a larger file makes a small logo larger by itself. There was no better file than the live site's for
  Systopic, Belco, NextGen Pharma, Dr. Nature Wellness, PCI, UGC, the Government of Haryana, QS I-GAUGE and ISO. A company or
  partner without one is set in type.
- **The figures** in About stand on the six atoms of a picture (`molecule/facts.avif`, on phones `facts-narrow.avif`, both at their final size and on the section's own ground), in the
  order of the list, and the second must be short. More or fewer than six need another picture.
- **Programmes**: each one is a flask of the molecule. Thirteen are placed (3 bachelor's, 8 master's, 1 Ph.D., 1 diploma) in
  `tree` in `src/components/pharmacy/formations.ts`. A new programme needs a flask there, a new still picture, and its
  photograph in the strip that the flasks open on (`molecule/programmes.webp`, in the order of `facts` in
  `pharmacy-details.ts`); the list beside the molecule follows by itself. Pharm.D. is with the bachelor's and Pharm.D. (Post Baccalaureate) with the
  master's, as in the faculty's own list.
- **Partners**: two moving rows of logos. The first group's partners stand in the upper row, among the universities. A partner in
  `agreements` is a link to the story of its agreement.
- **Laboratories**: one name for each department in `departments`, which opens its photographs. They are in `labPhotos`, 2000 wide
  or more, because a mouse enlarges them. Most of them come from the
  page of the university's Department of Pharmaceutical Science and Research, so until the faculty confirms that they show
  its own rooms their captions say only what is to be seen. `specialisations` ties a department to its master's programmes;
  `shared` is what no source gives to one department.
- **Faculty**: everyone, in the order of the list, grouped where the `role` changes. Each has a portrait in `portraits/` (640 by
  720): the official photograph on one plain ground, the eyes at one height, the face as it is. Without one the official file
  shows. For 23 teachers the official file is only 206 wide; a larger photograph should replace those. A further post from a
  teacher's own profile goes in `posts`.
- **Alumni**: six voices, one for each atom of the ring.
- **Student life**: the row is `moments` in `pharmacy-details.ts`, newest first: students, never a poster. A photograph there opens
  the story it belongs to. Every story in `news`, strictly by date, is in the list under the row; `morePhotos` has its further
  photographs, and `again` the second page of one that the faculty posted twice. The hero's photo opens the row. In
  the hero the five photographs in the molecule are parts of official ones, side by side in `molecule/students.webp`. When one of the hero's pictures changes, give the file a new name: browsers keep the old one.
- **Inner pages** under `/pharmacy/` (programmes, teachers, dean, laboratories, placements, news and events) are in
  `src/pages/pharmacy/`, their parts and texts in `src/pharmacy/` (`team.json`, `articles.json`, `programmes.ts`), their styles in
  `src/styles/school-pharmacy-pages.css`. Links in the content stay official addresses: `here()` in `src/pharmacy/pages.ts`
  turns them into ours where a page exists. A new story or teacher needs an entry in the JSON file as well.
- **Still pictures** of the molecules are in `media/schools/pharmacy/molecule/`. The glass ones (`hero-*`, `behind`, `tree`,
  `close*`) are the first thing seen and all that is seen without WebGL. They come from the same formulas as the live ones
  (`glass.ts`), so they must be made again when a formation changes. The ball-and-stick models (`facts*`, `market`, `dean`,
  `alumni`, `atom-*`) and the capsules of the mission (`aim-*`: a part of an
  official photograph in each, named in the order of `mission` in `About.astro`) are pictures only. A sixth aim needs a new one. The scripts that drew them are not in the repository.

`/ims` (Faculty of Indian Medical System) has its own layout: `src/pages/ims.astro`, `src/components/ayurveda/` and
`src/styles/school-ayurveda.css`. Its content is `ayurveda.ts` and `data/programmes.ts`, with `ayurveda-details.ts` (departments,
BAMS facts and documents, hospital documents, albums) and `ayurveda-stories.ts` (the news) beside them. What the faculty still has
to settle is listed at the top of `ayurveda.ts`.
- **Photographs** are in `src/media/schools/ayurveda/`: `stories/`, `photos/`, `departments/`, `faculty/`. `at` is where to look in
  one, `zoom` how close. A story or department whose file is missing stops the build.
- **News**: every story is in the row, in the order of the list. `poster: true` shows its title; the poster opens.
- **Manuscript in the hero**: its six pages (photograph, drawing, words, and where each stands) are in `components/ayurveda/folios.ts`.
  The 3D book and the pages for phones and reduced motion are both made from them.
- **Departments**: each is one of the fourteen parts of the drawn plant, the first half on the left. The plate is drawn for seven to a
  side. `area` is the department's name in the teachers' list and ties the two together.
- **Drawings** are in `src/media/schools/ayurveda/plates/`, made by `plants.ts` and `botany.ts`. After a change there run
  `node src/components/ayurveda/draw.mjs` in `apps/web-v3`; never edit the files by hand. The departments' section uses the
  pictures in `plates/atlas/`, made from the drawings by the same script.
  The figures, the years of BAMS and the leaves in Learning are pictures in `plates/figures/` (`Drawing.astro`): printed into the page
  as SVG they made it four times as heavy.
- **Speed**: a logo or photograph always goes through Astro's `Picture` or `getImage` (`Logo.astro`, `Shot.astro`), never `<img src={file.src}>`:
  the build does not publish the original of a file it has resized, so such an image is missing on the published site though it shows in
  the preview. A picture that a stylesheet uses has a file of its own for the same reason (`sprig.avif`). Pages of the manuscript, plates
  in the grounds and departments load only when `page.ts` marks them `data-ready` or `data-near`.
- **Learning**: two stages to a scene. Where to look in a stage's photograph is in `Learning.astro`, by the stage's title.
- **Teachers**: `faces.ts` says where the face is in each portrait, so that all heads stand at the same height. A new portrait needs
  a line there; without one the middle of the upper part is taken.
- **Logos** are shown at their own size at most. Those of companies are in `companies/`, those of universities in `src/media/partners/`.
- **Inner pages** (`/ims/programmes/…`, `departments/…`, `professors/…`, `news-and-events/…`, `our-team`, `meet-the-dean`,
  `hospital`, `placements`, `ncism-credentials`) are in `src/pages/ims/`, with their styles in
  `src/styles/school-ayurveda-pages.css`. Their content and parts are in `src/ayurveda/`:
  - `pages.ts`: `here()` turns an official address into our own page where there is one. Put every official link through it.
  - `team.json`: what each teacher's official page says. Names, order and designations still come from the list in `ayurveda.ts`.
    The rows of `our-team.astro` pair departments so that each row is full; a new department needs a place there.
  - `articles.ts` and `more-events.ts`: the reports. A story in `ayurveda-stories.ts` gets its page by itself.
  - `hospital.ts`: the hospital's services and the documents for NCISM.

`/medical` (Faculty of Medicine & Health Sciences) has its own layout: `src/pages/medical.astro`, `src/components/medicine/` and
`src/styles/school-medicine.css`. Its content is `medicine.ts`, with `medicine-programmes.ts`, `medicine-details.ts` (departments,
hospital, NMC documents), `medicine-people.ts` (the directory) and `medicine-stories.ts` (the news) beside it.
- **Photographs** are in `src/media/schools/medicine/`: `photos/`, `stories/`, `faculty/` (named like the official profile). One that
  is missing stops the build.
- **Organs** are rendered from BodyParts3D; the credit in `Closing.astro` has to stay on every page that shows one.
- **Inner pages** (`/medical/programmes/…`, `departments/…`, `professors/…`, `news-and-events/…`, `our-team`, `meet-the-dean`,
  `hospital`, `placements`, `nmc`) are in `src/pages/medical/`, with their styles in `src/styles/school-medicine-pages.css`. Their
  content and parts are in `src/medicine/`:
  - `pages.ts`: `here()` turns an official address into our own page where there is one. Put every official link through it.
  - `team.json`: what each teacher's official page says. Names, order and designations come from `medicine-people.ts`.
  - `programme-texts.ts`, `department-texts.ts`: the longer texts. A new programme or department needs an entry in its own.
  - `hospital.ts`, `nmc.ts`: the hospital's services; students admitted, timetables and results for the NMC.
  - A story in `medicine-stories.ts` gets its page by itself.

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
