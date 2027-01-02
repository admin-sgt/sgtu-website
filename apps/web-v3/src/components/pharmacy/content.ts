/**
 * What the page's parts share. The words stay in data/schools/pharmacy.ts,
 * data/schools/pharmacy-details.ts and data/programmes.ts (or the CMS); nothing here adds to them.
 */
import { added, swapOf } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { levels, programmes, type Programme } from "@/data/programmes-live";
import { facts, type Facts } from "@/data/schools/pharmacy-details";
import type { Photo } from "@/data/schools/types";
import { live } from "@/data/site";

/* ── Words ─────────────────────────────────────────────────────────── */
/** The straight apostrophes and quotation marks of the content files set as type. The words stay as they are. */
export const typeset = (t: string) => t.replace(/(^|[\s(“])'(?=\S)/g, "$1‘").replaceAll("'", "’");

/* ── Pictures ──────────────────────────────────────────────────────── */
/**
 * The content files point at the live site for the faculty's photographs. The same files are kept in
 * media/schools/pharmacy, so they can be served in the right size for each screen. In a name, spaces become
 * hyphens and commas go. A picture that is not among them loads from its own address.
 */
const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/pharmacy/{stories,portraits,photos,programmes,companies,partners,accreditations}/*.{webp,jpg,svg}", { eager: true });
const kept = new Map(Object.entries(files).map(([path, f]) => [path.split("/").slice(-2).join("/"), f.default]));
const tidy = (name: string) => decodeURIComponent(name).replaceAll(",", "").replace(/[\s-]+/g, "-");
const swap = swapOf("pharmacy/pictures");
export const media = (folder: string, name: string) => { const own = kept.get(`${folder}/${tidy(name)}`); return added(name) ?? (/photos|programmes/.test(folder) ? swap(own, name) : own); };

/** The copy kept with the page of a photograph given by its address. */
export function local(photo: Photo): Photo {
  if (typeof photo.src !== "string") return photo;
  const [folder, name] = photo.src.split("/").slice(-2);
  return { ...photo, src: media(folder === "news-and-events" ? "stories" : folder, name) ?? photo.src };
}
/** A teacher's portrait: the official photograph before one studio ground, all framed alike, the face as it is. Without one, the official file. */
export const portrait = (photo?: Photo) => (photo && typeof photo.src === "string" ? media("portraits", photo.src.split("/").pop()!.replace(/\.\w+$/, ".webp")) : undefined) ?? photo?.src;

/* ── Logos ─────────────────────────────────────────────────────────── */
/** Some marks carry more colour than others of the same size, or have more air inside them: how much of the usual area each gets. */
const weight: Record<string, number> = {
  "apollo-hospitals": 1.25, belco: 0.85, gsk: 0.8, dabur: 0.9, "religare-health-insurance": 1.1,
  "university-of-kent": 0.7, "vilnius-tech": 0.8, "binawan-university": 0.9, "bhms-business-hotel-management-school": 0.85, "polonia-university": 0.85, "keele-university": 0.85,
};
/** This file is larger than what is in it. */
const real: Record<string, number> = { "dr-nature-wellness": 300 };
/**
 * A logo at a size that covers about the same area as the others, so a square one does not look smaller than a wide one.
 * An SVG is taken where there is one. Anything else is never shown at more than half its own width, so it stays sharp on every screen.
 * It is made anew at twice the size it is shown at, never linked to as it is: the files are larger than needed, and the build deletes an
 * original that another page shows only through the image service.
 */
export async function logo(folder: string, name: string, { area, widest, tallest = Infinity }: { area: number; widest: number; tallest?: number }) {
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const file = media(folder, `${slug}.svg`) ?? media(folder, `${slug}.webp`);
  if (!file) return;
  const ratio = file.width / file.height, drawn = file.format === "svg";
  const width = Math.min(widest, tallest * ratio, Math.sqrt(area * (weight[slug] ?? 1) * ratio), drawn ? Infinity : (real[slug] ?? file.width) / 2);
  const size = { width: Math.round(width), height: Math.round(width / ratio) };
  if (drawn) return { src: file.src, ...size };
  return { src: (await getImage({ src: file, format: "webp", quality: 90, width: Math.min(file.width, size.width * 2) })).src, ...size };
}

/* ── Programmes ────────────────────────────────────────────────────── */
/** The faculty's four groups, as its own list has them. */
const names: Record<string, { id: string; title: string }> = { ug: { id: "bachelor", title: "Bachelor" }, pg: { id: "master", title: "Master" }, phd: { id: "doctoral", title: "Ph.D." }, short: { id: "diploma", title: "Diploma" } };
/** `face` is the place of its photograph in the strip that the flasks open on (molecule/programmes.webp), which has them in the order of pharmacy-details.ts. */
export type Course = Programme & Partial<Facts> & { title: string; short: string; row: string; face: number };
export type Group = { id: string; title: string; items: Course[] };

export function taught(schools: string[]): Group[] {
  const mine = programmes.filter((p) => schools.includes(p.school)), strip = Object.keys(facts);
  return levels.map((l) => ({
    ...(names[l.id] ?? { id: l.id, title: l.label }),
    items: mine.filter((p) => p.level === l.id).map((p): Course => {
      const f = facts[p.id];
      // The list of all the university's programmes leaves out the asterisk, and a space.
      const title = p.name.replace(/(\w)\(/, "$1 (").replace("Diploma In", "Diploma in").replace("(Pharm. D.)", "(Pharm.D.)");
      return { ...p, ...f, short: f?.short ?? p.subject, title: f?.starred ? title.replace(/\)$/, "*)") : title, href: p.href.startsWith("http") ? p.href : live(p.href), row: p.id.replace(/^pharmacy-/, "p-"), face: strip.indexOf(p.id) };
    }),
  })).filter((g) => g.items.length);
}
