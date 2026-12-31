/**
 * News and events: every story that opens on sgtuniversity.ac.in/masscomm/news-and-events
 * (read 30 Dec 2026), newest first. Text and photographs are the school's; typing mistakes
 * are corrected. Where a story's own page and the list give two dates, this is the list's.
 */
import type { ImageMetadata } from "astro";
import { alts } from "./alts";
import { NEWS } from "./pages";
import stories from "./stories.json";

type Block = { p?: string; h?: string; li?: string[] };
export type Article = { slug: string; title: string; date: string; href: string; photos: { src: ImageMetadata; alt: string; whole?: true }[]; body: Block[] };

const files = import.meta.glob<{ default: ImageMetadata }>(["../media/masscomm/*.{jpg,jpeg}", "../media/masscomm/{news,stories}/*.{jpg,jpeg,webp}", "../media/menu/{air-visit,museo-camera}.jpg"], { eager: true });
const file = (path: string) => {
  const hit = files[path.startsWith("../") ? `../media/${path.slice(3)}` : `../media/masscomm/${path}`];
  if (!hit) throw new Error(`Missing photo: ${path}`);
  return hit.default;
};

export const articles: Article[] = stories.map(({ photos, ...s }) => ({
  ...s,
  href: `${NEWS}/${s.slug}`,
  photos: photos.map((p) => {
    const alt = alts[p.split("/").pop()!];
    if (!alt) throw new Error(`No alt text for ${p}`);
    // a poster or a newspaper page is never cropped
    return { src: file(p), alt, whole: /^(Poster|The article)/.test(alt) || undefined };
  }),
  body: s.body as Block[],
}));

export const article = (slug: string) => {
  const hit = articles.find((a) => a.slug === slug);
  if (!hit) throw new Error(`Missing story: ${slug}`);
  return hit;
};

/** "16 Nov 2026" */
export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace("Sept", "Sep");
