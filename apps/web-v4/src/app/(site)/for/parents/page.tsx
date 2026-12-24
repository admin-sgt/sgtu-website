/**
 * Info for → Parents & Guardians. Three questions (the child's stage, what
 * they enjoy, the family's concerns), then a family plan: where the child
 * could study with each faculty's fee structure, and the facts that answer
 * each concern. It ends by handing on to the decision page (cost planner,
 * visit checklist, Book a Campus Visit) and lets the parent send the
 * Future Students journey to their child, already filled in.
 *
 * This server component gathers the content; Journey.tsx (a client
 * component) asks the questions one at a time and keeps the state in the
 * URL (?stage=&interest=&concerns=a,b).
 * Content: data/journeys/parents.ts.
 */
import { pageMeta } from "@/lib/meta";
import { clusters, faculties, facultyUrl } from "@/data/site";
import { programmes } from "@/data/programmes";
import { feeBySchool, isAiProgramme, journeyPath } from "@/data/journeys/future-students";
import { childInterests, childStages, concerns, parentsDecidePath } from "@/data/journeys/parents";
import Journey, { type Faculty, type RadioQuestion } from "./Journey";

export const metadata = pageMeta({
  title: "Parents & Guardians: your family plan",
  description: "Answer three quick questions to get a family plan for SGT University: fees and scholarships, safety, hostels, transport and admission, then plan the cost and book a campus visit.",
  path: "/for/parents",
});

const accent = Object.fromEntries(clusters.map((c) => [c.id, c.accent]));
/** Programmes per level in a faculty: all of them (n) and the AI and data ones (a). */
const counts = (slug: string) => {
  const n: Record<string, number> = {};
  const a: Record<string, number> = {};
  for (const l of ["ug", "pg", "phd", "short"]) {
    const at = programmes.filter((p) => p.school === slug && p.level === l);
    n[l] = at.length;
    a[l] = at.filter(isAiProgramme).length;
  }
  return { n, a };
};
const aiInterests = childInterests.filter((i) => i.ai).map((i) => i.id);
const interestSchools = Object.fromEntries(childInterests.map((i) => [i.id, i.schools]));
const choice = ({ id, label, hint, icon }: { id: string; label: string; hint: string; icon: string }) => ({ id, label, hint, icon });
const radioQs: RadioQuestion[] = [
  { id: "stage", n: 1, title: "First, where is your child in their studies right now?", choices: childStages.map(choice) },
  { id: "interest", n: 2, title: "What does your child enjoy, or want to study?", choices: childInterests.map(choice) },
];
const facultyCards: Faculty[] = faculties.map((f) => ({
  slug: f.slug, name: f.name, hue: accent[f.cluster], fee: feeBySchool[f.slug], url: facultyUrl(f.slug), ...counts(f.slug),
}));

export default function ParentsPage() {
  return (
    <Journey
      radioQs={radioQs}
      concerns={concerns}
      faculties={facultyCards}
      schoolsFor={interestSchools}
      aiInterests={aiInterests}
      decide={parentsDecidePath}
      student={journeyPath}
    />
  );
}
