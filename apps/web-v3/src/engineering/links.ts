/** Addresses of the school's own pages, so nothing has to send a reader to the old site. */
import type { DeptKey } from "./content";

export const home = "/engineering";
export const deptSlugs: Record<DeptKey, string> = { cse: "computer-science", ca: "computer-applications", ece: "electronics-and-communications", mech: "mechanical-engineering", civil: "civil-engineering" };
export const deptUrl = (k: DeptKey) => `${home}/departments/${deptSlugs[k]}`;
export const newsUrl = `${home}/news-and-events`;
/** `slug` is the story's address on the old site, without ".html"; ours are lower case, with hyphens for dots. */
export const storyUrl = (slug: string) => `${newsUrl}/${slug.toLowerCase().replace(/\./g, "-")}`;
export const pages = {
  departments: `${home}/departments`, programmes: `${home}/programmes`, team: `${home}/our-team`, dean: `${home}/meet-the-dean`,
  placements: `${home}/training-and-placement`, research: `${home}/research`, international: `${home}/international`, news: newsUrl,
};
/** The row at the foot of every inner page. */
export const more: { label: string; href: string; note: string }[] = [
  { label: "Departments", href: pages.departments, note: "Five, with their labs and people" },
  { label: "Programmes", href: pages.programmes, note: "19, from BCA to Ph.D." },
  { label: "Faculty", href: pages.team, note: "Who teaches here" },
  { label: "Training and placement", href: pages.placements, note: "Preparation, offers, alumni" },
  { label: "Research and patents", href: pages.research, note: "Projects, grants, IPR Cell" },
  { label: "News and events", href: pages.news, note: "What happened lately" },
];
