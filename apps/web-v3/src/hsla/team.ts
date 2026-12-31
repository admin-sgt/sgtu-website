/** The teachers: name, post and photograph from content.ts, the rest from each one's official page (team.json, read 31 Dec 2026). */
import official from "./team.json";
import { faculty } from "./content";

export type Details = {
  email: string; experience: string; publications: string; conferences: string; awards: string;
  qualifications: string[]; books: string[]; bio: string[]; teaching: string[]; research: string[];
};
const pages = official as Record<string, Details>;

/** Those with a page of their own. Ms. Bhawna Tomar's returns 404 on the official site, so she is listed without one. */
export const team = faculty.flatMap((p) => (p.photo && p.profile && pages[p.slug] ? [{ ...p, photo: p.photo, href: p.profile, role: p.role.replace(" | ", ", "), ...pages[p.slug] }] : []));
export type Person = (typeof team)[number];
