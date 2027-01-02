/**
 * The faculty's teachers. Names, photographs, designations and their order are the directory's (data/schools/ayurveda.ts); the rest is in
 * team.json, from each person's page on sgtuniversity.ac.in/ims/professors, read 29 Dec 2026. The words are theirs, with long texts split
 * into paragraphs and slips of typing put right. Left out: fields that are empty there, "Fresher", a year printed as "205", and addresses
 * at Gmail or Yahoo, which are private ones.
 *
 * The directory's first Dr. Ravi Kaushik leads, there and here, to the page of Dr. Elleri Anup Kumar: that page has `named`, its own heading.
 */
import type { ImageMetadata } from "astro";
import { face } from "@/components/ayurveda/content";
import { departments, type Department } from "@/data/schools/ayurveda-details";
import { ayurvedaSchool } from "@/data/schools/ayurveda";
import type { PeopleBlock } from "@/data/schools/types";
import { profiles } from "@/lib/cms";
import saved from "./team.json";

type Details = {
  slug: string; name: string; qualification: string[]; experience?: string; publications?: string; conferences?: string; awardCount?: string;
  awards?: string[]; email?: string; teaching: string[]; research: string[]; bio: string[];
};
const details = profiles("ayurveda", saved as Details[]);
export type Member = Details & { listed: string; role: string; area: string; department: Department; photo: { src: ImageMetadata; name?: string }; live: string; href: string; dean: boolean };

export const TEAM = "/ims/about";
export const DEAN = "/ims/meet-the-dean";
export const directory = ayurvedaSchool.sections.find((s): s is PeopleBlock => s.kind === "people")!;

/** Everyone in the directory, in its order. `listed` is the name printed there, `name` the one their page has. */
export const team: Member[] = directory.people.map((p) => {
  const live = p.href!, file = live.split("/").pop()!.replace(/\.html$/, ""), slug = file === "dr.swati" ? "dr-swati-chauhan" : file.toLowerCase();
  const d = details.find((x) => x.slug === slug), department = departments.find((x) => x.area === p.area), photo = face(p.photo), dean = slug === "dr-geeta-singal";
  if (!department) throw new Error(`${p.name} is in the department "${p.area}", which /ims does not have. Correct "department" in the CMS: it must be written exactly as for the other teachers.`);
  if (!d || !photo) throw new Error(`Something is missing for ${p.name}`);
  return { ...d, name: slug === "dr-elleri-anup-kumar" ? "Dr. Elleri Anup Kumar" : p.name, listed: p.name, role: p.role, area: p.area!, department, photo, live, dean, href: dean ? DEAN : `/ims/professors/${file}` };
});
export const teachersOf = (d: Department) => team.filter((m) => m.department.id === d.id);
