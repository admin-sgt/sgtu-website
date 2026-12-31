/**
 * News and events: every story that opens from sgtuniversity.ac.in/dental/news-and-events (read 31 Dec 2026), newest first, by the
 * date in that list; the MDS orientation by the date in its own text. Typing mistakes are corrected.
 */
import { news, newsPhoto } from "./content";
import data from "./data/stories.json";
import { shot, type Item, type Shot } from "./media";
import { NEWS, link } from "./pages";

const orientation = "orientation-programme-for-newly-admitted-mds-students";
export const articles = data.map((s) => {
  const home = news.find((n) => n.page.includes(orientation))!;
  const photos: Shot[] = s.slug === orientation ? [{ src: newsPhoto(home.file), alt: home.alt }] : s.figs.map((f) => ({ ...shot(f), cap: undefined, note: undefined }));
  if (!photos.length) throw new Error(`dental: no photograph for ${s.slug}`);
  return { slug: s.slug, title: s.title, date: s.date, path: `${NEWS}/${s.slug}`, href: link(`${NEWS}/${s.slug}`), photos, items: s.items as Item[] };
});
export type Article = (typeof articles)[number];
/** "16 November 2026" */
export const day = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
