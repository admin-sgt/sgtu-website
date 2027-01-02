/**
 * The full story behind every event in data/schools/design-events.ts, which holds the titles, dates and main photos.
 *
 * Texts are in articles.json, from each event's page on sgtuniversity.ac.in/fashion/news-and-events, read 29 Dec 2026, word for word
 * except: one paragraph on the Trade Fair page that belongs to the Richa mill visit is out; two dates that disagree with
 * their own page are out (Val Palmer, elements and principles); "smoking" is "smocking". Further photos are in
 * media/schools/design/events/more. Posters, screenshots and pictures with a camera app's stamp are left out.
 */
import type { ImageMetadata } from "astro";
import { events } from "@/data/schools/design-events";
import { story } from "@/lib/cms";
import texts from "./articles.json";

export type Part = { h?: string; p?: string; li?: string[] };
export type Article = { slug: string; href: string; title: string; date: string; tag?: string; photo?: ImageMetadata; more: ImageMetadata[]; body: Part[]; first: string; /** Its only picture is a poster. */ poster: boolean };

const files = import.meta.glob<{ default: ImageMetadata }>("../media/schools/design/events/more/*.webp", { eager: true });
const text = texts as Record<string, { body: Part[]; photos: string[] }>;

/** The live site's own name for the page. One ends in Hindi letters; those are left off here, not in its address. */
export const slugOf = (href: string) => decodeURIComponent(href).split("/").pop()!.replace(/\.html$/, "").replace(/-[^\x00-\x7F]+$/, "");
export const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const articles: Article[] = [...events].sort((a, b) => b.date.localeCompare(a.date)).flatMap((e) => {
  const slug = slugOf(e.href), cms = story("design", decodeURIComponent(e.href).split("/").pop()!.replace(/\.html$/, "")), t = cms ? { body: cms.parts, photos: [] } : text[slug];
  if (!t) return [];
  return [{
    slug, href: `/fashion/news-and-events/${encodeURI(decodeURI(e.href)).split("/").pop()!.replace(/\.html$/, "")}`, title: e.title, date: e.date, tag: e.tag, photo: e.photo?.src as ImageMetadata | undefined,
    more: cms ? cms.photos.slice(1).map((p) => p.src as ImageMetadata) : t.photos.map((p) => files[`../media/schools/design/events/more/${p}.webp`]?.default).filter(Boolean),
    body: t.body, poster: slug === "fashion-styling-personal-grooming-webinar", first: t.body.find((b) => b.p)?.p ?? "",
  }];
});
export const article = (slug: string) => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`The story "${slug}" is used on a programme page of /src/design, but it is not published in the CMS. Publish it again.`);
  return a;
};
