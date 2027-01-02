/**
 * School microsites from the Strapi CMS (cms/ in this workspace), read once at build.
 *
 * Set STRAPI_URL and STRAPI_TOKEN (a read-only API token) in apps/web-v3/.env;
 * `node scripts/seed-v3.mjs` in cms/ writes both. Without STRAPI_URL the site
 * builds from data/schools/*.ts exactly as before. With it, every published
 * school that has a hero, a hero title, a contact band and at least one section
 * replaces the local file with the same slug, or adds a new school. A CMS that
 * is configured but unreachable fails the build rather than publishing stale pages.
 *
 * The CMS shapes mirror data/schools/types.ts: each section is one component of
 * the School type's `sections` dynamic zone (cms/src/components/blocks), and its
 * parts are the cms/src/components/site components.
 */
import type { Block, Hue, Link, Logo, NewsItem, Person, Photo, School, Stat } from "@/data/schools/types";
import { clusters, type ClusterId } from "@/data/site";
import type { ImageMetadata } from "astro";
import { NOT_WORDS, readable } from "./cms-words";
import { query, requests } from "./cms-query";

const URL_ = import.meta.env.STRAPI_URL?.replace(/\/$/, "");
const TOKEN = import.meta.env.STRAPI_TOKEN;
export const cmsEnabled = Boolean(URL_);

/* ---------- Strapi response shapes (only the fields the site reads) ---------- */

type Media = { url: string; width: number | null; height: number | null; caption: string | null; alternativeText: string | null; size: number };
type CmsPhoto = { image: Media | null; alt: string | null } | null;
type Item = { text: string };
type CmsLink = { label: string; href: string };
type CmsStat = { value: string; label: string; note: string | null };

type Base = {
  __component: `blocks.${Block["kind"]}`;
  anchor: string;
  nav: string | null;
  hidden: boolean | null;
  hue: Hue | null;
  surface: "plain" | "muted" | "tint" | null;
  kicker: string | null;
  title: string;
  text: string | null;
};
type CmsBlock = Base & {
  // every block kind's own fields; which ones are present depends on __component
  paragraphs?: Item[];
  stats?: CmsStat[];
  photo?: CmsPhoto;
  badges?: Item[];
  schools?: Item[];
  ugNote?: string | null;
  pgNote?: string | null;
  phdNote?: string | null;
  shortNote?: string | null;
  links?: CmsLink[];
  link?: CmsLink | null;
  items?: any[];
  layout?: "grid" | "compact" | null;
  name?: string;
  role?: string;
  quote?: string;
  people?: { name: string; role: string; area: string | null; photo: CmsPhoto; href: string | null }[];
  recruiters?: Item[];
  alumni?: { name: string; role: string; org: string; batch: string | null; photo: CmsPhoto }[];
  groups?: { title: string; items: { name: string; logo: Media | null; note: string | null }[] }[];
};

type CmsSchool = {
  slug: string;
  name: string;
  shortName: string | null;
  cluster: ClusterId | null;
  hue: Hue | null;
  hero: Media | null;
  heroAlt: string | null;
  heroTitle: string | null;
  heroText: string | null;
  heroBadges: Item[];
  sections: CmsBlock[];
  contact: {
    title: string;
    text: string;
    email: string | null;
    phone: string | null;
    phoneHref: string | null;
    place: string;
    coordinator: string | null;
  } | null;
  legacyUrl: string | null;
  checkedOn: string | null;
  updatedAt: string;
  seo: { metaTitle: string | null; metaDescription: string | null } | null;
};

/* ---------- fetching ---------- */

async function getAll<T>(type: string, params: Record<string, unknown>): Promise<T[]> {
  const out: T[] = [];
  for (let page = 1; ; page++) {
    const qs = query({ ...params, pagination: { page, pageSize: 100 } }).join("&");
    const res = await fetch(`${URL_}/api/${type}?${qs}`, { headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : {} });
    if (!res.ok) throw new Error(`CMS ${type}: HTTP ${res.status} ${await res.text()}`);
    const body = (await res.json()) as { data: T[]; meta: { pagination: { pageCount: number } } };
    out.push(...body.data);
    if (page >= body.meta.pagination.pageCount) return out;
  }
}

