/**
 * The faculty's events, one page each. Titles, dates and first photographs come from the faculty's file (data/schools/pharmacy.ts),
 * the other photographs from pharmacy-details.ts; the texts are in articles.json, from each event's page on
 * sgtuniversity.ac.in/pharmacy/news-and-events, read 29 Dec 2026: their own words, with slips of typing and grammar put right and
 * long texts parted into paragraphs. The dates are the ones the faculty lists them under; what happened when is in the texts.
 * - The page of the expert talk on innovation has the text about World Pharmacists Day 2023 by mistake, so it shows photographs only here.
 * - Two pages of March 2026 tell of the syllabus workshop and the human values programme of 2024 again. Their photographs are with those.
 */
import type { ImageMetadata } from "astro";
import { local, media, typeset } from "@/components/pharmacy/content";
import { morePhotos } from "@/data/schools/pharmacy-details";
import { pharmacySchool } from "@/data/schools/pharmacy";
import { story } from "@/lib/cms";
import texts from "./articles.json";

export type Part = { h?: string; p?: string; li?: string[] };
export type Article = { slug: string; page: string; href: string; title: string; date: string; tag: string; photo: ImageMetadata; alt: string; more: ImageMetadata[]; body: Part[]; first: string };

export const NEWS = "/pharmacy/news-and-events";
const items = pharmacySchool.sections.flatMap((s) => (s.kind === "news" ? s.items : []));
const set = (p: Part): Part => ({ h: p.h && typeset(p.h), p: p.p && typeset(p.p), li: p.li?.map(typeset) });
const written = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const day = (d: string) => written.format(new Date(d));

/** Newest first. */
export const articles: Article[] = items.map((n) => {
  const page = n.href.split("/").pop()!, saved = (texts as { slug: string; page: string; body: Part[] }[]).find((x) => x.page === page), cms = story("pharmacy", page.replace(/\.html$/, ""));
  const t = cms ? { slug: saved?.slug ?? cms.slug, body: cms.parts } : saved;
  if (!t) throw new Error(`No text for ${page}`);
  const body = t.body.map(set), photo = local(n.photo!);
  return {
    slug: t.slug, page, href: `${NEWS}/${page.replace(/\.html$/, "")}`, title: typeset(n.title), date: n.date, tag: n.tag ?? "Event", photo: photo.src as ImageMetadata, alt: photo.alt,
    more: (morePhotos[page] ?? []).flatMap((f) => media("stories", f) ?? []), body, first: body.find((b) => b.p)?.p ?? "",
  };
});
export const article = (slug: string) => {
  const a = articles.find((x) => x.slug === slug);
  if (!a) throw new Error(`The story "${slug}" is used on a programme page of /src/pharmacy, but it is not published in the CMS. Publish it again.`);
  return a;
};
/** Announcements that are words on a card: shown whole, never cut to a frame. */
export const isCard = (a: Article) => /^(celebrates-world|organises-entrepreneur|haryanas-only)/.test(a.slug);
