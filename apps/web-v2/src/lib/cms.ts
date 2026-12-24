/**
 * Content from the Strapi CMS (cms/ in this workspace), read once at build.
 *
 * Set STRAPI_URL and STRAPI_TOKEN (a read-only API token) in apps/web-v2/.env.
 * Without STRAPI_URL the site builds from the local data in src/data, exactly
 * as before. With it, every school that exists in the CMS takes its home page,
 * programmes, people and articles from the CMS; the other schools keep their
 * local data. A CMS that is configured but unreachable fails the build rather
 * than publishing stale pages.
 *
 * Rich text is Markdown, rendered here to HTML without any raw HTML (so the
 * strict CSP holds and editors cannot inject markup).
 */
import { Marked } from "marked";
import type { ImageRef } from "@sgtu/design-system/lib/types.ts";

const URL_ = import.meta.env.STRAPI_URL?.replace(/\/$/, "");
const TOKEN = import.meta.env.STRAPI_TOKEN;
export const cmsEnabled = Boolean(URL_);

/* ---------- Strapi response shapes (only the fields the site reads) ---------- */

export type CmsMedia = {
  url: string;
  alternativeText: string | null;
  width: number | null;
  height: number | null;
  mime: string;
  name: string;
  formats?: Record<string, { url: string; width: number; height: number }> | null;
};
type Item = { text: string };
type KeyValue = { label: string; value: string | null };
export type CmsSeo = {
  metaTitle: string | null;
  metaDescription: string | null;
  keywords: string | null;
  canonicalUrl: string | null;
  robots: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: CmsMedia | null;
  structuredData: unknown;
} | null;
type Profile = { name: string; role: string | null; batch: string | null; quote: string | null; photo: CmsMedia | null };
type Leader = { name: string; role: string | null; email: string | null; message: string | null; bio: string | null; photo: CmsMedia | null };
type Card = { title: string; text: string | null; image: CmsMedia | null };
type Logo = { name: string; url: string | null; image: CmsMedia };

export type CmsSchool = {
  documentId: string;
  slug: string;
  name: string;
  shortName: string | null;
  acronym: string | null;
  cluster: string | null;
  tagline: string | null;
  highlights: Item[];
  blurb: string | null;
  hero: CmsMedia | null;
  introTitle: string | null;
  intro: string | null;
  introImage: CmsMedia | null;
  about: string | null;
  vision: string | null;
  mission: string | null;
  outcomes: Item[];
  careerPathways: Item[];
  whyChoose: Card[];
  accreditations: Logo[];
  recruiters: Logo[];
  dean: Leader | null;
  heads: Leader[];
  advisoryBoard: Profile[];
  labs: Card[];
  alumni: Profile[];
  testimonials: Profile[];
  feesPdf: CmsMedia | null;
  brochure: CmsMedia | null;
  legacyUrl: string | null;
  seo: CmsSeo;
};

export type CmsProgramme = {
  documentId: string;
  slug: string;
  title: string;
  shortTitle: string | null;
  level: "UG" | "PG" | "PhD" | "Diploma" | "Certificate";
  school: { slug: string } | null;
  duration: string | null;
  mode: string | null;
  intake: string | null;
  admission: string | null;
  overview: string | null;
  specialisations: Item[];
  eligibility: Item[];
  fees: { label: string; amount: string }[];
  feesNote: string | null;
  scholarships: Item[];
  learningOutcomes: Item[];
  careerPathways: Item[];
  curriculum: Item[];
  whyChoose: Item[];
  keyInfo: KeyValue[];
  faqs: { question: string; answer: string | null }[];
  body: string | null;
  image: CmsMedia | null;
  documents: CmsMedia[] | null;
  order: number | null;
  legacyUrl: string | null;
  seo: CmsSeo;
};

export type CmsPerson = {
  documentId: string;
  slug: string;
  name: string;
  designation: string | null;
  school: { slug: string } | null;
  department: string | null;
  photo: CmsMedia | null;
  qualification: string | null;
  experience: string | null;
  email: string | null;
  details: KeyValue[];
  sections: { title: string; items: Item[] }[];
  bio: string | null;
  order: number | null;
  legacyUrl: string | null;
  seo: CmsSeo;
};

