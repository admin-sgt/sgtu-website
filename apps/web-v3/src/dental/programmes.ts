/** The nineteen programmes, each from its own page on sgtuniversity.ac.in/dental/programmes (read 31 Dec 2026). Names, fees, seats and photographs are content.ts's. */
import { clinicPhoto, depts, mdsList, phdIds, phdList, programmePhoto, routes, type DeptId } from "./content";
import data from "./data/programmes.json";
import { departments } from "./departments";
import type { Item } from "./media";
import { PROGRAMMES, link } from "./pages";

type Raw = { slug: string; level: string; about: Item[]; study: Item[]; admission: Item[]; docs: { x: string; href: string }[]; theses?: string[][]; facts: { fee: string; entrance?: string; subjects?: string[]; jobs?: string[]; recruiters?: string[] } };
export type Level = "BDS" | "MDS" | "PhD";
const unknown = (s: string) => s.includes("[TO CONFIRM]");
export const programmes = (data as Raw[]).map((p) => {
  const level = p.level as Level, page = `programmes/${p.slug}.html`;
  const m = mdsList.find((x) => x.page === page), k = phdList.findIndex((x) => x.page === page), d = k < 0 ? undefined : phdList[k];
  const id = (m?.id ?? (d ? phdIds[k] : undefined)) as DeptId | undefined;
  const same = m ?? mdsList.find((x) => x.id === id);
  const name = m?.name ?? d?.name ?? "Bachelor of Dental Surgery";
  const facts: [string, string][] = [
    ["Duration", level === "BDS" ? "4 years, then a 1-year internship" : level === "MDS" ? "3 years, full time" : "3 to 5 years, as per UGC norms"],
    ["Fee a year", p.facts.fee],
    ...(level === "BDS" ? ([["Seats a year", "100"]] as [string, string][]) : m && !unknown(m.seats) ? ([["Seats a year", m.seats]] as [string, string][]) : []),
    ["Entrance", level === "BDS" ? "NEET" : level === "PhD" ? "Entrance test and interview" : (p.facts.entrance ?? "NEET MDS").replace("Neet", "NEET")],
  ];
  return {
    ...p, level, id, name, title: level === "BDS" ? `${name} (BDS)` : `${level} in ${name}`, path: `${PROGRAMMES}/${p.slug}`, href: link(`${PROGRAMMES}/${p.slug}`), facts, fee: p.facts.fee, seats: facts.find(([t]) => t.startsWith("Seats"))?.[1],
    lead: m?.focus ?? d?.note ?? "Four years of dental science and clinical practice, followed by a one-year mandatory internship.",
    photo: { src: same ? programmePhoto(same.photo) : clinicPhoto("bds-students-prospectus.jpg"), alt: same?.alt ?? "Two dental students in white coats reading the university prospectus outside the faculty building" },
    jobs: p.facts.jobs ?? [], recruiters: p.facts.recruiters ?? [], steps: routes.find((r) => r.level === level)!.steps,
    dept: departments.find((x) => x.id === id), deptName: id && depts[id].name,
  };
});
export type Programme = (typeof programmes)[number];
export const levels: { level: Level; title: string; text: string }[] = [
  { level: "BDS", title: "Bachelor of Dental Surgery", text: "Four years and a one-year mandatory internship. Admission by NEET and centralised counselling." },
  { level: "MDS", title: "Master of Dental Surgery", text: "Three years, full time, in nine specialities. For dentists with a BDS and a one-year rotatory internship." },
  { level: "PhD", title: "Doctor of Philosophy", text: "Three to five years of research in nine specialities. For an MDS in the concerned speciality with 55% marks." },
];
