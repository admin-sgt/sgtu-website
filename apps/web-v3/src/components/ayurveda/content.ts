/** What the page's parts share: finding a photograph or a logo. The words stay in data/schools/ayurveda*.ts (or the CMS). */
import { added, swapOf } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import type { Photo } from "@/data/schools/types";

const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/ayurveda/{stories,photos,departments,faculty,companies}/*.{webp,jpg,png}", { eager: true });
const kept = new Map(Object.entries(files).map(([path, f]) => [path.split("/").slice(-2).join("/"), f.default]));

const swap = swapOf("ayurveda/pictures");
/** A picture kept with the page, by folder and file name. One that is missing stops the build: a story never loses its photograph unnoticed. */
export function media(folder: "stories" | "photos" | "departments" | "faculty" | "companies", file: string): ImageMetadata {
  const own = kept.get(`${folder}/${file}`), found = added(file) ?? (/photos|departments/.test(folder) ? swap(own, file) : own);
  if (!found) throw new Error(`No picture ${folder}/${file} in media/schools/ayurveda`);
  return found;
}

/** The copy kept with the page of a teacher's photograph, given by its address on the live site: spaces are hyphens, brackets go. */
export function face(photo?: Photo): { src: ImageMetadata; name?: string } | undefined {
  if (!photo) return;
  if (typeof photo.src !== "string") return { src: photo.src };
  const name = decodeURIComponent(photo.src.split("/").pop()!).replace(/\.(jfif|jpeg)$/, ".jpg").replace(/[(),]/g, "").replace(/[\s_-]+/g, "-").replace("-.", ".");
  const src = kept.get(`faculty/${name}`);
  return src && { src, name };
}

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const companyLogo = (name: string) => kept.get(`companies/${slug(name)}.webp`);
const universities = new Map(Object.entries(import.meta.glob<{ default: ImageMetadata }>("../../media/partners/*.webp", { eager: true })).map(([p, f]) => [p.split("/").pop()!.replace(".webp", ""), f.default]));
export const partnerLogo = (name: string) => universities.get(slug(name));

/** A logo's size on the page: all cover about the same area, so a square one does not look smaller than a wide one, and none is shown larger than its file. */
export function sized(file: { width: number; height: number }, { area, widest = Infinity, tallest = Infinity }: { area: number; widest?: number; tallest?: number }) {
  const ratio = file.width / file.height, width = Math.min(file.width, widest, tallest * ratio, Math.sqrt(area * ratio));
  return { width: Math.round(width), height: Math.round(width / ratio) };
}
