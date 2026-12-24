/**
 * A school photo: bundled images and CMS images (which carry their size) go
 * through next/image; live-site URLs load as plain <img>.
 */
import Image from "next/image";
import type { Photo as PhotoData } from "@/data/schools/types";

type Props = { photo: PhotoData; sizes?: string; className?: string; eager?: boolean };

export default function Photo({ photo, sizes = "100vw", className, eager = false }: Props) {
  const { src, alt, width, height } = photo;
  if (typeof src !== "string") return <Image src={src} alt={alt} sizes={sizes} className={className} priority={eager} />;
  if (width && height) return <Image src={src} width={width} height={height} alt={alt} sizes={sizes} className={className} priority={eager} />;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading={eager ? "eager" : "lazy"} decoding="async" />;
}
