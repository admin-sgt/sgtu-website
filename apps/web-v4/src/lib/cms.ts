/**
 * School microsites from the Strapi CMS (cms/ in this workspace), read once at build.
 *
 * Set STRAPI_URL and STRAPI_TOKEN (a read-only API token) in apps/web-v4/.env;
 * `node scripts/seed-v3.mjs` in cms/ writes both to apps/web-v3/.env; copy them here. Without STRAPI_URL the site
 * builds from data/schools/*.ts exactly as before. With it, every published
 * school that has a hero, a hero title, a contact band and at least one section
 * replaces the local file with the same slug, or adds a new school. A CMS that
 * is configured but unreachable fails the build rather than publishing stale pages.
 *
 * The CMS shapes mirror data/schools/types.ts: each section is one component of
 * the School type's `sections` dynamic zone (cms/src/components/blocks), and its
 * parts are the cms/src/components/site components.
 */
import type { Block, Hue, Link, Logo, Photo, School, Stat } from "@/data/schools/types";
import { clusters, type ClusterId } from "@/data/site";

const URL_ = process.env.STRAPI_URL?.replace(/\/$/, "");
const TOKEN = process.env.STRAPI_TOKEN;
export const cmsEnabled = Boolean(URL_);

/* ---------- Strapi response shapes (only the fields the site reads) ---------- */

type Media = { url: string; width: number | null; height: number | null };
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

/** Strapi's bracket syntax: {populate: {dean: {populate: ["photo"]}}} → populate[dean][populate][0]=photo */
function query(params: Record<string, unknown>, prefix = ""): string[] {
  return Object.entries(params).flatMap(([k, v]) => {
    const key = prefix ? `${prefix}[${k}]` : k;
    if (v && typeof v === "object") return query(v as Record<string, unknown>, key);
    return [`${encodeURIComponent(key)}=${encodeURIComponent(String(v))}`];
  });
}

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

const photo = { populate: ["image"] };
const withPhoto = { populate: { photo } };

const populate = {
  hero: true, heroBadges: true, contact: true, seo: true,
  sections: {
    on: {
      "blocks.intro": { populate: { paragraphs: true, stats: true, badges: true, photo } },
      "blocks.programmes": { populate: { schools: true, links: true } },
      "blocks.chapters": { populate: { items: { populate: { points: true, link: true, photo } } } },
      "blocks.cards": { populate: { items: withPhoto, links: true } },
      "blocks.leader": { populate: { photo, paragraphs: true, link: true } },
      "blocks.people": { populate: { people: withPhoto, stats: true, links: true } },
      "blocks.careers": { populate: { stats: true, recruiters: true, alumni: withPhoto, links: true } },
      "blocks.partners": { populate: { groups: { populate: { items: { populate: ["logo"] } } }, links: true } },
      "blocks.news": { populate: { items: withPhoto, links: true } },
      "blocks.faq": { populate: { items: true } },
    },
  },
};

/* ---------- CMS → data/schools/types ---------- */

const absolute = (url: string) => (url.startsWith("http") ? url : `${URL_}${url}`);
/** Empty optional lists become undefined, so blocks that test `b.stats &&` skip them. */
const some = <T>(list: T[] | null | undefined) => (list?.length ? list : undefined);
const opt = <T>(v: T | null | undefined) => v ?? undefined;
const texts = (items: Item[] | null | undefined) => (items ?? []).map((i) => i.text).filter(Boolean);
const links = (list: CmsLink[] | null | undefined): Link[] | undefined => some(list?.map(({ label, href }) => ({ label, href })));
const stats = (list: CmsStat[] | null | undefined): Stat[] =>
  (list ?? []).map((s) => ({ value: s.value, label: s.label, note: opt(s.note) }));

/** A CMS image with its width and height, so Photo.tsx can optimise it like a bundled one. */
function toPhoto(p: CmsPhoto | undefined): Photo | undefined {
  if (!p?.image) return undefined;
  return { src: absolute(p.image.url), alt: p.alt ?? "", width: opt(p.image.width), height: opt(p.image.height) };
}

function toLogo(m: Media | null): Logo | undefined {
  if (!m) return undefined;
  return m.width && m.height ? { src: absolute(m.url), width: m.width, height: m.height } : absolute(m.url);
}

function toBlock(b: CmsBlock): Block {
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
        items: items.map((c) => ({ icon: opt(c.icon), title: c.title, text: c.text, meta: opt(c.meta), href: opt(c.href), hue: opt(c.hue), photo: toPhoto(c.photo) })),
      };
    case "blocks.leader":
      return {
        ...base, kind: "leader", name: b.name!, role: b.role!, quote: b.quote!, photo: toPhoto(b.photo),
        paragraphs: some(texts(b.paragraphs)), link: b.link ? { label: b.link.label, href: b.link.href } : undefined,
      };
    case "blocks.people":
      return {
        ...base, kind: "people", stats: some(stats(b.stats)), links: links(b.links),
        people: (b.people ?? []).map((p) => ({ name: p.name, role: p.role, area: opt(p.area), photo: toPhoto(p.photo), href: opt(p.href) })),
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
        items: items.map((n) => ({ title: n.title, date: n.date, tag: n.tag, href: n.href, photo: toPhoto(n.photo) })),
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
    sections: s.sections.map(toBlock),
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
  for (const s of await getAll<CmsSchool>("schools", { populate })) {
    const school = toSchool(s);
    // schools kept only for web-v2 (no v3 content yet) are expected; say which, so an editor knows why a page is missing
    if (Array.isArray(school)) console.warn(`[cms] school "${s.slug}" not used by web-v4: no ${school.join(", ")}`);
    else out.push(school);
  }
  return out;
}

/** Schools from the CMS, ready for the site. Empty when STRAPI_URL is unset. */
export const cmsSchools: School[] = cmsEnabled ? await load() : [];
