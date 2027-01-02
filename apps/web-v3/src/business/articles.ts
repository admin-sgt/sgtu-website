/**
 * The school's events, one page each. Texts are in articles.json, from each event's page on
 * sgtuniversity.ac.in/cm/news-and-events (the Union Budget Conclave's is under /life-at-sgt), read 29 Dec 2026, word for word
 * but for spelling; titles are set in our own style. Dates are the ones that site lists them under, except two which disagree
 * with their own text (Brand the Unbranded, the data preparation workshop): those have the date in the text.
 * Left out: a second page about the same session with Upstox on 9 September 2025.
 * Photos, untouched, are in media/schools/business/events, named as there.
 */
import type { ImageMetadata } from "astro";
import { added, stories } from "@/lib/cms";
import saved from "./articles.json";

export type Part = { h?: string; p?: string; li?: string[] };
export type Article = { slug: string; href: string; title: string; date: string; tag: string; photo: ImageMetadata; more: ImageMetadata[]; body: Part[]; first: string };

const files = import.meta.glob<{ default: ImageMetadata }>("../media/schools/business/events/*.webp", { eager: true });
const photo = (name: string) => added(name) ?? files[`../media/schools/business/events/${name}.webp`].default;
export const day = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

type Saved = Omit<(typeof saved)[number], "body"> & { body: Part[] };
const texts = stories("business", saved as Saved[], (t) => t.was, (s, own) => ({ slug: own?.slug ?? s.slug, was: own?.was ?? s.name, title: s.title, date: s.date, tag: s.tag ?? "Event", photos: s.files(own?.photos ?? []), body: s.parts }));
/** Newest first. */
export const articles: Article[] = texts.map((t) => {
  const body = t.body as Part[];
  return { slug: t.slug, href: `/cm/news-and-events/${t.was}`, title: t.title, date: t.date, tag: t.tag, photo: photo(t.photos[0]), more: t.photos.slice(1).map(photo), body, first: body.find((b) => b.p)!.p! };
});
export const article = (slug: string) => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`The story "${slug}" is used on a programme page of /src/business, but it is not published in the CMS. Publish it again.`);
  return a;
};
