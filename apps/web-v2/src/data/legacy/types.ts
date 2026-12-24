/**
 * Content types. They mirror the collection types planned for Strapi 5 in
 * the Web Platform Architecture (programme, faculty, blog-post, news-event,
 * department, school, page) so the local data in this folder can be swapped
 * for CMS fetches in src/lib/content.ts without touching any template.
 */

/** Same shape as the design system's ImageRef (resolved by src/lib/media.ts). */
export type { ImageRef } from "@sgtu/design-system/lib/types.ts";
import type { ImageRef } from "@sgtu/design-system/lib/types.ts";

export type Cluster = "health" | "science" | "business" | "arts";

export type Level = "UG" | "PG" | "PhD" | "Diploma" | "Certificate";

export type Stat = { value: number; suffix?: string; label: string; note?: string };

export type ProgrammeSummary = {
  name: string;
  level: Level;
  duration?: string | null;
  /** Detail page in this site, when one exists. */
  slug?: string;
  /** Page on the current site. */
  legacyUrl?: string;
};

export type School = {
  slug: string;
  name: string;
  shortName: string;
  cluster: Cluster;
  blurb: string;
  about?: string[];
  highlights?: string[];
  stats?: { value: string; label: string }[];
  head?: { name: string; title: string } | null;
  thumb: ImageRef;
  hero: ImageRef;
  programmes: ProgrammeSummary[];
  feesPdf?: string;
  legacyUrl: string;
};

export type Programme = {
  slug: string;
  school: string;
  title: string;
  shortTitle: string;
  level: Level;
  duration?: string | null;
  mode?: string | null;
  intake?: string | null;
  admission?: string | null;
  overview: string[];
  specialisations?: string[];
  eligibility?: string[];
  fees?: { label: string; amount: string }[] | null;
  feesNote?: string | null;
  scholarships?: string[];
  learningOutcomes?: string[];
  careerPathways?: string[];
  recruiters?: string[];
  curriculum?: string[];
  whyChoose?: string[];
  faqs?: { q: string; a: string }[];
  documents?: { label: string; url: string }[];
  image: ImageRef;
  legacyUrl: string;
  /** From the CMS: overview (or the whole page, for long-form programme pages) as HTML. */
  overviewHtml?: string;
  /** From the CMS: the page's meta description. */
  metaDescription?: string | null;
};

export type NewsItem = {
  slug: string;
  title: string;
  date: string | null;
  category: "News" | "Event" | "Achievement" | "Press";
  school?: string | null;
  summary: string;
  body?: string[];
  image: ImageRef;
  /** Designed poster rather than a photograph: framed, never cropped. */
  poster?: boolean;
  legacyUrl?: string;
};

export type Person = {
  name: string;
  title: string;
  bio: string;
  image: ImageRef;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  school?: string;
};

export type NavLink = { label: string; href: string; external?: boolean };
