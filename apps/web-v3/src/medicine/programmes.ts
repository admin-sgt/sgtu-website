/** The 34 programmes with a page each: facts from data/schools/medicine-programmes.ts, words from programme-texts.ts. */
import { words } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import { media } from "@/components/medicine/content";
import { looks } from "@/components/medicine/looks";
import type { Department } from "@/data/schools/medicine-details";
import { groups, programmes, type Group, type Programme } from "@/data/schools/medicine-programmes";
import { live } from "@/data/site";
import { texts, type ProgrammeText } from "./programme-texts";
import { departments } from "./team";

export const PROGRAMMES = "/medical/programmes";
export type ProgrammePage = Omit<Programme, "docs" | "subjects"> & Omit<ProgrammeText, "department" | "subjects" | "intake"> & {
  slug: string; href: string; live: string; degree: string; title: string; image: { src: ImageMetadata; alt: string; at?: string };
  study: ProgrammeText["subjects"]; department?: Department; papers: { label: string; href: string }[]; counselling?: { label: string; href: string };
};
const official = (p: string) => live(`/medical/programmes/${p}`);

export const programmePages: ProgrammePage[] = programmes.map(({ docs, ...p }) => {
  const t = texts[p.id], g = groups.find((x) => x.id === p.group)!, look = looks[p.photo], slug = p.page.replace(/(\/index)?\.html$/, "");
  if (!t || !look) throw new Error(`Something is missing for ${p.name}`);
  const department = departments.find((d) => d.id === t.department);
  if (t.department && !department) throw new Error(`No department ${t.department}`);
  return {
    ...p, ...t, intake: p.intake ?? t.intake, department, slug, href: `${PROGRAMMES}/${slug}`, live: official(p.page), study: t.subjects, degree: g.label, title: p.subject,
    image: { src: media("photos", p.photo), ...look }, papers: docs.map((d) => ({ label: d.label, href: official(d.file) })), counselling: g.apply && { label: g.apply.label, href: live(g.apply.href) },
  };
});
if (new Set(programmePages.map((p) => p.slug)).size !== programmePages.length) throw new Error("Two programmes share an address");
export const programmesOf = (d: Department) => programmePages.filter((p) => p.department?.id === d.id);
/** The four starting points of the finder on /medical. */
export const routes: { id: string; from: string; to: Group[] }[] = words("medicine/programmes", "Programmes", [
  { id: "after-class-12", from: "After Class 12", to: ["MBBS"] },
  { id: "after-mbbs", from: "After MBBS", to: ["MD", "MS"] },
  { id: "after-a-health-science-degree", from: "After a health or life science degree", to: ["MSc", "MPH"] },
  { id: "after-a-masters-degree", from: "After a master’s degree", to: ["PhD"] },
], ["to"]);
/** "₹22,50,000 per annum" as "₹22,50,000 a year". */
export const yearly = (fee: string) => fee.replace(/ per (annum|\w+)/, (_, per: string) => ` a ${per === "annum" ? "year" : per}`);
