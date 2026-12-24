import type { Block } from "@/data/campus";

/** A campus block as the browser receives it: the view photo resolved to a URL. */
export type TourBlock = Omit<Block, "view"> & {
  view: { src: string; alt: string; hfov: number; w: number; h: number };
};
