/**
 * The Future Students journey: three questions, a shortlist, then one
 * decision page that ends on Apply Now.
 *
 *   /for/future-students          questions → matching programmes → shortlist
 *   /for/future-students/decide   side by side → before you apply → Apply Now
 *
 * The questions and their answers live here so the admissions team can edit
 * them without touching the pages. Programmes, levels, faculties and fees all
 * come from the existing data files; nothing is copied.
 *
 * INTERIM (confirm with admissions before launch):
 *  - The interest → faculty mapping is our first pass.
 *  - "What matters most" only reorders the "Before you apply" checks; once
 *    the scholarship policy and placement figures are signed off it can say more.
 */
import { live } from "../site";
import { programmes, type LevelId, type Programme } from "../programmes";

export const journeyPath = "/for/future-students";
export const decidePath = "/for/future-students/decide";
/** Most programmes a visitor can shortlist and compare at once. */
export const shortlistMax = 3;

export type Choice = { id: string; label: string; hint: string; icon: string };

/* Question 1: where you are now → programme level. */
export const stages: (Choice & { id: LevelId })[] = [
  { id: "ug", label: "Finishing Class 12", hint: "Bachelor's and integrated degrees", icon: "graduation-cap" },
  { id: "pg", label: "I have a bachelor's degree", hint: "Master's, MBA, MD, MS, MDS", icon: "award" },
  { id: "phd", label: "I want to do research", hint: "Ph.D. with a supervisor", icon: "flask" },
  { id: "short", label: "A short course", hint: "Diplomas and certificates", icon: "clock" },
];

/* Programmes that teach AI, machine learning, data science or analytics, read from their published titles. */
const aiPattern = /artificial intelligence|machine learning|data science|analytics|generative ai|\bAI\b/i;
export const isAiProgramme = (p: Programme) => aiPattern.test(`${p.name} ${p.subject} ${(p.specialisations ?? []).join(" ")}`);
const aiSchools = [...new Set(programmes.filter(isAiProgramme).map((p) => p.school))];

/* Question 2: what you enjoy → faculties (slugs as in data/site.ts). `ai` narrows to AI and data programmes in any faculty. */
export const interests: (Choice & { schools: string[]; ai?: boolean })[] = [
  { id: "care", label: "Caring for people and health", hint: "Medicine, dentistry, nursing, therapy", icon: "hospital", schools: ["medical", "dental", "nursing", "ahs", "physiotherapy", "pharmacy", "ims", "fnys"] },
  { id: "build", label: "Building with code, machines and data", hint: "Engineering and computing", icon: "tools", schools: ["engineering"] },
  { id: "ai", label: "AI, data and analytics", hint: "Across engineering, science, business and media", icon: "sparkles", schools: aiSchools, ai: true },
  { id: "science", label: "Science and the natural world", hint: "Sciences and agriculture", icon: "flask", schools: ["science", "agri"] },
  { id: "business", label: "Business, money and leading teams", hint: "Commerce, management, hospitality", icon: "building", schools: ["cm", "htm"] },
  { id: "society", label: "Law, people and society", hint: "Law, humanities, psychology", icon: "users", schools: ["law", "hsla", "bhs"] },
  { id: "create", label: "Creating: media, film and design", hint: "Communication, film, fashion", icon: "play", schools: ["masscomm", "fashion"] },
  { id: "teach", label: "Teaching and education", hint: "B.Ed., M.Ed. and more", icon: "book-open", schools: ["education"] },
  { id: "unsure", label: "I'm not sure yet", hint: "Show me everything at this level", icon: "compass", schools: [] },
];

/* Question 3: what matters most → which check leads on the decision page. */
export const priorities: Choice[] = [
  { id: "cost", label: "Fees and scholarships", hint: "What it costs and how to pay less", icon: "award" },
  { id: "careers", label: "Careers after the degree", hint: "Where graduates go", icon: "arrow-up-right" },
  { id: "entry", label: "Getting in", hint: "Eligibility, entrance tests, documents", icon: "check-circle" },
  { id: "campus", label: "Campus life", hint: "Hostels, transport, clubs", icon: "map-pin" },
];

/* Fee structure PDF per faculty (published by the university). */
const fee = (file: string) => live(`/assets/docs/fees/${file}.pdf`);
export const feeBySchool: Record<string, string> = {
  agri: fee("agricultural-science"), ahs: fee("allied-health-science"), bhs: fee("behavioural-science"),
  cm: fee("commerce-and-management-2025"), dental: fee("dental-science"), education: fee("faculty-of-education"),
  engineering: fee("engineering"), fashion: fee("fashion-design"), htm: fee("hotel-and-tourism-management"),
  ims: fee("indian-medical-system"), law: fee("law"), masscomm: fee("mass-communication"),
  medical: fee("medicine-and-health-sciences"), fnys: fee("naturopathy"), nursing: fee("nursing"),
  pharmacy: fee("pharmacy"), physiotherapy: fee("physiotherapy"), science: fee("faculty-of-science"),
};

/** How you get in, by level. Medical and dental first degrees go through NEET. */
export const neetDegrees = ["MBBS", "BDS", "BAMS", "MD", "MS", "MDS"];
export const entryRoute = (level: LevelId, degree: string): string => {
  if (neetDegrees.includes(degree)) return level === "ug" ? "NEET (UG) counselling" : "NEET PG counselling";
  if (level === "phd") return "University entrance test and interview";
  if (level === "pg") return "Merit of your bachelor's degree, then an interview";
  if (level === "short") return "Direct application";
  return "Merit of Class 12 (JEE Main / CUET can help), then an interview";
};

/** The checks on the decision page, in default order; "What matters most" moves one to the top. */
export const checks: { id: string; title: string; text: string; icon: string; links: { label: string; href: string }[] }[] = [
  {
    id: "entry", title: "Check you're eligible", icon: "check-circle",
    text: "Each programme sets its own entry rules. Medical and dental seats go through NEET counselling; most others go on merit and a short interview.",
    links: [{ label: "Routes into SGTU", href: "/admissions#routes" }, { label: "Documents to bring", href: "/admissions#documents" }],
  },
  {
    id: "cost", title: "Know the full cost", icon: "award",
    text: "Fees are published by faculty. Merit scholarships go up to 100%, and Haryana-domiciled students have reserved seats and fee concessions.",
    links: [{ label: "Scholarships", href: "/admissions#fees" }, { label: "Scholarship policy (PDF)", href: live("/about/docs/scholarship-policy-2026-27-I.pdf") }],
  },
  {
    id: "careers", title: "See where it leads", icon: "arrow-up-right",
    text: "Look at the roles graduates go into, and ask your counsellor for the programme's recent placement record.",
    links: [{ label: "Career paths", href: "/admissions#careers" }, { label: "Corporate Resource Centre", href: live("/corporate-resource-center.html") }],
  },
  {
    id: "campus", title: "Picture yourself here", icon: "map-pin",
    text: "Take the virtual tour, check hostel and bus routes, or come to campus and meet the faculty.",
    links: [{ label: "Virtual tour", href: "/virtual-tour" }, { label: "Hostels and transport", href: "/admissions#stay" }],
  },
];