export type CmsArticle = {
  documentId: string;
  kind: "news" | "event" | "blog";
  slug: string;
  title: string;
  date: string | null;
  school: { slug: string } | null;
  summary: string | null;
  body: string | null;
  image: CmsMedia | null;
  gallery: CmsMedia[] | null;
  legacyUrl: string | null;
  seo: CmsSeo;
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

const seo = { populate: ["ogImage"] };
const withImage = (field: string) => ({ populate: [field] });

async function load() {
  const [schools, programmes, people, articles] = await Promise.all([
    getAll<CmsSchool>("schools", {
      populate: {
        highlights: true, outcomes: true, careerPathways: true, hero: true, introImage: true, feesPdf: true, brochure: true,
        whyChoose: withImage("image"), labs: withImage("image"),
        accreditations: withImage("image"), recruiters: withImage("image"),
        dean: withImage("photo"), heads: withImage("photo"),
        advisoryBoard: withImage("photo"), alumni: withImage("photo"), testimonials: withImage("photo"),
        seo,
      },
    }),
    getAll<CmsProgramme>("programmes", {
      sort: ["order:asc", "title:asc"],
      populate: {
        school: { fields: ["slug"] }, image: true, documents: true,
        specialisations: true, eligibility: true, fees: true, scholarships: true, learningOutcomes: true,
        careerPathways: true, curriculum: true, whyChoose: true, keyInfo: true, faqs: true, seo,
      },
    }),
    getAll<CmsPerson>("people", {
      sort: ["order:asc", "name:asc"],
      populate: { school: { fields: ["slug"] }, photo: true, details: true, sections: { populate: ["items"] }, seo },
    }),
    getAll<CmsArticle>("articles", {
      sort: ["date:desc", "title:asc"],
      populate: { school: { fields: ["slug"] }, image: true, gallery: true, seo },
    }),
  ]);
  const bySchool = <T extends { school: { slug: string } | null }>(list: T[]) => {
    const m = new Map<string, T[]>();
    for (const x of list) if (x.school) m.set(x.school.slug, [...(m.get(x.school.slug) ?? []), x]);
    return m;
  };
  // newest first; undated articles last (Postgres sorts NULL first in descending order)
  articles.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  return {
    schools: new Map(schools.map((s) => [s.slug, s])),
    programmes: bySchool(programmes),
    people: bySchool(people),
    articles: bySchool(articles),
  };
}

const data = cmsEnabled
  ? await load()
  : { schools: new Map<string, CmsSchool>(), programmes: new Map<string, CmsProgramme[]>(), people: new Map<string, CmsPerson[]>(), articles: new Map<string, CmsArticle[]>() };

export const cmsSchool = (slug: string) => data.schools.get(slug);
export const cmsSchoolSlugs = () => [...data.schools.keys()];
export const cmsProgrammes = (school?: string) => (school ? data.programmes.get(school) ?? [] : [...data.programmes.values()].flat());
export const cmsPeople = (school: string) => data.people.get(school) ?? [];
export const cmsArticles = (school: string, kinds: CmsArticle["kind"][] = ["news", "event", "blog"]) =>
  (data.articles.get(school) ?? []).filter((a) => kinds.includes(a.kind));

/* ---------- helpers for pages ---------- */

/**
 * A CMS file as the design system's ImageRef. `size` picks one of Strapi's
 * generated renditions (large 1000 px, medium 750, small 500) when it exists.
 */
export function cmsImage(m: CmsMedia | null | undefined, alt?: string | null, size?: "large" | "medium" | "small"): ImageRef | undefined {
  if (!m) return undefined;
  const f = (size && m.formats?.[size]) || m;
  return { src: absolute(f.url), alt: alt ?? m.alternativeText ?? "", width: f.width ?? undefined, height: f.height ?? undefined };
}

export const absolute = (url: string) => (url.startsWith("http") ? url : `${URL_}${url}`);

const md = new Marked({ gfm: true, breaks: false });
md.use({ renderer: { html: () => "" } }); // drop raw HTML: no inline scripts, styles or markup from the CMS

/** Markdown from the CMS as HTML. */
export const markdown = (text: string | null | undefined) => (text ? (md.parse(text, { async: false }) as string) : "");

/** Markdown paragraphs as plain-text strings (for components that take text). */
export const paragraphs = (text: string | null | undefined) =>
  (text ?? "").split(/\n{2,}/).map((p) => p.replace(/[*_`#>]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").trim()).filter(Boolean);

export const texts = (items: Item[] | null | undefined) => (items ?? []).map((i) => i.text).filter(Boolean);
