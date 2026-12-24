/**
 * Resolves the content files' "/media/…" paths. Photos live in src/media so
 * Astro resizes and re-encodes them at build; SVG logos and films stay in
 * public/media and are served as-is (dimensions from the manifest).
 */
import type { ImageMetadata } from "astro";
import type { ImageRef } from "@sgtu/design-system/lib/types.ts";
import { media } from "@/data/legacy/media.generated";

const files = import.meta.glob<ImageMetadata>("/src/media/**/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" });

/** Map a "x% y%" focal point onto the design system's keyword positions. */
function position(focus?: string): ImageRef["position"] {
  if (!focus) return undefined;
  const [x, y] = focus.split(/\s+/).map((v) => parseFloat(v));
  if (y <= 38) return "top";
  if (y >= 62) return "bottom";
  if (x <= 35) return "left";
  if (x >= 65) return "right";
  return undefined;
}

export function asset(src: string): ImageMetadata | undefined {
  return files[`/src${src}`];
}

export function img(src: string, alt: string, focus?: string): ImageRef {
  const local = asset(src);
  if (local) return { src: local, alt, position: position(focus) };
  const meta = media[src];
  if (!meta) throw new Error(`Image not found in src/media or the media manifest: ${src}`);
  return { src, alt, width: meta.w, height: meta.h, position: position(focus) };
}
