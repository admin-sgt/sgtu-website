/** News, events and blog posts, from the faculty's pages on sgtuniversity.ac.in. Only spelling, spacing and grammar are corrected. */
import data from "./stories.json";
import { blog, events, kinds, type Event } from "./events";

export type Block = { p?: string; h?: string; n?: number; ul?: string[]; link?: string; text?: string };
export type Photo = { src: string; alt: string };
export type Story = { slug: string; title: string; date: string; summary: string; photo: Photo; gallery: Photo[]; blocks: Block[] };
export type Chapter = { h?: string; blocks: Block[] };
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const at = (base: string, of: (slug: string) => Event) => (s: Story) => {
  const event = of(s.slug);
  if (!event) throw new Error(`agriculture/events.ts has no entry for ${s.slug}`);
  return { ...s, event, label: event.label ?? kinds.find((k) => k.id === event.kind)!.one, href: `${base}/${s.slug}`, when: day.format(new Date(s.date)) };
};

export const news = (data.news as Story[]).map(at("/agri/news-and-events", (slug) => events[slug]));
export const blogs = (data.blogs as Story[]).map(at("/agri/blogs", () => blog));
export type Dated = (typeof news)[number];

/** "Convener: Dr. …" lines that open a report. */
const credit = /^([A-Z][A-Za-z -]{4,22}): (.+)$/;

/** A story as short chapters, with its opening credits taken out. */
export function chaptersOf({ blocks, event }: Dated) {
  const credits: [string, string][] = [];
  const chapters: Chapter[] = [];
  // A report's headings are level 2 and their parts level 3; a blog post's sections are all level 3.
  const minor = blocks.filter((b) => b.n === 2).length > 1;
  blocks.forEach((b, i) => {
    const c = !chapters.length && b.p?.match(credit);
    if (c) return void credits.push([c[1], c[2]]);
    if (b.h && !(minor && b.n === 3)) return void chapters.push({ h: b.h.trim(), blocks: [] });
    const own = event.heads?.[i];
    if (own || !chapters.length) chapters.push({ h: own, blocks: [] });
    chapters.at(-1)!.blocks.push(b);
  });
  return { credits, chapters };
}