/* ---------- CMS → data/schools/types ---------- */

/** Empty optional lists become undefined, so blocks that test `b.stats &&` skip them. */
const some = <T>(list: T[] | null | undefined) => (list?.length ? list : undefined);
const opt = <T>(v: T | null | undefined) => v ?? undefined;
const texts = (items: Item[] | null | undefined) => (items ?? []).map((i) => i.text).filter(Boolean);
const links = (list: CmsLink[] | null | undefined): Link[] | undefined => some(list?.map(({ label, href }) => ({ label, href })));
const stats = (list: CmsStat[] | null | undefined): Stat[] =>
  (list ?? []).map((s) => ({ value: s.value, label: s.label, note: opt(s.note) }));

/* Pictures. The seed script notes in a file's caption where the picture came from and its size ("<source> | <KB>"). */
const bundled = import.meta.glob<{ default: ImageMetadata }>(["../media/*.{jpg,png,webp}", "../media/schools/{design,business,pharmacy,ayurveda,medicine,naturopathy,law}/**/*.{jpg,jpeg,png,webp,svg}", "../media/partners/*"], { eager: true });
/** Pictures added by editors, fetched before the build by integrations/cms-media.mjs. */
const fetched = import.meta.glob<{ default: ImageMetadata }>("../media/cms/*", { eager: true });

const fetchedCopy = (m: Media) => fetched[`../media/cms/${m.url.split("/").pop()}`]?.default;

/**
 * An imported picture that nobody has replaced is the very one the pages were designed with: the bundled file, or its address on the
 * live site, by which a page finds its own copy. Any other is the editor's: its fetched copy, so the site never links to the CMS.
 */
function picture(m: Media): ImageMetadata | string {
  const [, source, size] = m.caption?.match(/^(.+) \| ([\d.]+)$/) ?? [];
  if (source && Number(size) === m.size) {
    if (!source.startsWith("web-v3:")) return source;
    const own = bundled[source.replace("web-v3:src/", "../")]?.default;
    if (own) return own;
  }
  const copy = fetchedCopy(m);
  if (!copy) throw new Error(`CMS picture ${m.url} was not fetched: run the build again`);
  return copy;
}

const toPhoto = (p: CmsPhoto | undefined): Photo | undefined => (p?.image ? { src: picture(p.image), alt: p.alt ?? "" } : undefined);
const toLogo = (m: Media | null): Logo | undefined => (m ? picture(m) : undefined);

/* ---------- the words and pictures of single pages and programmes ("Page text") ---------- */

type CmsPageText = { key: string; title: string; words: { original: string; text: string | null }[]; pictures: { source: string; image: Media | null }[] };
const pageTexts: CmsPageText[] = cmsEnabled ? await getAll<CmsPageText>("page-texts", requests["page-texts"]) : [];
const tidy = (t: string) => t.replace(/\s+/g, " ").trim();
/** What the editors changed, by entry: a line's original words to its new ones. */
const changed = new Map(pageTexts.map((p) => [p.key, new Map(p.words.flatMap((w) => ((w.text ?? "") === w.original ? [] : [[tidy(w.original), w.text ?? ""]])))]));

const sources = new Map(Object.entries(bundled).map(([path, f]) => [f.default.src, path.replace("../", "web-v3:src/")]));
/** The pictures that editors replaced, by the address of the one they stand for. They change wherever the picture is shown. */
const replaced = new Map<string, ImageMetadata>();
for (const { source, image } of pageTexts.flatMap((p) => p.pictures)) {
  const own = bundled[source.replace("web-v3:src/", "../")]?.default, now = image && picture(image);
  if (own && now && typeof now !== "string" && now.src !== own.src) replaced.set(own.src, now);
}

