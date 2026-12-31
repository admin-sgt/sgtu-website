/**
 * The faculty's teachers. Names, posts, departments and portraits are content.ts's, in the order of
 * sgtuniversity.ac.in/dental/about (read 31 Dec 2026); data/team.json holds what each one's own page there says.
 * Seven teachers have a page there but are not in that list: they have a page here too, and are not listed either.
 * Private email addresses are left out.
 */
import { depts, faculty, facultyPhoto, type DeptId } from "./content";
import data from "./data/team.json";
import { DEAN, PROFESSORS, link } from "./pages";

type Details = {
  slug: string; bio: string[]; qual?: string[]; exp?: string; pubs?: string; conf?: string; awards?: string; award?: string[];
  mail?: string; teach?: string[]; research?: string[]; more?: { h: string; items: string[] }[];
};
export type Person = { name: string; role: string; dept?: DeptId; photo: ImageMetadata; listed: boolean; href?: string; details?: Details };

const details = data.people as Record<string, Details | undefined>;
const isDean = (d?: Details) => d?.slug === "dr-sumit-singh-phukela";
export const team: Person[] = faculty.map((f) => {
  const d = details[f.name];
  return { name: f.name, role: f.role.replace(/^Prof and/, "Professor and"), dept: f.dept, photo: f.photo, listed: true, details: d, href: d && (isDean(d) ? DEAN : link(`${PROFESSORS}/${d.slug}`)) };
});
const extras: Person[] = data.extras.map(({ name, role, dept, photo, ...d }) => ({ name, role, dept: dept in depts ? (dept as DeptId) : undefined, photo: facultyPhoto(photo), listed: false, details: d as Details, href: link(`${PROFESSORS}/${d.slug}`) }));
/** Everyone with a page of their own. */
export const profiles = [...team, ...extras].filter((p): p is Person & { details: Details; href: string } => Boolean(p.details && !isDean(p.details)));
export const dean = team.find((p) => isDean(p.details))! as Person & { details: Details };
export const teachersOf = (id: DeptId) => team.filter((p) => p.dept === id);
