/**
 * Faculty-wise FAQs, from the documents in docs/fwdfacultywisefaqs (built into
 * ./faqs.json by scripts/build-faqs.py). Used by the /faqs page, the faculty
 * pages and the admissions chat (through /faqs.json). "general" questions
 * apply to the whole University.
 */
import raw from "./faqs.json";
import { schools } from "./academics";

export type Faq = { id: string; slug: string; q: string; a: string[]; programme?: string };
export type FaqGroup = { slug: string; name: string; shortName: string; items: Faq[] };

const facultyName = (slug: string) => schools.find((s) => s.slug === slug);

const groups: FaqGroup[] = raw.faculties.map((f) => {
  const school = facultyName(f.slug);
  return {
    slug: f.slug,
    name: school?.name ?? "All faculties",
    shortName: school?.shortName ?? "General",
    items: (f.items as { q: string; a: string[]; programme?: string }[]).map((i, n) => ({ id: `${f.slug}-${n + 1}`, slug: f.slug, ...i })),
  };
});

/** General first, then in the order faculties appear across the site. */
export const faqGroups: FaqGroup[] = [
  ...groups.filter((g) => g.slug === "general"),
  ...schools.flatMap((s) => groups.filter((g) => g.slug === s.slug)),
];

export const faqCount = faqGroups.reduce((n, g) => n + g.items.length, 0);
export const facultyFaqs = (slug: string) => faqGroups.find((g) => g.slug === slug)?.items ?? [];

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Answer lines to HTML: paragraphs, with consecutive "• " lines as a list. */
export function faqHtml(lines: string[]) {
  let html = "";
  let list = false;
  for (const line of lines) {
    const item = line.startsWith("• ");
    if (item && !list) html += "<ul>";
    if (!item && list) html += "</ul>";
    list = item;
    html += item ? `<li>${esc(line.slice(2))}</li>` : `<p>${esc(line)}</p>`;
  }
  return html + (list ? "</ul>" : "");
}

/** Programme sub-groups inside a faculty (the School of Design document has one set per programme). */
export function byProgramme(items: Faq[]) {
  const out: { programme?: string; items: Faq[] }[] = [];
  for (const i of items) {
    const last = out[out.length - 1];
    if (last && last.programme === i.programme) last.items.push(i);
    else out.push({ programme: i.programme, items: [i] });
  }
  return out;
}
