/**
 * Recruiters' logos, cut by v2 from the live site's graphics. Shared by the
 * home page's moving row and the admissions page's logo wall.
 */
import type { ImageMetadata } from "astro";

const files = import.meta.glob<{ default: ImageMetadata }>("../media/recruiters/*.webp", { eager: true });

const names: Record<string, string> = {
  amazon: "Amazon", infosys: "Infosys", hcl: "HCL", oracle: "Oracle", wipro: "Wipro", tcs: "TCS",
  ibm: "IBM", deloitte: "Deloitte", accenture: "Accenture", cognizant: "Cognizant", "tech-mahindra": "Tech Mahindra",
  airtel: "Airtel", dlf: "DLF", cipla: "Cipla", glenmark: "Glenmark", "max-healthcare": "Max Healthcare",
  medanta: "Medanta", "the-oberoi-group": "The Oberoi Group",
};

export const recruiters = Object.entries(names).map(([slug, name]) => {
  const file = Object.entries(files).find(([path]) => path.endsWith(`/${slug}.webp`));
  if (!file) throw new Error(`Missing logo: ${slug}`);
  return { name, src: file[1].default };
});
