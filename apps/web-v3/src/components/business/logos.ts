/**
 * Companies' logos, one file each in media/schools/business/logos, named after the
 * company ("Grant Thornton" is grant-thornton.webp). Without one, the logos the home
 * page uses are tried; failing that the name is set in type, so a company is never
 * lost. To add a logo, add the file.
 *
 * Sources, 28 Dec 2026. The school's 2026 undergraduate brochure: Berger Paints, Cipla,
 * Fortis, HCL, IndiaMART, Urban Company. Its MBA in FinTech page: Deloitte. The
 * company's own website: DLF, Experion, IDFC First Bank, KPMG, Medanta, Paytm.
 * Wikimedia Commons: Accenture, Amazon, Concentrix, Grant Thornton, IBM, Indiabulls,
 * Nagarro, TCS, Tech Mahindra, vivo, Wipro. Set in type: Khatabook, PROS Healthcare,
 * and the ministry, whose logo carries the State Emblem of India.
 */
import type { ImageMetadata } from "astro";
import { recruiters } from "@/data/recruiters";

const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/business/logos/*.{svg,webp}", { eager: true });
const own = new Map(Object.entries(files).map(([path, f]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), f.default]));
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** A logo at the size it is printed on a card: each covers about the same area, so a square one is not smaller than a wide one. */
export function logoFor(name: string) {
  const file = own.get(slug(name)) ?? recruiters.find((r) => r.name.toLowerCase() === name.toLowerCase())?.src;
  if (!file) return;
  const ratio = file.width / file.height, width = Math.min(136, Math.sqrt(4600 * ratio));
  return { src: file.src, width: Math.round(width), height: Math.round(width / ratio) };
}
