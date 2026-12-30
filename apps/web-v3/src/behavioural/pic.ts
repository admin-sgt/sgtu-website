import type { ImageMetadata } from "astro";
const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.webp", { eager: true });
/** A picture by its name in media/, e.g. "photos/classroom". A wrong name stops the build. */
export const pic = (name: string): ImageMetadata => {
  const hit = files[`./media/${name}.webp`];
  if (!hit) throw new Error(`Behavioural Sciences: no picture called "${name}"`);
  return hit.default;
};
