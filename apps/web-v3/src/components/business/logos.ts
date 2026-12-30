/**
 * Companies' and partners' logos, one file each in media/schools/business/logos, named after the
 * company ("Grant Thornton" is grant-thornton.webp). Without one, the logos the home
 * page uses are tried; failing that the name is set in type, so a company is never
 * lost. To add a logo, add the file.
 *
 * Sources, 28 Dec 2026. The school's 2026 undergraduate brochure: Berger Paints, Cipla,
 * Fortis, HCL, IndiaMART, Urban Company. Its MBA in FinTech page: Deloitte. The
 * company's own website: Artemis Hospitals, BYJU'S, Cvent, DLF, Experion, IDFC First Bank,
 * KPMG, M3M, Medanta, Paras Health, Park Hospital, Paytm. The school's own home page: CK Birla
 * Group, HikeEdu, Kohinoor Hospital, Learning Routes, Lido, NSIC, QRG Health City, Rivigo, SMC,
 * SRVA Education.
 * The partner's own website: University of Kent, Utah Tech University, Universiti
 * Teknologi Malaysia, SGT Hospital (not shown now). Keele's is the one the site already has.
 * Wikimedia Commons: Accenture, Amazon, Concentrix, Grant Thornton, IBM, Indiabulls,
 * Nagarro, TCS, Tech Mahindra, vivo, Wipro. Set in type: Khatabook, PROS Healthcare,
 * True Asset Consultancy, and the ministry, whose logo carries the State Emblem of India.
 * SGT University's other partners, 29 Dec 2026. The partner's own website: Ajman, Asia Pacific,
 * Brusov, Holy Angel, Laerdal, Mannheim (University of Applied Management Studies), Oregon Health
 * & Science, Palestra, Plymouth, Queensland, Samarkand, Sheffield, the Hebrew University, UHN
 * Sugriwa, Wollongong. sgtuniversity.ac.in/office-of-external-affairs: Griffith, Regensburg, York.
 * Already on the site: Budapest Metropolitan, Hungarian University of Fine Arts, Manipal, Polonia,
 * Universiti Sains Malaysia, Vilnius Tech.
 */
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { recruiters } from "@/data/recruiters";

const files = import.meta.glob<{ default: ImageMetadata }>("../../media/schools/business/logos/*.{svg,webp}", { eager: true });
const own = new Map(Object.entries(files).map(([path, f]) => [path.split("/").pop()!.replace(/\.\w+$/, ""), f.default]));
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** The file whose name is the company's, or how it begins: "KPMG in India" uses kpmg.svg. */
const find = (name: string) => own.get(name) ?? own.get([...own.keys()].filter((k) => name.startsWith(`${k}-`)).sort((a, b) => b.length - a.length)[0]);

/** A logo at the size it is printed on a card: each covers about the same area, so a square one is not smaller than a wide one.
 * A picture is made anew at twice that size for sharp screens, never linked to as it is: the build deletes an original when another
 * page has a copy of the same file and shows it only through the image service. A drawing (svg) stays as it is. */
export async function logoFor(name: string, { area = 4600, widest = 136, tallest = Infinity, given }: { area?: number; widest?: number; tallest?: number; /** One that comes with the content. */ given?: { src: string; width: number; height: number } } = {}) {
  const file = given ?? find(slug(name)) ?? recruiters.find((r) => r.name.toLowerCase() === name.toLowerCase())?.src;
  if (!file) return;
  const ratio = file.width / file.height, width = Math.min(widest, tallest * ratio, Math.sqrt(area * ratio));
  const size = { width: Math.round(width), height: Math.round(width / ratio) };
  const picture = file as ImageMetadata;
  if (!picture.format || picture.format === "svg") return { src: file.src, ...size };
  const made = await getImage({ src: picture, format: "webp", quality: 90, width: Math.min(file.width, size.width * 2) });
  return { src: made.src, ...size };
}
