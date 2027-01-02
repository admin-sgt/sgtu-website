/**
 * The band right under the hero of six school pages, after the one on the School of Law's page: what the school or the university has been
 * awarded, and under it the school in figures. Only what an official source says:
 * - 61st: THE Impact Rankings 2026, SDG 3 (sgtuniversity.ac.in, blog on the Impact Rankings 2026). It is the whole university's, for health, so
 *   it stands on the pages of the health schools only.
 * - 100th: NIRF 2025, Pharmacy (the university's NIRF 2025 document). The 'A' grade: the faculty's news of 27 July 2026.
 * - Times of India, 2016 and 2020: sgtuniversity.ac.in/cm.
 * - Naturopathy's two firsts: the School's own pages (naturopathy.ts).
 * - Design's registrations, Ayurveda's patents, mentors and civil hospitals, Commerce's highest package and agreements, Pharmacy's highest package and papers, Naturopathy's
 *   first in Haryana: the university's Annual Report 2024-25. The report says "Haryana and the Delhi NCR region"; the Dean's own profile names an
 *   earlier college in the region (Meerut), so only Haryana stands here.
 * - Pharmacy's graduates (68: 41 placed, 27 in higher studies) and patents (2024), Medicine's median salary (MBBS, 2023-24): the NIRF 2026 submissions.
 * Left out on the user's word (30 December 2026), because they do not speak for the school: Design's average package, Ayurveda's seats, beds and
 * number of teachers, Naturopathy's number of teachers and of papers. The seats stay among the facts of the BAMS programme, for applicants.
 * No batch or report year in the figures' words (the user, 30 December 2026): "in a year" and "latest batch" say what they are. All are of
 * 2024-25, but Pharmacy's patents (2024) and Medicine's salary (2023-24).
 * These are of one year: replace them when a new report is out.
 * Listing sites give more ranks (Outlook-ICARE for design, IIRF); they are left out until the university confirms them.
 */
import { ayurvedaSchool } from "./ayurveda";
import { businessSchool } from "./business";
import { designSchool } from "./design";
import { medicineSchool } from "./medicine";
import { places, programme } from "./naturopathy";
import { pharmacySchool } from "./pharmacy";
import type { School } from "./types";

/** `mark` stands in the emblem; "gem" draws a cut diamond there. `by`: who says so. */
export type Award = { mark: string; text: string; by: string };
export type Figure = { figure: string; text: string };
export type Standing = { title: string; awards: Award[]; figures: Figure[] };

const naac: Award = { mark: "A+", text: "NAAC accreditation grade", by: "SGT University" };
const qs: Award = { mark: "gem", text: "Diamond rating", by: "QS I-GAUGE, SGT University" };
const health: Award = { mark: "61st", text: "in the world for good health and well-being", by: "THE Impact Rankings 2026, SGT University" };
const abroad: Figure = { figure: "23", text: "Partner countries" };
const merit: Figure = { figure: "100%", text: "Maximum merit scholarship" };

/** A figure the page gives already, under "About": the two cannot come to differ. */
const from = (school: School, label: string, text = label): Figure[] => {
  const found = school.sections.flatMap((s) => (s.kind === "intro" ? s.stats ?? [] : [])).find((s) => s.label.toLowerCase() === label.toLowerCase());
  // An editor may rename or remove the figure in the CMS: then it goes from here too, and the build does not stop
  if (!found) { console.warn(`No figure "${label}" for ${school.name}`); return []; }
  return [{ figure: found.value, text }];
};
const recruiters = (school: School) => school.sections.flatMap((s) => (s.kind === "careers" ? s.recruiters ?? [] : [])).length;

export const standing = {
  design: {
    title: "Rated and accredited",
    awards: [naac, qs],
    figures: [{ figure: "10", text: "Studios and labs" }, { figure: "27", text: "Design registrations awarded in a year" }, ...from(designSchool, "Programmes"), merit, abroad],
  },
  business: {
    title: "Ranked and accredited",
    awards: [{ mark: "Top", text: "Emerging B-schools", by: "Times of India, 2016 and 2020" }, naac, qs],
    figures: [...from(businessSchool, "Programmes"), { figure: "₹8.3 lakh", text: "Highest package (MBA Healthcare)" }, { figure: `${Math.floor(recruiters(businessSchool) / 10) * 10}+`, text: "Companies where students were placed or trained" }, { figure: "10", text: "Agreements with industry and institutions" }, abroad],
  },
  pharmacy: {
    title: "Ranked and accredited",
    awards: [
      { mark: "A", text: "Haryana’s only ‘A’ grade pharmacy institution", by: "Quality Council of India, 2026" },
      { mark: "100th", text: "among pharmacy institutions in India", by: "NIRF 2025" },
      health,
    ],
    figures: [{ figure: "100%", text: "of the latest B.Pharm. batch placed or in higher studies" }, { figure: "₹7.5 lakh", text: "Highest package" }, { figure: "80+", text: "Research papers in a year" }, { figure: "15", text: "Patents published in a year" }, ...from(pharmacySchool, "Pharmacy laboratories")],
  },
  ayurveda: {
    title: "Ranked and accredited",
    awards: [health, naac, qs],
    figures: [...from(ayurvedaSchool, "therapies", "Therapies at our hospital"), ...from(ayurvedaSchool, "outpatient specialties", "Outpatient specialties"), ...from(ayurvedaSchool, "departments", "Departments"), { figure: "8", text: "Cities whose civil hospitals trained our interns" }, { figure: "5", text: "Patents published in a year" }, { figure: "1:10", text: "Mentors to students" }],
  },
  medicine: {
    title: "Ranked and accredited",
    awards: [health, naac, qs],
    figures: [{ figure: "₹11 lakh", text: "Median salary of placed MBBS graduates" }, ...from(medicineSchool, "Hospital beds"), ...from(medicineSchool, "Teachers"), ...from(medicineSchool, "Programmes"), ...from(medicineSchool, "Departments"), { figure: "7", text: "Intensive care units" }],
  },
  naturopathy: {
    title: "First and recognised",
    awards: [
      { mark: "1st", text: "in Asia as an educational member", by: "World Naturopathic Federation" },
      { mark: "1st", text: "in India with a tie-up", by: "Central Council for Research in Yoga & Naturopathy" },
      health,
    ],
    figures: [{ figure: "1st", text: "BNYS college in Haryana, since 2019" }, { figure: "4.5 + 1", text: "Years of study and internship" }, { figure: `${programme.course.flatMap((y) => (y.name === "Internship" ? [] : y.list)).length}`, text: "Subjects, medical and naturopathic" }, { figure: `${places.find((p) => p.id === "wellness-center")!.services!.length}`, text: "Therapies at our hospital" }, abroad],
  },
} satisfies Record<string, Standing>;
