/**
 * The faculty’s blog, from sgtuniversity.ac.in/bhs/blogs, read 29 Dec 2026. Articles on English literature
 * are left out, because the faculty no longer teaches it, and so is one article published twice. The text is as published.
 */
import type { ImageMetadata } from "astro";
import raw from "./blogs.json";
import { pic } from "./pic";

export type Block = string | { h: string } | { sub: string } | { ul: string[] } | { table: string[][] };
type Extra = { title?: string; line: string; topic: Topic; by?: string; who?: string; photo?: ImageMetadata; lang?: string; programme?: string; gone?: boolean };
export type Topic = "student" | "choosing" | "careers" | "mind";
export const topics: { id: Topic; label: string; line: string }[] = [
  { id: "student", label: "Students write", line: "" },
  { id: "choosing", label: "Choosing a course", line: "Which degree, and why" },
  { id: "careers", label: "Where it leads", line: "Careers in psychology and cognitive science" },
  { id: "mind", label: "On people", line: "Written by the faculty" },
];
const extra: Record<string, Extra> = {
  "somewhere-between-growth-uncertainty-vrindas-journey-sgt-university": { title: "Somewhere in between growth and uncertainty", line: "I was no longer just exploring. I was beginning to understand myself.", topic: "student", by: "Vrinda Raheja", who: "B.Sc. (Hons.) Clinical Psychology", photo: pic("students/vrinda") },
  "psychology-student-journey-neel-setya-sgt-university": { title: "Three years, one journey", line: "My mother asked me, “What do you want from your bachelor’s?” and my response was to work on myself.", topic: "student", by: "Neel Setya", who: "B.Sc. in Clinical Psychology", photo: pic("students/neel") },
  "sgt-aur-main-safar-seekh-aur-yaadein": { line: "चार साल बीत गए, लेकिन SGT में बिताया हर दिन आज भी नया-सा लगता है।", topic: "student", by: "Harsh Tripathi", who: "Bachelor’s, then master’s, in psychology", photo: pic("students/harsh"), lang: "hi" },
  "myths-about-studying-psychology-in-india": { title: "Five myths about studying psychology in India", line: "Can arts students study it? Does a degree make you a clinical psychologist? The facts, with sources.", topic: "choosing" },
  "why-choose-ba-psychology-after-12th": { title: "Why choose B.A. Psychology after Class 12?", line: "Eligibility, courses, careers and what the degree is like.", topic: "choosing", programme: "ba-hons-in-psychology" },
  "why-should-i-choose-a-diploma-in-clinical-psychology": { title: "Why choose a diploma in clinical psychology?", line: "A year of supervised, practical training after a master’s.", topic: "choosing", programme: "diploma-in-clinical-psychology" },
  "why-should-i-choose-phd-in-clinical-psychology": { title: "Why choose a Ph.D. in clinical psychology?", line: "For people drawn to therapy, community mental health and research.", topic: "choosing", programme: "phd-in-clinical-counseling-psychology" },
  "why-should-i-choose-msc-clinical-psychology": { title: "Why choose an M.Sc. in clinical psychology?", line: "Scope, subjects and careers.", topic: "choosing", programme: "msc-in-psychology-clinical" },
  "why-should-i-choose-an-msc-in-psychology-after-a-ba": { title: "Why choose an M.Sc. in psychology after a B.A.?", line: "What the next degree adds.", topic: "choosing", programme: "msc-in-psychology-counseling" },
  "difference-between-msc-and-ma-in-clinical-psychology": { title: "M.Sc. or M.A. in clinical psychology?", line: "The differences that matter, side by side.", topic: "choosing", programme: "msc-in-psychology-clinical" },
  "phd-in-psychology-vs-clinical-psychology-research-careers-specialization-paths": { title: "Ph.D. in psychology or clinical psychology?", line: "Research, careers and specialisation in each.", topic: "choosing", programme: "phd-in-clinical-counseling-psychology" },
  "clinical-psychology-courses-after-12th": { title: "Clinical psychology courses after Class 12", line: "The route from school to clinical practice.", topic: "choosing", programme: "bsc-hons-in-clinical-psychology" },
  "why-choose-behavioral-and-social-sciences-after-12th": { title: "Why behavioural sciences after Class 12?", line: "For people who are curious about people.", topic: "choosing", programme: "bsc-in-clinical-psychology" },
  "why-pursue-bsc-in-clinical-psychology": { title: "Why a B.Sc. in clinical psychology?", line: "What you study, and what it opens.", topic: "choosing", programme: "bsc-in-clinical-psychology" },
  "pursuing-excellence-in-behavioral-sciences-the-bsc-in-clinical-psychology": { title: "Inside the B.Sc. in clinical psychology", line: "The course, and life around it.", topic: "choosing", programme: "bsc-in-clinical-psychology" },
  "sgt-university-bsc-cognitive-science-program-guide-career-opportunities": { title: "A guide to the B.Sc. in cognitive science", line: "Subjects, skills and jobs.", topic: "choosing", programme: "bsc-hons-cognitive-science" },
  "applications-of-msc-cognitive-science-neuroscience-ai-education": { title: "Cognitive science in neuroscience, AI and education", line: "Three fields that want people who understand thinking.", topic: "careers", programme: "msc-in-cognitive-science" },
  "psychology-law-career-path-india": { title: "Forensic psychology: where law meets the mind", line: "What forensic psychologists do in India.", topic: "careers", gone: true },
  "why-clinical-psychology-hons-the-top-emerging-career-paths-in-india": { title: "Clinical psychology as an emerging career", line: "Why the need for trained people keeps growing.", topic: "careers", programme: "bsc-hons-in-clinical-psychology" },
  "ba-hons-in-applied-psychology": { title: "What can you do with applied psychology?", line: "The degree, and the work it leads to.", topic: "careers", programme: "ba-hons-in-psychology" },
  "how-sgtu-prepares-students-for-careers-in-cognitive-science": { title: "Preparing for a career in cognitive science", line: "How the course gets you ready.", topic: "careers", programme: "bsc-hons-cognitive-science" },
  "what-is-psycho-oncology-a-growing-field-for-mental-health-support-in-cancer-care": { title: "What is psycho-oncology?", line: "Looking after the mind during cancer care.", topic: "careers", gone: true },
  "how-a-diploma-in-pain-management-and-trauma-informed-care-can-transform-mental-health-service-in-india": { title: "Pain, trauma and mental health care", line: "Why the two need treating together.", topic: "careers", gone: true },
  "navigating-negative-emotions-at-work-insights-and-strategies": { title: "Navigating negative emotions at work", line: "Frustration, worry, jealousy, boredom and disappointment, and what to do with each.", topic: "mind", by: "Dr Aastha Dhingra", who: "Clinical psychologist and Assistant Professor" },
  "depleting-morality-in-society-is-not-a-good-sign-of-a-developed-society": { title: "What is morality, and where does it come from?", line: "Who decides what is right, and what does conscience do?", topic: "mind", by: "Dr Nitesh Kumar Jha", who: "Department of Clinical Psychology" },
};
/** The page builds its own list of parts, so a typed-in table of contents goes; and an article with only small headings gets full ones. */
const tidy = (all: Block[]): Block[] => {
  const contents = all.findIndex((b) => typeof b === "object" && "sub" in b && /^table of contents$/i.test(b.sub.trim()));
  const blocks = contents < 0 ? all : all.filter((_, i) => i !== contents && !(i === contents + 1 && typeof all[i] === "object" && "ul" in (all[i] as object)));
  const first = blocks.findIndex((b) => typeof b === "object" && "h" in b);
  return blocks.map((b, i) => (typeof b === "object" && "sub" in b && (first < 0 || i < first) ? { h: b.sub } : b));
};
export const posts = Object.entries(raw as Record<string, { title: string; date: string; blocks: Block[] }>).map(([slug, r]) => {
  const e = extra[slug];
  if (!e) throw new Error(`Behavioural Sciences: no details for the article "${slug}"`);
  const time = new Date(`${r.date} 12:00 UTC`);
  const words = r.blocks.map((b) => JSON.stringify(b)).join(" ").split(/\s+/).length;
  return { slug, href: `/bhs/blogs/${slug}`, full: r.title, blocks: tidy(r.blocks), ...e, title: e.title ?? r.title, iso: time.toISOString().slice(0, 10), date: time.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }), minutes: Math.max(2, Math.round(words / 220)) };
}).sort((a, b) => b.iso.localeCompare(a.iso));
export type Post = (typeof posts)[number];
