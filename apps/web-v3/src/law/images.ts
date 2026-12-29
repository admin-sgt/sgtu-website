import type { ImageMetadata } from "astro";

/** Keep the full useful width, even when it falls between two responsive sizes. */
export function imageWidths(src: ImageMetadata, steps: number[], limit = src.width) {
  const largest = Math.min(limit, src.width);
  return [...steps.filter((width) => width < largest * 0.95), largest];
}

/** Small photos have little detail to spare. Keep the larger hero files lighter. */
export function photoOptions(src: ImageMetadata, steps: number[], limit?: number) {
  return {
    src,
    formats: ["avif", "webp"] as ("avif" | "webp")[],
    ...(src.format === "webp" && { fallbackFormat: "webp" as const }),
    quality: src.width > 1600 ? 65 : 80,
    widths: imageWidths(src, steps, limit),
  };
}
