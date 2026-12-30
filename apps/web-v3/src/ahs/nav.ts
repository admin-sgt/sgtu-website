/**
 * The faculty's menu: a section of the home page, a page of its own, or both.
 * On the home page an item scrolls to its section; elsewhere it opens the page if there is one.
 */
export type Within = "departments" | "programmes" | "clinical" | "faculty" | "news" | "placements" | "dean" | "admissions";
export const contents: { id: Within; label: string; section?: string; page?: string }[] = [
  { id: "departments", label: "Departments", section: "departments", page: "/ahs/departments" },
  { id: "programmes", label: "Programmes", section: "programmes", page: "/ahs/programmes" },
  { id: "clinical", label: "Clinical", section: "clinical" },
  { id: "dean", label: "Dean", page: "/ahs/meet-the-dean" },
  { id: "faculty", label: "Faculty", section: "faculty", page: "/ahs/our-team" },
  { id: "news", label: "News", page: "/ahs/news-and-events" },
  { id: "placements", label: "Placements", page: "/ahs/placements" },
  { id: "admissions", label: "Admissions", section: "admissions" },
];

export type Crumb = { label: string; href: string };
/** The way back up: the faculty's home, then the index a page belongs to. */
export const up = (...rest: Crumb[]): Crumb[] => [{ label: "Allied Health Sciences", href: "/ahs" }, ...rest];
