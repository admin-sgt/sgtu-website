/** Every report of the faculty, one page each: the 32 of the official news list (data/schools/medicine-stories.ts). */
import type { ImageMetadata } from "astro";
import { media } from "@/components/medicine/content";
import { stories, type Shot } from "@/data/schools/medicine-stories";
import { live } from "@/data/site";

export type Picture = Shot & { src: ImageMetadata };
export type Article = { slug: string; href: string; page: string; title: string; date: string; /** Fit to stand for the report: not a poster. */ photo?: Picture; pictures: Picture[]; text: string[]; first: string };

export const NEWS = "/medical/news-and-events";
const format = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const day = (d: string) => format.format(new Date(d));
/** A short name for a report: its official one in small letters without spaces or signs. */
export const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Newest first. */
export const articles: Article[] = stories
  .map((s) => {
    const slug = slugOf(s.slug), pictures = s.photos.map((p) => ({ ...p, src: media("stories", p.file) })), words = s.text.filter((t) => !t.startsWith("# "));
    return { slug, href: `${NEWS}/${encodeURI(s.slug)}`, page: live(`/medical/news-and-events/${encodeURIComponent(s.slug)}.html`), title: s.title, date: s.date, photo: pictures.find((p) => !p.poster), pictures, text: s.text, first: words.find((t) => t.length > 60) ?? words[0] ?? s.title };
  })
  .sort((a, b) => b.date.localeCompare(a.date));
/** Whole words of a text, up to a length. */
export const cut = (t: string, n: number) => (t.length > n ? `${t.slice(0, t.lastIndexOf(" ", n)).replace(/[,;:]$/, "")}…` : t);
