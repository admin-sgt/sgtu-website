/**
 * The school's events, one page each. Texts are in articles.json, from each event's page on
 * sgtuniversity.ac.in/cm/news-and-events (the Union Budget Conclave's is under /life-at-sgt), read 29 Dec 2026, word for word
 * but for spelling; titles are set in our own style. Dates are the ones that site lists them under, except two which disagree
 * with their own text (Brand the Unbranded, the data preparation workshop): those have the date in the text.
 * Left out: a second page about the same session with Upstox on 9 September 2025.
 * Photos, untouched, are in media/schools/business/events, named as there.
 */
import type { ImageMetadata } from "astro";
import texts from "./articles.json";

export type Part = { h?: string; p?: string; li?: string[] };
export type Article = { slug: string; href: string; title: string; date: string; tag: string; photo: ImageMetadata; more: ImageMetadata[]; body: Part[]; first: string };

const files = import.meta.glob<{ default: ImageMetadata }>("../media/schools/business/events/*.webp", { eager: true });
const photo = (name: string) => files[`../media/schools/business/events/${name}.webp`].default;
export const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Newest first. */
export const articles: Article[] = texts.map((t) => {
  const body = t.body as Part[];
  return { slug: t.slug, href: `/business/news-and-events/${t.slug}`, title: t.title, date: t.date, tag: t.tag, photo: photo(t.photos[0]), more: t.photos.slice(1).map(photo), body, first: body.find((b) => b.p)!.p! };
});
export const article = (slug: string) => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`No event called ${slug}`);
  return a;
};
