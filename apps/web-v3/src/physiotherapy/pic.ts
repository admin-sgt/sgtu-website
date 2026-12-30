import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.webp", { eager: true });
const urls = import.meta.glob<string>("./media/render/*.{webp,mp4}", { eager: true, query: "?url", import: "default" });
/** A photograph or still by its name in media/, e.g. "photo/icu". A wrong name stops the build. */
export const pic = (name: string): ImageMetadata => {
  const hit = files[`./media/${name}.webp`];
  if (!hit) throw new Error(`Physiotherapy: no picture called "${name}"`);
  return hit.default;
};
/** The plain address of a rendered file, for scripts to fetch, e.g. "walk.mp4". */
export const file = (name: string): string => {
  const hit = urls[`./media/render/${name}`];
  if (!hit) throw new Error(`Physiotherapy: no render called "${name}"`);
  return hit;
};