/** With CMS_RECORD set, everything that passes here is noted for the import (integrations/cms-words.mjs writes the list). */
type Noted = { key: string; title: string; words: Map<string, string>; pictures: Map<string, string> };
const book: Map<string, Noted> | undefined = import.meta.env.CMS_RECORD ? ((globalThis as { __cmsBook?: Map<string, Noted> }).__cmsBook ??= new Map()) : undefined;
function entry(key: string, title = key.endsWith("/pictures") ? "Pictures that the pages share" : key): Noted | undefined {
  if (!book) return;
  if (!book.has(key)) book.set(key, { key, title, words: new Map(), pictures: new Map() });
  return book.get(key);
}
const once = <V>(map: Map<string, V> | undefined, key: string | undefined, value: V) => { if (map && key && !map.has(key)) map.set(key, value); };

/** The texts and pictures of a template, which integrations/cms-words.mjs passes through here. */
export const lineOf = (key: string) => (text: string) => changed.get(key)?.get(tidy(text)) ?? text;
export const swapOf = (key: string) => <T extends ImageMetadata | undefined>(image: T, where = "Picture"): T => {
  if (!image) return image;
  if (book) once(entry(key)!.pictures, sources.get(image.src), where);
  return (replaced.get(image.src) as T) ?? image;
};

/** "faq 2 q" for the second question: where a text stands in its data. */
const place = (path: (string | number)[]) => path.map((p) => (typeof p === "number" ? p + 1 : p)).join(" ").replace(/^./, (c) => c.toUpperCase()) || "Text";
/**
 * A piece of the data files with the CMS's words and pictures: the same shape, every readable text in it looked up in the entry `key`. In a list of
 * texts, a text of several lines becomes several items, and an emptied one goes.
 * `skip`: further properties that are not words, because the code finds something by them.
 */
export function words<T>(key: string, title: string, local: T, skip: string[] = []): T {
  if (!cmsEnabled && !book) return local;
  const said = lineOf(key), swap = swapOf(key), noted = entry(key, title);
  // A list may know its things only by their ids; the one with a name gives the title
  if (noted && key.endsWith(`/${noted.title.replace("Department: ", "")}`)) noted.title = title;
  const walk = (v: unknown, path: (string | number)[]): unknown => {
    if (typeof v === "string") {
      if (!readable(v) && !/^(https?:|\/).*\.pdf$/i.test(v)) return v;
      once(noted?.words, tidy(v), place(path));
      return said(v);
    }
    if (!v || typeof v !== "object") return v;
    if ("src" in v && "format" in v && "width" in v) return swap(v as ImageMetadata, place(path));
    if (Array.isArray(v)) {
      const texts = v.length > 0 && v.every((x) => typeof x === "string");
      return v.flatMap((x, i) => {
        const now = walk(x, [...path, i]);
        return texts && now !== x ? (now as string).split("\n").map((l) => l.trim()).filter(Boolean) : [now];
      });
    }
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, (typeof x === "string" && NOT_WORDS.test(k) && !/\.pdf$/i.test(x)) || skip.includes(k) ? x : walk(x, [...path, k])]));
  };
  return walk(local, []) as T;
}
/** The same for a list or a record of things with a page each: one entry for each, called after it. */
export function wordsOfEach<T>(key: string, local: T[], idOf: (x: T, id: string) => string, titleOf: (x: T, id: string) => string, skip?: string[]): T[];
export function wordsOfEach<T>(key: string, local: Record<string, T>, idOf: (x: T, id: string) => string, titleOf: (x: T, id: string) => string, skip?: string[]): Record<string, T>;
export function wordsOfEach<T>(key: string, local: T[] | Record<string, T>, idOf: (x: T, id: string) => string, titleOf: (x: T, id: string) => string, skip?: string[]) {
  if (!cmsEnabled && !book) return local;
  const one = (x: T, id: string) => words(`${key}/${idOf(x, id)}`, titleOf(x, id), x, skip);
  return Array.isArray(local) ? local.map((x, i) => one(x, String(i))) : Object.fromEntries(Object.entries(local).map(([id, x]) => [id, one(x, id)]));
}

