/**
 * The faculty's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else is left alone: the apply portal, documents, and the faculty's blog, which has no pages here.
 */
import { live } from "@/data/site";
import { articles, NEWS } from "./articles";
import { programmePages, PROGRAMMES } from "./programmes";
import { withPage } from "./team";

export const TEAM = "/pharmacy/our-team", DEAN = "/pharmacy/meet-the-dean", LABS = "/pharmacy/labs", PLACEMENTS = "/pharmacy/placements";
const own: Record<string, string> = {
  "/pharmacy": "/pharmacy",
  "/pharmacy/index": "/pharmacy",
  "/pharmacy/about": TEAM, // its directory of teachers is what is linked to
  "/pharmacy/meet-the-dean": DEAN,
  "/pharmacy/programmes": PROGRAMMES,
  "/pharmacy/programmes/index": PROGRAMMES,
  "/pharmacy/news-and-events": NEWS,
  "/pharmacy/news-and-events/index": NEWS,
  // Two events of 2024 have a second page there. Here each has one.
  "/pharmacy/news-and-events/two-day-workshop-focused-on-revising-the-pharmacy-syllabus": `${NEWS}/two-days-workshop-on-revised-pharmacy-syllabus`,
  "/pharmacy/news-and-events/universal-human-values": `${NEWS}/fdp-on-universal-human-values`,
  ...Object.fromEntries(withPage.map((m) => [`/pharmacy/professors/${m.slug}`, m.href])),
  ...Object.fromEntries(programmePages.map((p) => [`/pharmacy/programmes/${p.slug}`, p.href])),
  ...Object.fromEntries(articles.map((a) => [`/pharmacy/news-and-events/${a.page.replace(/\.html$/, "")}`, a.href])),
};

export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin) return href;
  const path = decodeURIComponent(url.pathname).replace(/(\.html|\/)$/, "");
  return own[path] ?? own[path.toLowerCase()] ?? href;
}
