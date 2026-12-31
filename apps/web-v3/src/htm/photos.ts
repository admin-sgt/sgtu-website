/** The school's photographs, by their path in media/htm. A wrong name stops the build. */
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
const files = import.meta.glob<{ default: ImageMetadata }>("../media/htm/**/*.{webp,jpg,jpeg,png}", { eager: true });
export function photo(name: string): ImageMetadata {
  const hit = files[`../media/htm/${name}`];
  if (!hit) throw new Error(`htm: missing image ${name}`);
  return hit.default;
}
/** Widths to offer for a photograph, never above its own. */
export const widths = (src: ImageMetadata, all: number[]) => [...new Set([...all.filter((w) => w < src.width), Math.min(src.width, Math.max(...all))])];
/** Address of a photograph for search engines. The built site does not always keep the original file, so it is made for this. */
export const address = async (src: ImageMetadata, site?: URL) => new URL((await getImage({ src, format: "jpg", width: Math.min(src.width, 1200) })).src, site).href;
