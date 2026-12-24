/**
 * Faculty page content: Dean's message, heads of department, student
 * testimonials, recruiter logos and latest articles, as published on each
 * faculty's pages on sgtuniversity.ac.in (scraped Nov 2026), plus the
 * University FAQ. Strapi replaces faculty-content.json later.
 */
import content from "./faculty-content.json";
import { recruiterCompanies } from "./recruiters";
import { detailedProgrammes } from "./academics";

type Leader = { name: string; role: string; message: string[]; photo: string | null };
export type FacultyContent = {
  slug: string;
  dean?: Leader;
  heads: Leader[];
  testimonials: { quote: string; who: string }[];
  recruiters: { src: string; name: string }[];
  articles: { title: string; summary: string; date: string; href: string }[];
};

const bySlug = new Map((content.faculties as FacultyContent[]).map((f) => [f.slug, f]));
export const facultyContent = (slug: string): FacultyContent =>
  bySlug.get(slug) ?? { slug, heads: [], testimonials: [], recruiters: [], articles: [] };

/** University-wide recruiters, used where a faculty has not published its own. */
export const universityRecruiters = recruiterCompanies.slice(0, 16);

/** "Name, Programme" → name and programme. */
export const splitWho = (who: string) => {
  const i = who.indexOf(",");
  return i > 0 ? { name: who.slice(0, i).trim(), role: who.slice(i + 1).trim().replace(/,?\s*SGT University$/, "") } : { name: who, role: "" };
};

const pick = (words: RegExp[]) =>
  words.map((re) => content.universityFaq.find((q) => re.test(q.q))).filter((q): q is { q: string; a: string } => Boolean(q));

/** University questions every faculty page answers. */
const common = pick([/how do you apply/i, /documents are required/i, /criteria for applying for a scholarship/i, /hostel compulsory/i, /hostel fee of SGT/i, /avail myself of the opportunity for an internship/i]);

/** Keep the simple markup SGT uses in answers (lists, links, line breaks); drop anything else. */
export const safeAnswer = (a: string) =>
  a.replace(/<(?!\/?(ul|ol|li|p|br|strong|em|a)\b)[^>]*>/gi, "").replace(/<a\s+[^>]*href="(https:\/\/sgtuniversity\.ac\.in[^"]*)"[^>]*>/gi, '<a href="$1">').replace(/<a\s(?![^>]*href="https:\/\/sgtuniversity)[^>]*>/gi, "<a>");

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** FAQ for a faculty: questions from its programme pages first, then common University questions. Answers are HTML. */
export function facultyFaq(slug: string) {
  const own = detailedProgrammes
    .filter((p) => p.school === slug)
    .flatMap((p) => (p.faqs ?? []).map((f) => ({ title: f.q, html: `<p>${esc(f.a)}</p>` })));
  const uni = common.map((f) => ({ title: f.q, html: f.a.trim().startsWith("<") ? safeAnswer(f.a) : `<p>${safeAnswer(f.a)}</p>` }));
  const seen = new Set<string>();
  return [...own.slice(0, 4), ...uni].filter((f) => !seen.has(f.title) && seen.add(f.title)).slice(0, 8);
}
