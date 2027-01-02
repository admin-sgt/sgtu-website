/** What the page's parts share: finding a photograph or a logo. The words stay in data/schools/medicine*.ts (or the CMS). */
import { added, swapOf } from "@/lib/cms";
import type { ImageMetadata } from "astro";

type Folder = "photos" | "stories" | "faculty";
const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/medicine/{photos,stories,faculty}/*.webp", { eager: true });
const kept = new Map(Object.entries(files).map(([path, f]) => [path.split("/").slice(-2).join("/"), f.default]));

const swap = swapOf("medicine/pictures");
/** A picture kept with the page, by folder and name. One that is missing stops the build: a story never loses its photograph unnoticed. */
export function media(folder: Folder, name: string): ImageMetadata {
  const own = kept.get(`${folder}/${name}.webp`), found = added(name) ?? (folder === "photos" ? swap(own, name) : own);
  if (!found) throw new Error(`No picture ${folder}/${name}.webp in media/schools/medicine`);
  return found;
}
/** A teacher's portrait, by the name of the profile. One teacher has none. */
export const face = (id?: string) => (id ? kept.get(`faculty/${id}.webp`) : undefined);

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const marks = new Map(Object.entries(import.meta.glob<{ default: ImageMetadata }>("../../media/schools/medicine/companies/*.{svg,webp}", { eager: true })).map(([p, f]) => [p.split("/").pop()!.replace(/\.\w+$/, ""), f.default]));
/** A company's logo. Where only a tiny one exists there is none here, and the name is set in type until a sharp file comes. */
export const companyLogo = (name: string) => marks.get(slug(name));
const universities = new Map(Object.entries(import.meta.glob<{ default: ImageMetadata }>("../../media/partners/*.webp", { eager: true })).map(([p, f]) => [p.split("/").pop()!.replace(".webp", ""), f.default]));
export const partnerLogo = (name: string) => universities.get(slug(name));

const models = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/medicine/{body,organs,specimens}/*.webp", { eager: true });
/** The figure ("base") and what lights up in it, the organs, and the specimens under the numbers. */
export const model = (folder: "body" | "organs" | "specimens", name: string) => models[`../../media/schools/medicine/${folder}/${name}.webp`]!.default;

/** A logo's size on the page: all cover about the same area, so a square one does not look smaller than a wide one. None is shown larger than its file, unless it is a drawing. */
export function sized(file: { width: number; height: number; format?: string }, { area, widest = Infinity, tallest = Infinity }: { area: number; widest?: number; tallest?: number }) {
  const ratio = file.width / file.height, width = Math.min(file.format === "svg" ? Infinity : file.width, widest, tallest * ratio, Math.sqrt(area * ratio));
  return { width: Math.round(width), height: Math.round(width / ratio) };
}
