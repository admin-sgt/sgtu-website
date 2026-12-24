/**
 * Info for → Future Students. A guided journey instead of a long page:
 * three questions, one at a time, then the programmes that fit. The visitor
 * shortlists up to three and goes on to the decision page, which ends on
 * Apply Now.
 *
 * This server component gathers the content; Journey.tsx (a client
 * component) asks the questions, filters the list live and keeps the state
 * in the URL (?stage=&interest=&priority=&p=) so it can be shared.
 * Content: data/journeys/future-students.ts and data/programmes.ts.
 */
import { pageMeta } from "@/lib/meta";
import { clusters, faculties, facultyProgrammesUrl } from "@/data/site";
import { levels, programmes } from "@/data/programmes";
import { decidePath, interests, isAiProgramme, priorities, shortlistMax, stages } from "@/data/journeys/future-students";
import Journey, { type Card, type Question } from "./Journey";

export const metadata = pageMeta({
  title: "Future Students: find your programme",
  description: "Answer three quick questions to find the SGT University programmes that fit you, shortlist up to three, compare them and apply.",
  path: "/for/future-students",
});

const clusterById = Object.fromEntries(clusters.map((c) => [c.id, c]));
const facultyBySlug = Object.fromEntries(faculties.map((f) => [f.slug, f]));
const levelLabel = Object.fromEntries(levels.map((l) => [l.id, l.label]));
const facultyOrder = Object.fromEntries(faculties.map((f, i) => [f.slug, i]));
const list = [...programmes].sort((a, b) => facultyOrder[a.school] - facultyOrder[b.school]);

const choice = ({ id, label, hint, icon }: { id: string; label: string; hint: string; icon: string }) => ({ id, label, hint, icon });
const questions: Question[] = [
  { id: "stage", n: 1, title: "First, where are you in your studies right now?", choices: stages.map(choice) },
  { id: "interest", n: 2, title: "What do you enjoy learning about?", choices: interests.map(choice) },
  { id: "priority", n: 3, title: "Last one. When you choose a university, what matters most to you?", choices: priorities.map(choice), multi: true,
    hint: "Choose as many as you like. We'll put these checks first when you compare your shortlist." },
];
const interestSchools = Object.fromEntries(interests.map((i) => [i.id, i.schools]));
const aiInterests = interests.filter((i) => i.ai).map((i) => i.id);
const aiCount = programmes.filter(isAiProgramme).length;
/* Erika's suggested questions, step by step. */
const erika = {
  stage: ["What's the difference between a B.Tech and a BCA?", "Can I apply before my Class 12 results?", "Which programmes can I join after a bachelor's degree?"],
  interest: ["Which programmes at SGT teach AI and data science?", "I like biology. What could I study at SGT?", "Which programmes are run with industry partners?"],
  priority: ["Which scholarships could I get at SGT?", "Where do SGT graduates work?", "What is hostel life like at SGT?"],
  results: ["Which programme suits me if I love maths and computers?", "Which of SGT's programmes have AI in them?", "How do I apply to SGT University?"],
};

const cards: Card[] = list.map((p) => {
  const f = facultyBySlug[p.school];
  return {
    id: p.id,
    hue: clusterById[f.cluster].accent,
    level: p.level,
    school: p.school,
    ai: isAiProgramme(p),
    search: `${p.degree} ${p.subject} ${p.name} ${f.name}`.toLowerCase(),
    meta: `${f.name} · ${levelLabel[p.level]}`,
    degree: p.degree,
    subject: p.subject,
    duration: p.duration,
    tags: p.tags,
    name: p.name,
    faculty: f.name,
    href: facultyProgrammesUrl(p.school),
  };
});

export default function FutureStudentsPage() {
  return (
    <Journey
      questions={questions}
      cards={cards}
      schoolsFor={interestSchools}
      aiInterests={aiInterests}
      erika={erika}
      erikaText={`Erika is SGT's AI guide. Ask her anything about our ${programmes.length} programmes, ${aiCount} of them in AI, data and analytics, in your own words. She answers from the university's own pages.`}
      decide={decidePath}
      max={shortlistMax}
      total={programmes.length}
    />
  );
}
