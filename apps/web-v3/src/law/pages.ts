/**
 * School content, from data/schools/law.ts or the CMS, links to the live site. Where this
 * site has the page itself, `here` turns the live address into ours; anything else is left alone.
 */
import { live } from "@/data/site";
import { cells } from "./cells";
import { programmePages } from "./programmes";
import { news } from "./stories";
import { team } from "./team";

const pages = new Set([
  "/law/our-team", "/law/legal-luminaries", "/law/justice-rajesh-bindal", "/law/journal", "/law/programmes", "/law/news-and-events",
  ...cells.map((c) => c.path), ...team.map((m) => m.href), ...programmePages.map((p) => p.href), ...news.map((n) => n.href),
]);
const documents: Record<string, string> = {
  "/law/docs/cerificate courses.pdf": "/law/cells/centre-for-sports-law-and-athlete-welfare#course",
  "/law/docs/moot-court.pdf": "/law/cells/moot-court-society#lokmantra",
};
export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin) return href;
  const path = decodeURIComponent(url.pathname);
  const page = path.replace(/(\/index)?\.html$/, "");
  return documents[path] ?? (pages.has(page) ? page + url.hash : href);
}
