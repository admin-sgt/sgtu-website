import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.webp", { eager: true });
/** A photograph by its name in media/, e.g. "labs/physics". A wrong name stops the build. */
export const pic = (name: string): ImageMetadata => {
  const hit = files[`./media/${name}.webp`];
  if (!hit) throw new Error(`Basic and Applied Sciences: no picture called "${name}"`);
  return hit.default;
};
