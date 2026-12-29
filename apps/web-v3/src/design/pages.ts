/**
 * The school's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else is left alone.
 */
import { live } from "@/data/site";
import { articles, slugOf } from "./articles";
import { programmePages } from "./programmes";

const own: Record<string, string> = {
  "/fashion/about": "/design/our-team",
  "/fashion/meet-the-dean": "/design/meet-the-dean",
  "/fashion/placements": "/design/placements",
  "/fashion/news-and-events": "/design/news-and-events",
  "/fashion/news-and-events/index": "/design/news-and-events",
};
const degrees = new Set(programmePages.map((p) => p.href));

export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin) return href;
  const path = decodeURIComponent(url.pathname).replace(/(\.html|\/)$/, "");
  if (own[path]) return own[path];
  if (path.startsWith("/fashion/news-and-events/")) return articles.find((a) => a.slug === slugOf(path))?.href ?? href;
  const degree = path.replace("/fashion/", "/design/");
  return degrees.has(degree) ? degree : href;
}
