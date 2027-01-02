/**
 * The faculty's teachers. Names, titles, portraits and their order come from the faculty's file (data/schools/pharmacy.ts); the rest is
 * in team.json, from each person's page on sgtuniversity.ac.in/pharmacy/professors, read 29 Dec 2026. Words are theirs, with spelling,
 * capitals and the names of degrees made alike. Left out: fields that are empty there, one address that is not the university's, and the
 * dean's office address where it stands as a teacher's own (Dr. Ritu Mishra, Prof. (Dr.) Vijay Bhalla). Dr. Avneet Kaur has no page
 * there, so none here.
 */
import type { ImageMetadata } from "astro";
import { portrait } from "@/components/pharmacy/content";
import { posts } from "@/data/schools/pharmacy-details";
import { pharmacySchool } from "@/data/schools/pharmacy";
import { profiles } from "@/lib/cms";
import saved from "./team.json";

type Details = {
  slug: string; qualification: string[]; experience: string; department?: string; areas?: string[]; publications?: string; conferences?: string;
  /** Awards by name where the page names them, otherwise how many. */
  awards?: string[]; awardCount?: string;
  /** Under "Awards" one page has the initials of professional associations. */
  bodies?: string[]; scholars?: string; email?: string; motto?: string; teaching: string[]; research: string[];
};
const details = profiles("pharmacy", saved as Details[]);
export type Member = Partial<Details> & { name: string; role: string; post: string; area?: string; photo: ImageMetadata; href?: string };

const people = pharmacySchool.sections.flatMap((s) => (s.kind === "people" ? s.people : []));
/** Everyone in the faculty's directory. Those without a page of their own have no `href`. */
export const team: Member[] = people.map((p) => {
  const slug = p.href?.split("/").pop()!.replace(/\.html$/, ""), d = details.find((x) => x.slug === slug);
  return { ...d, name: p.name, role: p.role, post: posts[p.name] ?? p.role, area: p.area ?? d?.department, photo: portrait(p.photo) as ImageMetadata, href: d && `/pharmacy/professors/${slug}` };
});
export const withPage = team.filter((m): m is Member & Details & { href: string } => !!m.href);
export const heads = team.filter((m) => m.role === "Head of Department");
/** In groups: a new one starts where the designation changes. */
export const groups = team.reduce<{ title: string; people: Member[] }[]>((all, m) => {
  const last = all.at(-1);
  if (last?.people[0].role === m.role) last.people.push(m); else all.push({ title: m.role, people: [m] });
  return all;
}, []).map((g) => ({ ...g, title: g.people.length === 1 ? g.title : g.title.startsWith("Head of") ? "Heads of Department" : `${g.title}s` }));
