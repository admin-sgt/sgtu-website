/**
 * News and events: every story that opens on sgtuniversity.ac.in/nursing/news-and-events (read 31 Dec 2026),
 * newest first, by the date in that list. Typing mistakes are corrected. A photograph showing personal phone
 * numbers and a bank account (conference 2024) is left out.
 */
import { alts } from "./alts";
import { news, photo as homePhoto } from "./content";
import { NEWS } from "./pages";
import stories from "./stories.json";

export type Block = { p?: string; h?: string; li?: string[] };
export type Shot = { src: ImageMetadata; alt: string; whole?: true };
const files = import.meta.glob<{ default: ImageMetadata }>("../media/nursing/stories/*", { eager: true });
const shot = (path: string, slug: string): Shot => {
  const name = path.split("/")[1];
  const src = path.startsWith("photos/") ? homePhoto(name) : files[`../media/nursing/stories/${name}`]?.default;
  const alt = (path.startsWith("photos/") && news.find((n) => n.url === `${NEWS}/${slug}`)?.alt) || alts[name];
  if (!src || !alt) throw new Error(`nursing: photo or its text missing: ${path}`);
  // a poster is never cropped
  return { src, alt, whole: /^Poster (of|announcing)/.test(alt) || undefined };
};
export const articles = stories.map(({ photos, body, ...s }) => ({ ...s, href: `${NEWS}/${s.slug}`, photos: photos.map((p) => shot(p, s.slug)), body: body as Block[] }));
export type Article = (typeof articles)[number];
export const article = (slug: string) => {
  const hit = articles.find((a) => a.slug === slug);
  if (!hit) throw new Error(`nursing: missing story ${slug}`);
  return hit;
};
/** "16 Nov 2026" */
export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).replace("Sept", "Sep");
