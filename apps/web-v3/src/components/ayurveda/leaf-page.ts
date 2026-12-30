/** What a page of the manuscript consists of. By itself, so that the browser's code can use it without the pictures. */
import type { ImageMetadata } from "astro";

export type Box = [x: number, y: number, w: number, h: number];
export const PAGE = { w: 750, h: 1050 };
export type Page = {
  photo: { src: ImageMetadata; alt: string; box: Box; /** where to look, 0 to 1 */ at: [number, number] };
  /** The drawing, and the point its lines grow from, 0 to 1 across and up the page. */
  art: { src: ImageMetadata; box: Box; from: [number, number] };
  title?: { text: string; box: Box };
  text: { text: string; box: Box };
  /** The plant's name, under or beside it. */
  name?: { text: string; at: [number, number] };
  /** The corner that has the ornament, on a page that has room for one. */
  corner?: "tl" | "tr" | "bl" | "br";
};
/** What the painter needs of a page, with the photograph at the size the leaf shows it. */
export type Sheet = Omit<Page, "photo" | "art"> & { photo: { src: string; box: Box; at: [number, number] }; art: Omit<Page["art"], "src"> & { src: string } };

/** A picture for the painter. Its pixels are unpacked beside the page's own work, not in the middle of it. */
export type Pixels = ImageBitmap | HTMLImageElement;
export async function picture(src: string): Promise<Pixels> {
  if (!/\.svg(\?|$)/.test(src)) { const r = await fetch(src); if (!r.ok) throw new Error(`manuscript: ${src}`); return createImageBitmap(await r.blob()); }
  const i = new Image(); i.src = src; await i.decode();
  return i;
}
