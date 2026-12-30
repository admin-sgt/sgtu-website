/** The sizes in which the manuscript's pictures are made: what a page of the modelled book can show, and no more. */
import type { Page } from "./leaf-page";

/** A page of the book is painted at one and a half times its units. */
const PAINT = 1.5;
/** The plate of a page. The page in HTML asks for the same file, so that it is loaded once. */
export function plate({ art: { src, box: [, , w, h] } }: Page) {
  const width = Math.min(src.width, Math.round(Math.min(w, (h * src.width) / src.height) * PAINT));
  return { src, width, height: Math.round((width * src.height) / src.width), quality: 65, formats: ["avif" as const] };
}
/** The photograph of a page, as wide as it must be to fill its box. */
export function photo({ photo: { src, box: [, , w, h] } }: Page) {
  const width = Math.min(src.width, Math.round(Math.max(w, (h * src.width) / src.height) * PAINT));
  return { src, width, height: Math.round((width * src.height) / src.width), quality: 62, format: "avif" as const };
}
