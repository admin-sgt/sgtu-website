/**
 * The school's news and events, one page each. Texts, dates and photographs are in articles.json, from sgtuniversity.ac.in/htm/news-and-events,
 * read 31 Dec 2026: the school's own words, with slips of typing put right and long texts parted. The dates are those of its list of events; many
 * of the pages have a later "updated on" date. Left out: a passage on Indonesia in the visit to the INA market, which is in Delhi.
 * `stand`: the official page has no photograph, so one of the school's kitchens stands in. An entry without a text has no page there (a dead link).
 */
import type { ImageMetadata } from "astro";
import { photo } from "./photos";
import data from "./articles.json";

export const NEWS = "/htm/news-and-events", PRESS = "/htm/news";
export type Part = { h?: string; p?: string; li?: string[] };
type Row = { slug: string; title: string; date: string; to?: string; photo: string; alt: string; stand?: boolean; more?: { photo: string; alt: string }[]; body: Part[] };
export type Article = Omit<Row, "photo" | "more"> & { href?: string; when: string; photo: ImageMetadata; more: { photo: ImageMetadata; alt: string }[]; first: string; /** An upright picture, or a poster: shown whole. */ portrait: boolean };
const written = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const day = (d: string) => written.format(new Date(d));

/** Newest first. */
export const articles: Article[] = (data as Row[]).map((a) => ({
  ...a, href: a.body.length ? `${NEWS}/${a.slug}` : undefined, when: a.to ? `${day(a.date)} to ${day(a.to)}` : day(a.date), photo: photo(a.photo), portrait: a.slug === "health-benefits-of-plant-based-diet",
  more: (a.more ?? []).map((m) => ({ ...m, photo: photo(m.photo) })), first: a.body.find((b) => b.p)?.p ?? a.body[0]?.li?.[0] ?? "",
}));
export const withPage = articles.filter((a): a is Article & { href: string } => !!a.href);
/** What the school's page needs of a story. */
export const story = (slug: string) => {
  const a = withPage.find((x) => x.slug === slug);
  if (!a) throw new Error(`htm: no story called ${slug}`);
  return { title: a.title, when: a.when, href: a.href };
};
