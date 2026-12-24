/**
 * Virtual tour (prototype): a 3D campus with a label on each block. Selecting
 * a label opens its facilities, and "Step inside" opens a 360° view. A list
 * view carries the same content for keyboard, screen-reader and low-powered
 * devices, and is what shows if WebGL is unavailable.
 *
 * This server component resolves the photos; VirtualTour (client) owns the
 * state and starts the three.js scene and viewer.
 */
import { getImageProps } from "next/image";
import { blocks } from "@/data/campus";
import type { ImageMetadata } from "@/lib/image";
import { mediaIn } from "@/lib/media";
import { pageMeta } from "@/lib/meta";
import type { TourBlock } from "@/scripts/tour-types";
import VirtualTour from "./VirtualTour";

export const metadata = pageMeta({
  title: "Virtual campus tour",
  description: "Explore the SGT University campus in Gurugram: every block, its labs and facilities, and a look inside.",
  path: "/virtual-tour",
});

const photos = mediaIn("");
const photo = (slug: string) => {
  const hit = photos[slug];
  if (!hit) throw new Error(`Missing tour photo: ${slug}`);
  return hit;
};

/**
 * The URL the 360° viewer loads as a texture: the photo through the Next image
 * optimiser, about 2,000 px wide (the optimiser never enlarges a smaller
 * photo). `width` is half the target because the `src` Next returns is the 2×
 * candidate.
 */
const viewSrc = (src: ImageMetadata) =>
  getImageProps({ src, alt: "", width: Math.min(src.width, 2048) / 2, height: Math.min(src.height, 2048) / 2 }).props.src;

export default function VirtualTourPage() {
  const cardPhotos: Record<string, ImageMetadata> = {};
  const tourBlocks: TourBlock[] = blocks.map((b) => {
    const src = photo(b.view.photo);
    cardPhotos[b.id] = src;
    return { ...b, view: { src: viewSrc(src), alt: b.view.alt, hfov: b.view.hfov, w: src.width, h: src.height } };
  });

  return <VirtualTour blocks={tourBlocks} photos={cardPhotos} />;
}
