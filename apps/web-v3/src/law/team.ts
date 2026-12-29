/**
 * Everyone who teaches at the School of Law. team.json holds the profiles published at
 * sgtuniversity.ac.in/law/our-team.html and /law/professors/, read 28 Dec 2026: facts as
 * published, with only spelling, spacing and broken line ends corrected.
 */
import type { ImageMetadata } from "astro";
import data from "./team.json";

type Group = "dean" | "distinguished" | "professors" | "assistant" | "ta" | "global" | "visiting";
type Profile = {
  slug: string; name: string; role: string; note?: string; group: Group; photo?: string; bio: string[];
  qualification?: string; experience?: string; publications?: string; conferences?: string;
  awards?: string[]; awardCount?: string; email?: string; teaching?: string[]; research?: string[];
};
export type Member = Omit<Profile, "photo"> & { photo: ImageMetadata; href: string };

const photos = import.meta.glob<{ default: ImageMetadata }>(["./media/team/*.{jpg,webp}", "./media/faculty/*.jpg"], { eager: true });

export const team: Member[] = (data as Profile[]).map((m) => ({
  ...m,
  photo: m.photo
    ? photos[`./media/faculty/${m.photo}.jpg`].default
    : (photos[`./media/team/${m.slug}.webp`] ?? photos[`./media/team/${m.slug}.jpg`]).default,
  href: m.group === "dean" ? "/law/meet-the-dean" : `/law/professors/${m.slug}`,
}));

export const members = (group: Group) => team.filter((m) => m.group === group);

/** The faculty by group, in the order the school lists them. */
export const groups = [
  { title: "Professors and associate professors", people: members("professors") },
  { title: "Assistant professors", people: members("assistant") },
  { title: "Teaching assistants", people: members("ta") },
  { title: "Global faculty", people: members("global") },
  { title: "Visiting faculty", people: members("visiting") },
];

/** The dean's message, as printed on law/our-team.html. */
export const deanMessage = [
  "At SGT University's School of Law, we shape leaders who make a meaningful impact in society. Our distinguished legal community tackles today's most pressing challenges – from safeguarding civil liberties and ensuring market fairness to protecting environmental rights and preserving religious freedoms.",
  "What sets us apart? We combine academic excellence with practical expertise, offering specialized programs that prepare students for real-world legal challenges. Our strategic location, cutting-edge curriculum, and commitment to ethical practice provide an unmatched educational experience.",
  "We take pride in developing conscientious legal professionals who not only excel in their careers but also serve underserved communities. Join us in our mission to use law as a catalyst for positive social change.",
  "Choose SGT University's School of Law – where legal excellence meets social responsibility.",
];
