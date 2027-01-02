/**
 * The school's twelve teachers. Names, photos, jobs and their order come from the school's file (data/schools/design.ts); the rest is
 * in team.json, from each person's page on sgtuniversity.ac.in/fashion/professors, read 29 Dec 2026. Words are theirs, longer texts
 * split into paragraphs. Left out: fields that are empty there, and one address that is not a university one.
 */
import type { ImageMetadata } from "astro";
import { designSchool } from "@/data/schools/design";
import type { Photo } from "@/data/schools/types";
import { slug as fileOf } from "@/components/design/logos";
import { profiles, words } from "@/lib/cms";
import saved from "./team.json";

type Details = {
  slug: string; name: string; qualification: string[]; experience?: string; publications?: string; conferences?: string; awardCount?: string;
  awards?: string[]; email?: string; teaching: string[]; research: string[]; bio: string[];
};
const details = profiles("design", saved as Details[]);
export type Member = Details & { role: string; href: string; photo: ImageMetadata; cut?: ImageMetadata; dean: boolean };

const cuts = import.meta.glob<{ default: ImageMetadata }>("../media/schools/design/teachers/cut/*.webp", { eager: true });
const people = designSchool.sections.flatMap((s) => (s.kind === "people" && s.id === "people" ? s.people : []));

export const team: Member[] = people.flatMap((p) => {
  const d = details.find((x) => x.name === p.name);
  if (!d) return [];
  const dean = p.role.includes("Dean") && !p.role.includes("Associate");
  return [{
    ...d, role: p.role, dean, href: dean ? "/fashion/meet-the-dean" : `/fashion/professors/${d.slug}`,
    photo: (p.photo as Photo).src as ImageMetadata, cut: cuts[`../media/schools/design/teachers/cut/${fileOf(p.name)}.webp`]?.default,
  }];
});
/** The page of someone named on the school's page, if they have one. */
export const pageOf = (name: string) => team.find((m) => m.name === name)?.href;

/** "Message From Our Dean" on sgtuniversity.ac.in/fashion, word for word. */
export const deanMessage = words("design/meet-the-dean", "Meet the dean", [
  "Dear Faculty, Staff, and Students,",
  "As we stride into a new era of creativity and sustainability in the fashion world, I am thrilled to witness the burgeoning innovations that continue to shape our industry. At SGT University's School of Design, we stand at the forefront of these exciting developments.",
  "Digital fashion, with its fusion of technology and style, is revolutionizing the way we perceive and interact with clothing. From virtual runway shows to augmented reality dressing rooms, our students are exploring the endless possibilities this realm offers, pushing boundaries and redefining the fashion landscape.",
  "Moreover, our commitment to sustainability remains unwavering. As guardians of our planet, we recognize the imperative to adopt eco-friendly practices and promote ethical production methods. Through initiatives such as upcycling, zero-waste design, and eco-conscious materials sourcing, we strive to minimize our environmental footprint while maximizing our impact on creating a more sustainable future.",
  "As we embark on this journey of innovation and sustainability, let us continue to inspire and empower one another, fostering a community of creativity, compassion, and consciousness.",
  "Together, let's shape the future of fashion.",
]);
