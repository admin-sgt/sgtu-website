/** The addresses of the school's pages. They are those of sgtuniversity.ac.in, letter for letter, without ".html". */
export const HOME = "/hsla";
/** A page of the school, by its address below /hsla. */
export const here = (path: string) => `${HOME}/${path}`;
export const PROGRAMMES = here("programmes");
export const ABOUT = here("about");
export const TEACHERS = `${ABOUT}#teachers`;
export const PROFESSORS = here("professors");
export const DEPARTMENTS = here("departments");
export const LANGUAGES = here("centre-for-foreign-languages");
export const DEAN = here("meet-the-dean");
/** The official site keeps the school's news under "events". */
export const NEWS = here("events");
export const PLACEMENTS = here("placements");

export const SCHOOL = "School of Humanities, Social Sciences & Liberal Arts";

/** The school's pages, in the bar's order. `of`: pages below another address that belong to this entry. */
export const pages: { label: string; href: string; of?: string }[] = [
  { label: "Programmes", href: PROGRAMMES },
  { label: "Departments", href: DEPARTMENTS, of: LANGUAGES },
  { label: "About and teachers", href: ABOUT, of: PROFESSORS },
  { label: "Dean", href: DEAN },
  { label: "News and events", href: NEWS },
  { label: "Placements", href: PLACEMENTS },
];
