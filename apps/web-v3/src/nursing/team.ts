/**
 * The school's teachers, in the order of sgtuniversity.ac.in/nursing/about (read 31 Dec 2026), and what each one's
 * own page there says. Names, posts and portraits are content.ts's; team.json holds the rest.
 * `department` is the speciality named in the teacher's own post, degree or teaching interests. Private email addresses are left out.
 */
import { faculty } from "./content";
import details from "./team.json";

type Details = { qualification: string; department: string; facts: string[][]; email: string; bio: string[]; teaching: string[]; research: string[]; awards: string[] };
export const team = faculty.map((f) => {
  const d = (details as Record<string, Details>)[f.slug];
  if (!d) throw new Error(`nursing: no details for ${f.slug}`);
  return { ...f, ...d, href: f.profile };
});
export type Person = (typeof team)[number];
