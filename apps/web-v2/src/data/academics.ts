/**
 * Academic content for the website: faculties, the programme catalogue and
 * programme pages, joined up. Source data is in ./legacy (copied from the
 * earlier site builds, which crawled sgtuniversity.ac.in in Oct–Nov 2026);
 * this file only shapes it. Schools that exist in the CMS take their
 * programmes from Strapi instead (src/lib/cms.ts).
 */
import hub from "./legacy/hub.json";
import { programmes as detailed } from "./legacy/programmes";
import { schools, clusters } from "./legacy/schools";
import type { Level, Programme, School } from "./legacy/types";
import { absolute, cmsImage, cmsProgrammes, cmsSchoolSlugs, markdown, paragraphs, texts, type CmsProgramme } from "@/lib/cms";

export { schools, clusters };
export type { School, Programme };

export const levels: { id: Level; label: string; plural: string }[] = [
  { id: "UG", label: "Undergraduate", plural: "Undergraduate" },
  { id: "PG", label: "Postgraduate", plural: "Postgraduate" },
  { id: "PhD", label: "Doctoral", plural: "Doctoral (PhD)" },
  { id: "Diploma", label: "Diploma", plural: "Diploma" },
  { id: "Certificate", label: "Certificate", plural: "Certificate" },
];
export const levelLabel = Object.fromEntries(levels.map((l) => [l.id, l.label])) as Record<Level, string>;

const levelOf: Record<string, Level> = { undergraduate: "UG", postgraduate: "PG", phd: "PhD", diploma: "Diploma", certificate: "Certificate" };

/** Which faculty a catalogue entry belongs to, from its subject group and name. */
function schoolOf(group: string, name: string): string {
  const n = name.toLowerCase();
  switch (group) {
    case "Agriculture": return "agri";
    case "Business & Commerce": return "cm";
    case "Dental": return "dental";
    case "Engineering & Computing": return "engineering";
    case "Health & Allied Sciences": return "ahs";
    case "Law": return "law";
    case "Medicine": return "medical";
    case "Nursing": return "nursing";
    case "Pharmacy": return "pharmacy";
    case "Psychology": return "bhs";
    case "Science & Environment": return "science";
    case "Sports & Physiotherapy": return "physiotherapy";
    case "Education & Humanities": return /educat/.test(n) ? "education" : "hsla";
    case "Design, Media & Hospitality":
      if (/hotel|hospitality|touris/.test(n)) return "htm";
      if (/journalism|media|drone|film/.test(n)) return "masscomm";
      return "fashion";
    default: return "";
  }
}

/** Catalogue names that have a full programme page here. */
const detailedByName: Record<string, string> = {
  MBBS: "mbbs",
  "Bachelor of Dental Surgery (BDS)": "bds-bachelor-of-dental-surgery",
  MBA: "mba-general",
  "BA LL.B. (Hons.)": "bachelor-of-arts-bachelor-of-laws-ballb-hons",
  "B.Sc. Nursing (Basic)": "bsc-in-nursing-basic",
  "Bachelor of Pharmacy (B.Pharm)": "b-pharm",
  "Bachelor of Physiotherapy (BPT)": "bpt-bachelor-of-physiotherapy",
  "BA Journalism & Mass Communication": "ba-in-journalism-and-mass-communication-bjmc",
  "B.Des. Fashion Design": "b-des-bachelor-in-design",
  "B.Sc. (Hons.) Agriculture": "bsc-in-agriculture",
  BBA: "bba-general",
};

export type CatalogueEntry = {
  id: string;
  name: string;
  level: Level;
  group: string;
  school: string;
  online: boolean;
  href: string;
  /** Has a full programme page on this site. */
  detailed?: Programme;
  duration?: string | null;
  mode?: string | null;
};

const LIVE_LIST = "https://sgtuniversity.ac.in/list-of-programmes";

/** Schools whose programmes come from the CMS; their local catalogue entries are not used. */
const cmsSchools = new Set(cmsSchoolSlugs());

/** A CMS programme in the shape the programme templates use. */
function fromCms(p: CmsProgramme, slug: string): Programme {
  const school = schools.find((s) => s.slug === slug);
  return {
    slug: p.slug,
    school: slug,
    title: p.title,
    shortTitle: p.shortTitle ?? p.title,
    level: p.level,
    duration: p.duration,
    mode: p.mode,
    intake: p.intake,
    admission: p.admission,
    overview: paragraphs(p.overview ?? p.body),
    overviewHtml: markdown(p.overview ?? p.body),
    specialisations: texts(p.specialisations),
    eligibility: texts(p.eligibility),
    fees: p.fees.length ? p.fees : null,
    feesNote: p.feesNote,
    scholarships: texts(p.scholarships),
    learningOutcomes: texts(p.learningOutcomes),
    careerPathways: texts(p.careerPathways),
    curriculum: texts(p.curriculum),
    whyChoose: texts(p.whyChoose),
    faqs: p.faqs.map((f) => ({ q: f.question, a: paragraphs(f.answer).join(" ") })),
    documents: (p.documents ?? []).map((d) => ({ label: d.alternativeText ?? d.name, url: absolute(d.url) })),
    image: cmsImage(p.image, p.title, "large") ?? school!.hero,
    legacyUrl: p.legacyUrl ?? school?.legacyUrl ?? "",
    metaDescription: p.seo?.metaDescription,
  };
}

const allDetailed: Programme[] = [
  ...detailed.filter((p) => !cmsSchools.has(p.school)),
  ...cmsProgrammes().flatMap((p) => (p.school ? [fromCms(p, p.school.slug)] : [])),
];

export const programmeHref = (p: Programme) => `/${p.school}/programmes/${p.slug}`;

export const catalogue: CatalogueEntry[] = (() => {
  const entries: CatalogueEntry[] = hub.catalogue.filter((c) => !cmsSchools.has(schoolOf(c.group, c.name))).map((c) => {
    const school = schoolOf(c.group, c.name);
    const slug = detailedByName[c.name];
    const d = slug ? allDetailed.find((p) => p.slug === slug) : undefined;
    const online = c.mode === "online";
    return {
      id: c.id,
      name: c.name,
      level: levelOf[c.level],
      group: c.group,
      school,
      online,
      detailed: d,
      duration: d?.duration ?? null,
      mode: d?.mode ?? (online ? "Online" : "On campus"),
      href: d ? programmeHref(d) : c.ref.startsWith("http") ? c.ref : LIVE_LIST,
    };
  });
  // Programme pages whose programme is missing from the catalogue (B.Tech CSE), and every CMS programme.
  for (const d of allDetailed) {
    if (!entries.some((e) => e.detailed?.slug === d.slug)) {
      entries.push({ id: d.slug, name: cmsSchools.has(d.school) ? d.title : d.shortTitle, level: d.level, group: "", school: d.school, online: false, detailed: d, duration: d.duration, mode: d.mode, href: programmeHref(d) });
    }
  }
  return entries.sort((a, b) => a.name.localeCompare(b.name));
})();

export const getSchool = (slug: string) => schools.find((s) => s.slug === slug);
export const programmesOf = (school: string) => catalogue.filter((c) => c.school === school);
export const detailedProgrammes = allDetailed;

/** Short, human duration: "4 Years / 8 Semesters" → "4 years". */
export const shortDuration = (d?: string | null) => (d ? d.split("/")[0].trim().replace(/Years?/i, (m) => m.toLowerCase()) : undefined);
