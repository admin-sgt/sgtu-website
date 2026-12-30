/** Every report of the faculty, one page each: the 33 of the official news list (data/schools/ayurveda-stories.ts) and the 15 in more-events.ts. */
import type { ImageMetadata } from "astro";
import { media } from "@/components/ayurveda/content";
import { stories, type Shot } from "@/data/schools/ayurveda-stories";
import { moreEvents, type Body, type Event } from "./more-events";

export type Picture = Shot & { src: ImageMetadata };
export type Article = { slug: string; href: string; page: string; title: string; date: string; camp: boolean; poster: boolean; photo?: Picture; more: Picture[]; body: Body[]; first: string };

export const NEWS = "/ims/news-and-events";
const format = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const day = (d: string) => format.format(new Date(d));

/** A short name for a report: its official one in small letters without accents, spaces or brackets. */
const slugOf = (page: string) => decodeURIComponent(page.split("/").pop()!).replace(/\.html$/, "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** The official address, letter for letter. One report is officially among the university's news; here it stands with the faculty's. */
const addressOf = (page: string) => new URL(page).pathname.replace(/\.html$/, "").replace(/^\/life-at-sgt\//, "/ims/");

/** Newest first. */
export const articles: Article[] = [...(stories as Event[]), ...moreEvents]
  .map((s) => {
    const [photo, ...more] = s.photos.map((p) => ({ ...p, src: media(s.folder ?? "stories", p.file) })), slug = slugOf(s.page);
    return { slug, href: addressOf(s.page), page: s.page, title: s.title, date: s.date, camp: !!s.camp, poster: !!s.poster, photo, more, body: s.text, first: s.text.find((t): t is string => typeof t === "string" && t.length > 60) ?? (s.text[0] as string) };
  })
  .sort((a, b) => b.date.localeCompare(a.date));
export const camps = articles.filter((a) => a.camp);
/** Whole words of a text, up to a length. */
export const cut = (t: string, n: number) => (t.length > n ? `${t.slice(0, t.lastIndexOf(" ", n)).replace(/[,;:]$/, "")}…` : t);
