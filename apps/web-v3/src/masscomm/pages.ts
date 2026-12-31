/** The addresses of the school's pages. They are those of sgtuniversity.ac.in, letter for letter, without ".html". */
export const HOME = "/masscomm";
export const PROGRAMMES = `${HOME}/programmes`;
export const ABOUT = `${HOME}/about`;
export const TEACHERS = `${ABOUT}#teachers`;
export const DEAN = `${HOME}/meet-the-dean`;
export const NEWS = `${HOME}/news-and-events`;
export const ALUMNI = `${HOME}/star-alumni`;
export const PROFESSORS = `${HOME}/professors`;

export const SCHOOL = "School of Emerging Media, Communication & Film Studies";

/** A path of the official website as our own: without ".html" or "index.html". */
export const own = (path: string) => path.replace(/(\/index)?\.html$/, "");

/** The school's pages, in the bar's order. `of`: pages below another address that belong to this entry. */
export const pages = [
  { label: "Programmes", href: PROGRAMMES },
  { label: "About and teachers", href: ABOUT, of: PROFESSORS },
  { label: "Dean", href: DEAN },
  { label: "News", href: NEWS },
  { label: "Star alumni", href: ALUMNI },
];
