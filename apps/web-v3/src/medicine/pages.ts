/**
 * The faculty's content links to sgtuniversity.ac.in. Where this site has the page itself, `here` turns the live address into ours;
 * anything else (the Apply portal, documents, counselling, the inner pages of the hospital's own site, the blog) is left alone.
 */
import { hospital, type Department } from "@/data/schools/medicine-details";
import { live } from "@/data/site";
import { articles, NEWS } from "./articles";
import { PROGRAMMES, programmePages } from "./programmes";
import { DEAN, departments, TEAM, team } from "./team";

export { NEWS } from "./articles";
export { PROGRAMMES } from "./programmes";
export { DEAN, TEAM } from "./team";
export const DEPARTMENTS = "/medicine/departments";
export const HOSPITAL = "/medicine/hospital";
export const PLACEMENTS = "/medicine/placements";
export const NMC = "/medicine/nmc";
export const departmentPage = (d: Department) => `${DEPARTMENTS}/${d.id}`;

const key = (href: string) => decodeURIComponent(new URL(href, live("/")).pathname).replace(/(\/index)?(\.html|\/)?$/, "").toLowerCase();
const own = new Map<string, string>([
  ["/medical", "/medicine"],
  // The official "About" is the directory with a few lines above it.
  ["/medical/about", TEAM],
  ["/medical/meet-the-dean", DEAN],
  ["/medical/programmes", PROGRAMMES],
  ["/medical/departments", DEPARTMENTS],
  ["/medical/news-and-events", NEWS],
  ["/medical/nmc", NMC],
  ["/medical/nmc-info/details-of-affiliated-university", `${NMC}#heads`],
  ["/medical/nmc-info/details-of-dean-principal-and-medical-superintendent", `${NMC}#heads`],
  ["/medical/nmc-info/list-of-admitted-students-details", `${NMC}#students`],
  ["/medical/nmc-info/curriculum-timetable", `${NMC}#timetable`],
  ["/medical/nmc-info/results-of-examinations", `${NMC}#results`],
  ...team.map((m): [string, string] => [key(m.live), m.href]),
  ...departments.map((d): [string, string] => [key(d.href), departmentPage(d)]),
  ...programmePages.map((p): [string, string] => [key(p.live), p.href]),
  ...articles.map((a): [string, string] => [key(a.page), a.href]),
]);

export function here(href: string): string {
  if (/^[#/]/.test(href) && !href.startsWith("/medical")) return href;
  if (href === hospital.site) return HOSPITAL;
  const url = new URL(href, live("/"));
  if (url.origin !== new URL(live("/")).origin || /\.pdf$/i.test(url.pathname)) return href;
  return own.get(key(href)) ?? href;
}
