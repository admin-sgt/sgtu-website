/**
 * The school's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else is left alone.
 */
import { live } from "@/data/site";
import { articles, slugOf } from "./articles";
import { programmePages } from "./programmes";

const own: Record<string, string> = {
  "/fashion": "/fashion",
  "/fashion/index": "/fashion",
  "/fashion/about": "/fashion/about",
  "/fashion/programmes": "/fashion/programmes",
  "/fashion/programmes/index": "/fashion/programmes",
  "/fashion/meet-the-dean": "/fashion/meet-the-dean",
  "/fashion/placements": "/fashion/placements",
  "/fashion/news-and-events": "/fashion/news-and-events",
  "/fashion/news-and-events/index": "/fashion/news-and-events",
};
const degrees = new Set(programmePages.map((p) => p.href));

export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin) return href;
  const path = decodeURIComponent(url.pathname).replace(/(\.html|\/)$/, "");
  if (own[path]) return own[path];
  if (path.startsWith("/fashion/news-and-events/")) return articles.find((a) => a.slug === slugOf(path))?.href ?? href;
  return degrees.has(path) ? path : href;
}
