/**
 * The school's teachers. Names, photos, jobs and their order come from the school's file (data/schools/business.ts); the rest is in
 * team.json, from each person's page on sgtuniversity.ac.in/cm/professors, read 29 Dec 2026. Words are theirs, with long texts split
 * into paragraphs and spelling put right. Left out: fields that are empty there, links to other sites, and two addresses that are
 * not university ones. Prof. Tanushri Purohit has no page there, so none here.
 */
import type { ImageMetadata } from "astro";
import { businessSchool } from "@/data/schools/business";
import type { Photo } from "@/data/schools/types";
import { local } from "@/components/business/content";
import { profiles } from "@/lib/cms";
import saved from "./team.json";

type Details = {
  slug: string; qualification: string[]; experience?: string; publications?: string; conferences?: string; awardCount?: string;
  awards?: string[]; email?: string; teaching: string[]; research: string[]; bio: string[];
};
const details = profiles("business", saved as Details[]);
export type Member = Partial<Omit<Details, "slug">> & { name: string; role: string; area?: string; photo: Photo; href?: string; slug?: string; dean: boolean };

export const DEAN = "/cm/meet-the-dean";
const people = businessSchool.sections.flatMap((s) => (s.kind === "people" ? s.people : []));

/** Everyone on the school's page. Those without a page of their own have no `href`. */
export const team: Member[] = people.map((p) => {
  const slug = p.href?.split("/").pop()!.replace(/\.html$/, "");
  const d = details.find((x) => x.slug === slug), dean = /\bDean\b/.test(p.role) && !/Associate|Deputy/.test(p.role);
  return { ...d, name: p.name, role: p.role, area: p.area, photo: local(p.photo!), dean, href: d && (dean ? DEAN : `/cm/professors/${slug}`) };
});
export const withPage = team.filter((m): m is Member & Details & { href: string } => !!m.href);
export const pictureOf = (m: Member) => m.photo.src as ImageMetadata;
