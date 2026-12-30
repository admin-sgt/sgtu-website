/**
 * The school's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else is left alone.
 */
import { live } from "@/data/site";
import { articles } from "./articles";
import { programmePages } from "./programmes";
import { DEAN, withPage } from "./team";

const NEWS = "/business/news-and-events";
const own: Record<string, string> = {
  "/cm": "/business",
  "/cm/index": "/business",
  "/cm/about": "/business/our-team",
  "/cm/meet-the-dean": DEAN,
  "/cm/programmes": "/business/programmes",
  "/cm/programmes/index": "/business/programmes",
  "/cm/news-and-events": NEWS,
  "/cm/news-and-events/index": NEWS,
  "/cm/journal_of_management_insights": "/business/journal",
  // The same session told on two pages there, on one here.
  "/cm/news-and-events/basics-of-investing-and-riding-the-market-roller-coaster": `${NEWS}/interactive-session-on-basics-of-investing-and-riding-the-market-rollercoaster`,
  ...Object.fromEntries(withPage.map((m) => [`/cm/professors/${m.slug}`, m.href])),
  ...Object.fromEntries(programmePages.map((p) => [`/cm/programmes/${p.slug}`, p.href])),
  ...Object.fromEntries(articles.flatMap((a) => ["/cm", "/life-at-sgt"].map((from) => [`${from}/news-and-events/${a.slug}`, a.href]))),
};

export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin) return href;
  const path = decodeURIComponent(url.pathname).replace(/(\.html|\/)$/, "");
  return own[path] ?? own[path.toLowerCase()] ?? href;
}
