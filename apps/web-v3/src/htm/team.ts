/**
 * The school's teachers, in the order of its own list. What is said of each is in team.json, from their pages on
 * sgtuniversity.ac.in/htm/professors, read 31 Dec 2026, with spelling and the names of degrees made alike.
 */
import type { ImageMetadata } from "astro";
import { photo } from "./photos";
import publications from "./publications.json";
import data from "./team.json";

type Row = { slug: string; name: string; post: string; photo: string; by: string; experience: string; qualification: string[]; teaching: string[]; research: string[]; bio: string[]; publications?: string; email?: string };
export type Work = { kind: string; year: number; title: string; by: string };
export type Member = Omit<Row, "photo"> & { photo: ImageMetadata; href: string; works: Work[] };
export const works = publications as Work[];
export const team: Member[] = (data as Row[]).map((m) => ({ ...m, photo: photo(m.photo), href: `/htm/professors/${m.slug}`, works: works.filter((w) => w.by.includes(m.by)) }));
