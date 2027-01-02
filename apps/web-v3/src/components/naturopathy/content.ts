/** What the page's parts share: finding a picture, sizing a logo, and the curves. The words are in data/schools/naturopathy.ts. */
import { added, swapOf } from "@/lib/cms";
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/naturopathy/{photos,nature,stories,yoga,faculty,alumni,accreditations,partners}/*.{webp,jpg,png}", { eager: true });
const kept = new Map(Object.entries(files).map(([path, f]) => [path.split("/").slice(-2).join("/"), f.default]));
const swap = swapOf("naturopathy/pictures");
/** Teachers' and stories' pictures belong to their own entries in the CMS; the others are shared by the pages. */
const shared = (file: string, image?: ImageMetadata) => (/^(faculty|stories)\//.test(file) ? image : swap(image, file.split("/").pop()));
/** A picture kept with the page, "folder/file". One that is missing stops the build, so that no photograph is lost unnoticed. */
export function media(file: string): ImageMetadata {
  const found = added(file) ?? shared(file, kept.get(file));
  if (!found) throw new Error(`No picture ${file} in media/schools/naturopathy`);
  return found;
}

/** A logo's size on the page: all cover about the same area, and none is shown larger than its file. */
export function sized(file: { width: number; height: number }, area: number, tallest = Infinity) {
  const ratio = file.width / file.height, width = Math.min(file.width, tallest * ratio, Math.sqrt(area * ratio));
  return { width: Math.round(width), height: Math.round(width / ratio) };
}

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const written = (date: string) => day.format(new Date(date));

type P = [number, number];
const n1 = (v: number) => v.toFixed(1);
/** A smooth line through the points. */
export const curve = (p: P[]) => p.slice(1).reduce((d, b, i) => {
  const a = p[i], before = p[i - 1] ?? a, after = p[i + 2] ?? b;
  return `${d}C${n1(a[0] + (b[0] - before[0]) / 6)} ${n1(a[1] + (b[1] - before[1]) / 6)} ${n1(b[0] - (after[0] - a[0]) / 6)} ${n1(b[1] - (after[1] - a[1]) / 6)} ${n1(b[0])} ${n1(b[1])}`;
}, `M${n1(p[0][0])} ${n1(p[0][1])}`);
