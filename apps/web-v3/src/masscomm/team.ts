/** The school's teachers, in the order of sgtuniversity.ac.in/masscomm/about (read 30 Dec 2026), and what each one's own page says. */
import type { ImageMetadata } from "astro";
import { PROFESSORS } from "./pages";
import team_ from "./team.json";

export type Person = Omit<(typeof team_)[number], "photo" | "facts"> & { photo: ImageMetadata; href: string; facts: [string, string][] };

const files = import.meta.glob<{ default: ImageMetadata }>("../media/masscomm/team/*.{jpg,webp}", { eager: true });
export const team: Person[] = team_.map((p) => ({ ...p, facts: p.facts as [string, string][], photo: files[`../media/masscomm/team/${p.photo}`].default, href: `${PROFESSORS}/${p.slug}` }));
