import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.webp", { eager: true });
/** A photograph or still by its name in media/, e.g. "photo/icu". A wrong name stops the build. */
export const pic = (name: string): ImageMetadata => {
  const hit = files[`./media/${name}.webp`];
  if (!hit) throw new Error(`Physiotherapy: no picture called "${name}"`);
  return hit.default;
};
