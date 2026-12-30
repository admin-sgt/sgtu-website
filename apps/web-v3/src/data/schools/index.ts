/**
 * The school microsites, in menu order. Add a school: write its file beside
 * these (copy one as a template), then list it here, or create it in the CMS.
 *
 * With STRAPI_URL set (src/lib/cms.ts), a school published in the CMS replaces
 * the file with the same slug; CMS schools with no file here follow at the end.
 */
import type { School } from "./types";
import { businessSchool } from "./business";
import { lawSchool } from "./law";
import { designSchool } from "./design";
import { pharmacySchool } from "./pharmacy";
import { ayurvedaSchool } from "./ayurveda";
import { cmsSchools } from "@/lib/cms";

// `engineering` has its own dedicated page (src/pages/engineering.astro), so it
// is intentionally not registered with the generic [school] template here.
const local: School[] = [businessSchool, lawSchool, designSchool, pharmacySchool, ayurvedaSchool];
const fromCms = new Map(cmsSchools.map((s) => [s.slug, s]));

export const schools: School[] = [
  ...local.map((s) => fromCms.get(s.slug) ?? s),
  ...cmsSchools.filter((s) => !local.some((l) => l.slug === s.slug)),
];
