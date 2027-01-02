/**
 * The faculty's teachers. Names, photographs, designations, departments and their order are the directory's (data/schools/medicine-people.ts);
 * the rest is in team.json, from each person's page on sgtuniversity.ac.in/medical/professors, read 29 Dec 2026. Their words are kept, with
 * slips of typing put right. Left out there:
 * - what the directory contradicts (an older designation) and what the page's own newer figures overtake (years of work, numbers of articles);
 * - addresses at Gmail, Yahoo or Rediffmail, which are private ones, and university addresses that stand on several people's pages;
 * - registration numbers that are empty, "NA", or the same for two people (DMC-85132, RMC-30898, HMC-9115).
 *
 * Nothing but the directory's entry is known of three: Dr. Rachana and Dr. Deepika Singh have no page, and the page of Dr. Donepudi Aswini
 * is headed with another teacher's name.
 */
import type { ImageMetadata } from "astro";
import { face } from "@/components/medicine/content";
import { academic, bodily, type Bodily, type Department } from "@/data/schools/medicine-details";
import { faculty } from "@/data/schools/medicine-people";
import { profiles } from "@/lib/cms";
import saved from "./team.json";

type Details = {
  id: string; qualification?: string[]; experience?: string; registration?: string; publications?: string; conferences?: string; awards?: string;
  email?: string; teaching?: string[]; research?: string[]; bio?: string[];
};
const details = profiles("medicine", saved as Details[], true);
export type Group = "pre" | "para" | "clinical";
export type Member = Omit<Details, "id"> & { slug: string; name: string; role: string; department: Department; group: Group; photo?: ImageMetadata; live: string; href: string; dean: boolean };

export const TEAM = "/medical/about";
export const DEAN = "/medical/meet-the-dean";

/** All 21, those with an organ first, as on /medical. */
export const departments: (Department & Partial<Bodily>)[] = [...bodily, ...academic.flatMap((g) => g.items)];
/** The colour of a staff card: pre-clinical, para-clinical or clinical, as in the row on /medical. */
export const groupOf = (d: Department): Group => (["pre", "para"] as const)[academic.slice(0, 2).findIndex((g) => g.items.some((x) => x.id === d.id))] ?? "clinical";

const known = new Map(details.map((d) => [d.id, d]));
/** Everyone in the directory, in its order. */
export const team: Member[] = faculty.map((p) => {
  const department = departments.find((d) => d.area === p.area);
  if (!department) throw new Error(`${p.name} is in the department "${p.area}", which /medical does not have. Correct "department" in the CMS: it must be written exactly as for the other teachers.`);
  const { id, ...more } = known.get(p.id) ?? { id: p.id }, slug = id.toLowerCase(), dean = id === "dr-satya-vrat-arya";
  return { ...more, slug, name: p.name, role: p.role, department, group: groupOf(department), photo: (p.photo?.src as ImageMetadata | undefined) ?? face(id), live: p.href!, dean, href: dean ? DEAN : `/medical/professors/${id}` };
});
if (new Set(team.map((m) => m.slug)).size !== team.length) throw new Error("Two teachers share an address");
export const teachersOf = (d: Department) => team.filter((m) => m.department.id === d.id);
/** Departments in the order of the directory. */
export const directory = [...new Set(team.map((m) => m.department))];
/** Cards to a row on a wide screen: five, or four where that fills the last row better. */
export const perRow = (n: number) => (n <= 5 ? 5 : [5, 4, 6].reduce((best, c) => ((n % c || c) / c > (n % best || best) / best ? c : best)));
