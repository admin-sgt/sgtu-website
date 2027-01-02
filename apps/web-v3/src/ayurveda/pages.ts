/**
 * The faculty's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else (the Apply portal, documents, counselling, the blog) is left alone.
 */
import { departments, type Department } from "@/data/schools/ayurveda-details";
import { programmes } from "@/data/programmes-live";
import { live } from "@/data/site";
import { articles, NEWS } from "./articles";
import { DEAN, TEAM, team } from "./team";

export const PROGRAMMES = "/ims/programmes";
export const DEPARTMENTS = "/ims/departments";
export const HOSPITAL = "/ims/hospital";
export const CREDENTIALS = "/ims/ncism_credentials";
export const departmentPage = (d: Department) => `${DEPARTMENTS}/${d.href.split("/").pop()!.replace(/\.html$/, "")}`;
export const programmePages = programmes.filter((p) => p.school === "ims").map((p) => ({ ...p, slug: p.href.split("/").pop()!.replace(/\.html$/, "") })).map((p) => ({ ...p, page: `${PROGRAMMES}/${p.slug}` }));

const key = (href: string) => decodeURIComponent(new URL(href, live("/")).pathname).replace(/(\/index)?(\.html|\/)?$/, "").toLowerCase();
const own = new Map<string, string>([
  ["/ims", "/ims"],
  ["/ims/about", TEAM],
  ["/ims/meet-the-dean", DEAN],
  ["/ims/programmes", PROGRAMMES],
  ["/ims/departments", DEPARTMENTS],
  ["/ims/hospital", HOSPITAL],
  ["/ims/outreach-campus", `${HOSPITAL}#outreach`],
  ["/ims/ncism_credentials", CREDENTIALS],
  ["/ims/news-and-events", NEWS],
  ...team.map((m): [string, string] => [key(m.live), m.href]),
  ...departments.map((d): [string, string] => [key(d.href), departmentPage(d)]),
  ...programmePages.map((p): [string, string] => [key(p.href), p.page]),
  // Some reports are under a second address too, among the hospital's outreach.
  ...articles.flatMap((a): [string, string][] => [[key(a.page), a.href], [key(a.page).replace("/news-and-events/", "/outreach-campus/"), a.href]]),
]);

export function here(href: string): string {
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin || /\.pdf$/i.test(url.pathname)) return href;
  const to = own.get(key(href));
  return to ? to + (to.includes("#") || url.hash === "#faculty" ? "" : url.hash) : href;
}