/* ---------- faculty ---------- */

type CmsPerson = {
  slug: string; name: string; designation: string | null; department: string | null; photo: Media | null; order: number | null; legacyUrl: string | null;
  school: { slug: string } | null; bio: string | null;
} & Record<"qualification" | "experience" | "email" | "publications" | "conferences" | "registration" | "awardCount" | "awards" | "teaching" | "research", string | null>;

const everyone: CmsPerson[] = cmsEnabled ? await getAll<CmsPerson>("people", requests.people) : [];
/** A school's teachers in their order; those without a number come last. */
const staff = (school: string) => everyone.filter((p) => p.school?.slug === school).sort((a, b) => (a.order ?? Infinity) - (b.order ?? Infinity));

/** Where each school stands on the site. */
const routes: Record<string, string> = { design: "fashion", business: "cm", pharmacy: "pharmacy", ayurveda: "ims", medicine: "medical", naturopathy: "fnys" };
/** A teacher's official address, which the pages turn into our own. */
const addressOf = (p: CmsPerson) => p.legacyUrl ?? `https://sgtuniversity.ac.in/${routes[p.school!.slug]}/professors/${p.slug}.html`;

/** The list of teachers, as the school files have it. `id` is the name of the profile page. */
export function directory(school: string): (Person & { id: string; area: string })[] {
  return staff(school).flatMap((p) => {
    // Only Medicine's pages have a card without a portrait. The name stands beside the photo, so only /cm, which names it, describes it
    if (!p.photo && school !== "medicine") { console.warn(`[cms] ${p.name} (${school}) is left out: no photo`); return []; }
    const href = addressOf(p);
    return [{
      id: href.split("/").pop()!.replace(/\.html$/, ""), name: p.name, role: p.designation ?? "", area: opt(p.department) as string,
      photo: p.photo ? { src: picture(p.photo), alt: school === "business" ? p.name : "" } : undefined, href: p.legacyUrl === "" ? undefined : href,
    }];
  });
}

/* ---------- news and events ---------- */

/** A piece of a story: a heading, a paragraph or a list. */
export type Part = { h?: string; p?: string; li?: string[] };
type CmsArticle = { slug: string; title: string; shortTitle: string | null; date: string | null; tag: NewsItem["tag"] | null; body: string | null; legacyUrl: string | null; photos: CmsPhoto[]; school: { slug: string } | null };
/** A story as the school files take it in. `name` is the last part of its address; `files` are its photos, the main one first, by the names `own` has for them. */
export type Told = { /** Written in the CMS, not imported. */ fresh: boolean; slug: string; name: string; href: string; title: string; short?: string; date: string; tag?: NewsItem["tag"]; parts: Part[]; photos: Photo[]; files: (own: string[]) => string[] };

const written: CmsArticle[] = cmsEnabled ? await getAll<CmsArticle>("articles", requests.articles) : [];
const nameOf = (href: string) => decodeURIComponent(href.split("/").pop()!).replace(/\.html$/, "");

