/** The addresses of the faculty's pages. They are those of sgtuniversity.ac.in, letter for letter, without ".html". */
export const HOME = "/dental";
export const PROGRAMMES = `${HOME}/programmes`;
export const DEPARTMENTS = `${HOME}/departments`;
export const ABOUT = `${HOME}/about`;
export const TEACHERS = `${ABOUT}#teachers`;
export const PROFESSORS = `${HOME}/professors`;
export const DEAN = `${HOME}/meet-the-dean`;
export const NEWS = `${HOME}/news-and-events`;
export const DISCLOSURE = `${HOME}/mandatory-disclosure`;

export const SCHOOL = "Faculty of Dental Sciences";

/** A path of the official website as our own: without ".html" or "index.html". */
export const own = (path: string) => path.replace(/(\/index)?\.html$/, "");
/** Some official addresses hold spaces or a dash; a link writes them in full. */
export const link = (path: string) => encodeURI(path);

/** The faculty's pages, in the bar's order. `of`: other addresses that belong to this entry. */
export const pages: { label: string; href: string; of?: string[] }[] = [
  { label: "Programmes", href: PROGRAMMES },
  { label: "Departments", href: DEPARTMENTS },
  { label: "Dean", href: DEAN },
  { label: "About and faculty", href: ABOUT, of: [PROFESSORS, `${HOME}/oral-health-schools-centre`, `${HOME}/oral-maxillofacial-implantology-centre`, `${HOME}/tobacco-control-and-oral-health`] },
  { label: "News and events", href: NEWS },
  { label: "Disclosures", href: DISCLOSURE },
];
