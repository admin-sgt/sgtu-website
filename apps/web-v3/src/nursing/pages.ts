/** The addresses of the school's pages. They are those of sgtuniversity.ac.in, letter for letter, without ".html". */
export const HOME = "/nursing";
export const PROGRAMMES = `${HOME}/programmes`;
export const DEPARTMENTS = `${HOME}/departments`;
export const ABOUT = `${HOME}/about`;
export const TEACHERS = `${ABOUT}#teachers`;
export const PROFESSORS = `${HOME}/professors`;
export const DEAN = `${HOME}/meet-the-dean`;
export const HOSPITAL = `${HOME}/parent-hospital`;
export const AFFILIATED = `${HOME}/affiliated-hospital`;
export const COMMUNITY = `${HOME}/community-posting`;
export const PLACEMENTS = `${HOME}/placements`;
export const NEWS = `${HOME}/news-and-events`;

export const SCHOOL = "School of Nursing";

/** A path of the official website as our own: without ".html" or "index.html". */
export const own = (path: string) => path.replace(/(\/index)?\.html$/, "");

/** The school's pages, in the bar's order. `of`: other addresses that belong to this entry. */
export const pages: { label: string; href: string; of?: string[] }[] = [
  { label: "Programmes", href: PROGRAMMES },
  { label: "Departments", href: DEPARTMENTS },
  { label: "About and faculty", href: ABOUT, of: [PROFESSORS] },
  { label: "Dean", href: DEAN },
  { label: "Hospitals", href: HOSPITAL, of: [AFFILIATED, COMMUNITY] },
  { label: "Placements", href: PLACEMENTS },
  { label: "News", href: NEWS },
];