/** The body of an article: "## " starts a heading, "- " a line of a list, an empty line a new paragraph. */
const partsOf = (body: string | null): Part[] => (body ?? "").split(/\n\s*\n/).map((t) => t.trim()).filter(Boolean).map((t) => {
  const rows = t.split("\n").map((l) => l.trim());
  if (/^#+ /.test(t) && rows.length === 1) return { h: t.replace(/^#+ /, "") };
  return rows.every((l) => /^[-*] /.test(l)) ? { li: rows.map((l) => l.slice(2)) } : { p: rows.join(" ") };
});

const plainName = (file: string) => file.split("/").pop()!.replace(/\.\w+$/, "").replace(/[\s,-]+/g, "-");
const extra = new Map<string, ImageMetadata>();
/** A picture that an editor gave a story, by the name that `files` made for it. */
export const added = (file: string) => extra.get(file);

function tell(a: CmsArticle): Told {
  const href = a.legacyUrl || `https://sgtuniversity.ac.in/${routes[a.school!.slug]}/news-and-events/${a.slug}.html`, shown = a.photos.filter((p) => p?.image);
  return {
    fresh: !a.legacyUrl, slug: a.slug, name: nameOf(href), href, title: a.title, short: a.shortTitle || undefined, date: a.date!, tag: opt(a.tag), parts: partsOf(a.body), photos: shown.map((p) => toPhoto(p)!),
    files: (own) => shown.map((p) => fileOf(p!.image!, own, a.title)),
  };
}
/** A picture by the name that `own` has for it; an editor's gets a name by which `added` gives it. */
function fileOf(m: Media, own: string[], of: string): string {
  const src = picture(m), from = plainName(typeof src === "string" ? decodeURIComponent(src) : m.caption?.split(" | ")[0] ?? ""), mine = src !== fetchedCopy(m) && own.find((f) => plainName(f) === from);
  if (mine) return mine;
  const file = `cms:${m.url}`, image = typeof src === "string" ? Object.entries(bundled).find(([path]) => plainName(path) === from)?.[1].default : src;
  if (!image) throw new Error(`[cms] "${of}": the picture ${m.url} cannot be used here; upload it again`);
  extra.set(file, image);
  return file;
}
/** The name that a school's pages have for a picture of its School: "folder/file" in media/schools/<folder>. Any other picture gets a name by which `added` gives it. */
export function keptName(src: Photo["src"], folder: string): string {
  const image = typeof src === "string" ? Object.entries(bundled).find(([path]) => plainName(path) === plainName(decodeURIComponent(src)))?.[1].default : src;
  if (!image) throw new Error(`[cms] ${folder}: the picture ${src} cannot be used here; upload it again`);
  const from = sources.get(image.src), own = `web-v3:src/media/schools/${folder}/`;
  if (from?.startsWith(own)) return from.slice(own.length);
  const file = `cms:${image.src}`;
  extra.set(file, image);
  return file;
}
/** The portraits by file name, where a school's pages have them so: by the teacher's `id`. */
export const portraits = (school: string, own: string[]) => new Map(staff(school).flatMap((p) => (p.photo ? [[addressOf(p).split("/").pop()!.replace(/\.html$/, ""), fileOf(p.photo, own, p.name)]] : [])));
const told: Record<string, Told[]> = {};
for (const a of written) {
  if (!a.school) continue;
  // The stories of Ayurveda and Medicine may stand without a photo; the other pages have no place for such a one
  if (!a.date || !(a.photos.some((p) => p?.image) || ["ayurveda", "medicine"].includes(a.school.slug))) { console.warn(`[cms] "${a.title}" is left out: no ${a.date ? "photo" : "date"}`); continue; }
  (told[a.school.slug] ??= []).push(tell(a));
}
/** The stories as news items, newest first. */
const newsOf = (school: string): NewsItem[] => [...(told[school] ?? [])].sort((a, b) => b.date.localeCompare(a.date)).map((s) => ({ title: s.title, date: s.date, tag: s.tag ?? "Event", href: s.href, photo: s.photos[0] }));
export const story = (school: string, name: string) => told[school]?.find((s) => s.name === name);

/**
 * A school's list of stories with the CMS's words and pictures. `own` is the file's entry, for what only the layout needs. The file's order
 * stays (stories of one day have no other); a story that is new or has another date goes where its date belongs.
 * `known`: no new stories, for the second list of a school that has two.
 */
export function stories<T extends { date: string }>(school: string, local: T[], address: (x: T) => string, make: (s: Told, own?: T) => T, known = false): T[] {
  const all = told[school];
  if (!all) return local;
  const names = local.map((x) => nameOf(address(x))), out: T[] = [], moved: T[] = [];
  const at = (s: Told) => { const i = names.indexOf(s.name); return i < 0 ? Infinity : i; };
  for (const s of [...all].sort((a, b) => at(a) - at(b))) {
    const own = local[at(s)];
    if (!own && (known || !s.fresh)) continue;
    (own?.date === s.date ? out : moved).push(make(s, own));
  }
  for (const s of moved) { const i = out.findIndex((x) => x.date <= s.date); out.splice(i < 0 ? out.length : i, 0, s); }
  return out;
}

const lines = (t: string | null) => (t ?? "").split("\n").map((l) => l.trim()).filter(Boolean);
/**
 * What the profile pages say, as each school's team.json has it. Anything that file knows and the CMS has no field for is kept.
 * `sparse`: empty lists are left out, and awards are one text (Medicine).
 */
export function profiles<T extends object>(school: string, local: T[], sparse = false): T[] {
  const people = staff(school);
  if (!people.length) return local;
  const keyOf = (x: T) => ((x as { slug?: string; id?: string }).slug ?? (x as { id?: string }).id ?? "").toLowerCase();
  return people.flatMap((p) => {
    const own = local.find((x) => keyOf(x) === p.slug), list = (t: string | null) => (sparse ? some(lines(t)) : lines(t));
    const said = {
      qualification: list(p.qualification), experience: opt(p.experience), publications: opt(p.publications), conferences: opt(p.conferences), email: opt(p.email),
      registration: opt(p.registration), awardCount: opt(p.awardCount), awards: sparse ? opt(p.awards) : some(lines(p.awards)),
      teaching: list(p.teaching), research: list(p.research), bio: list(p.bio),
    };
    // Someone who is only in the list, without a page
    if (!own && p.legacyUrl === "") return [];
    const id = addressOf(p).split("/").pop()!.replace(/\.html$/, "");
    return [{ ...own, ...(own ? {} : { slug: p.slug, id }), ...said, name: p.name } as unknown as T];
  });
}


function toBlock(b: CmsBlock, school: string): Block {
  const base = {
    id: b.anchor, nav: opt(b.nav), hidden: b.hidden || undefined, hue: opt(b.hue), surface: opt(b.surface),
    kicker: opt(b.kicker), title: b.title, text: opt(b.text),
  };
  const items = b.items ?? [];
  switch (b.__component) {
    case "blocks.intro":
      return { ...base, kind: "intro", paragraphs: texts(b.paragraphs), stats: stats(b.stats), photo: toPhoto(b.photo), badges: some(texts(b.badges)) };
    case "blocks.programmes": {
      const notes = Object.entries({ ug: b.ugNote, pg: b.pgNote, phd: b.phdNote, short: b.shortNote }).filter(([, v]) => v);
      return { ...base, kind: "programmes", schools: texts(b.schools), levelNotes: notes.length ? Object.fromEntries(notes) : undefined, links: links(b.links) };
    }
    case "blocks.chapters":
      return {
        ...base, kind: "chapters",
        items: items.map((c) => ({
          kicker: opt(c.kicker), title: c.title, text: c.text, points: some(texts(c.points)),
          photo: toPhoto(c.photo)!, link: c.link ? { label: c.link.label, href: c.link.href } : undefined, hue: opt(c.hue),
        })),
      };
    case "blocks.cards":
      return {
        ...base, kind: "cards", layout: opt(b.layout), links: links(b.links),
        items: items.map((c) => ({ icon: opt(c.icon), title: c.title, text: c.text ?? "", meta: opt(c.meta), href: opt(c.href), hue: opt(c.hue), photo: toPhoto(c.photo), more: some((c.more ?? []).map(toPhoto).filter((p: Photo | undefined) => p !== undefined)) })),
      };
    case "blocks.leader":
      return {
        ...base, kind: "leader", name: b.name!, role: b.role!, quote: b.quote!, photo: toPhoto(b.photo),
        paragraphs: some(texts(b.paragraphs)), link: b.link ? { label: b.link.label, href: b.link.href } : undefined,
      };
    case "blocks.people":
      return {
        ...base, kind: "people", stats: some(stats(b.stats)), links: links(b.links),
        // The faculty's own list stays empty in the CMS: it is the Person entries
        people: !b.people?.length && staff(school).length ? directory(school) : (b.people ?? []).map((p) => ({ name: p.name, role: p.role, area: opt(p.area), photo: toPhoto(p.photo), href: opt(p.href) })),
      };
    case "blocks.careers":
      return {
        ...base, kind: "careers", stats: some(stats(b.stats)), recruiters: some(texts(b.recruiters)), links: links(b.links),
        alumni: some((b.alumni ?? []).map((a) => ({ name: a.name, role: a.role, org: a.org, batch: opt(a.batch), photo: toPhoto(a.photo) }))),
      };
    case "blocks.partners":
      return {
        ...base, kind: "partners", links: links(b.links),
        groups: (b.groups ?? []).map((g) => ({
          title: g.title,
          items: g.items.map((it) => ({ name: it.name, logo: toLogo(it.logo), note: opt(it.note) })),
        })),
      };
    case "blocks.news":
      return {
        ...base, kind: "news", links: links(b.links),
        // Where the page lists every story, the list stays empty in the CMS: it is the Article entries
        items: !items.length && ["design", "pharmacy"].includes(school) ? newsOf(school) : items.map((n) => ({ title: n.title, date: n.date, tag: n.tag, href: n.href, photo: toPhoto(n.photo) })),
      };
    case "blocks.faq":
      return { ...base, kind: "faq", items: items.map((f) => ({ q: f.question, a: f.answer ?? "" })) };
  }
}

const checked = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** A CMS school as a School, or the reasons it is not ready for the site yet. */
function toSchool(s: CmsSchool): School | string[] {
  const missing = [
    !s.hero && "hero image", !s.heroTitle && "hero title", !s.contact && "contact band", !s.sections?.length && "sections",
  ].filter((m): m is string => Boolean(m));
  if (missing.length) return missing;
  const accent = clusters.find((c) => c.id === s.cluster)?.accent as Hue | undefined;
  const c = s.contact!;
  return {
    slug: s.slug,
    name: s.name,
    shortName: s.shortName ?? s.name,
    legacyPath: s.legacyUrl ? s.legacyUrl.replace(/^https?:\/\/[^/]+/, "") : "",
    hue: s.hue ?? accent ?? "blue",
    hero: {
      title: s.heroTitle!,
      text: s.heroText ?? "",
      photo: toPhoto({ image: s.hero, alt: s.heroAlt })!,
      badges: some(texts(s.heroBadges)),
    },
    sections: s.sections.map((b) => toBlock(b, s.slug)),
    contact: {
      title: c.title, text: c.text, email: opt(c.email), phone: opt(c.phone), phoneHref: opt(c.phoneHref),
      place: c.place, coordinator: opt(c.coordinator),
    },
    updated: checked(s.checkedOn ?? s.updatedAt),
    seo: { title: s.seo?.metaTitle ?? s.name, description: s.seo?.metaDescription ?? s.heroText ?? "" },
  };
}

async function load(): Promise<School[]> {
  const out: School[] = [];
  for (const s of await getAll<CmsSchool>("schools", requests.schools)) {
    const school = toSchool(s);
    // schools kept only for web-v2 (no v3 content yet) are expected; say which, so an editor knows why a page is missing
    if (Array.isArray(school)) console.warn(`[cms] school "${s.slug}" not used by web-v3: no ${school.join(", ")}`);
    else out.push(school);
  }
  return out;
}

/** Schools from the CMS, ready for the site. Empty when STRAPI_URL is unset. */
export const cmsSchools: School[] = cmsEnabled ? await load() : [];
/** A school's content: the CMS's where it has it, otherwise the file's. */
export const live = (local: School): School => cmsSchools.find((s) => s.slug === local.slug) ?? local;

/** Each story's photos after the main one, by the name of its page. */
export const morePhotosOf = (school: string, local: Record<string, string[]>): Record<string, string[]> =>
  told[school] ? Object.fromEntries(told[school].map((s) => [`${s.name}.html`, s.files(local[`${s.name}.html`] ?? []).slice(1)])) : local;
