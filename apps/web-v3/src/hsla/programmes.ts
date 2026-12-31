/**
 * The programmes, each with everything its own page on sgtuniversity.ac.in says (programmes.json, read 31 Dec 2026).
 * Name, duration, fee, photograph and the Programme Structure PDF are the home page's (content.ts).
 */
import official from "./programmes.json";
import { programmes as cards } from "./content";
import { here } from "./pages";

export type Block = { p?: string; h?: string; ul?: string[] };
type Official = {
  level: string; mode: string; study_mode: string; about: string[]; study: Block[];
  eligibility: string[][]; scholarships: string[][]; outcomes: string[]; careers: string[]; faqs: { q: string; a: string }[];
};
const pages = official as Record<string, Official>;

export const levels = ["Undergraduate", "Postgraduate", "Research", "Certificate"] as const;
/** The department a programme belongs to, as the department pages list them; the two joint and newer ones are not listed under any. */
const english = ["ba-hons-in-english", "master-in-english", "phd-in-english"];
const social = ["ba-hons-in-political-science", "ba-hons-in-international-relations", "ba-hons-in-economics", "ba-hons-in-sociology", "ba-hons-in-history"];

export const programmes = cards.map((c, i) => {
  const slug = c.page.split("/").pop()!, more = pages[slug];
  if (!more) throw new Error(`hsla: no official page read for ${slug}`);
  return {
    ...c, ...more, slug, href: here(c.page), level: c.level, cloth: i % 5,
    duration: c.duration.replace(" · ", ", or "), fee: c.feeNote ? `${c.fee}, or ${c.feeNote.replace("INR ", "₹")}` : c.fee,
    // the short list of the home page, where the official page has no list of subjects
    study: more.study.length ? more.study : [{ ul: c.covers }],
    dept: english.includes(slug) ? "english" : social.includes(slug) ? "liberal" : undefined,
  };
});
export type Programme = (typeof programmes)[number];

/** Others to consider: the same department first, then the same level. */
export const related = (p: Programme) => {
  const near = (x: Programme) => (x.level === p.level ? 1 : 0) + (x.dept && x.dept === p.dept ? 2 : 0);
  const at = programmes.indexOf(p), after = (x: Programme) => (programmes.indexOf(x) - at + programmes.length) % programmes.length;
  return programmes.filter((x) => x !== p).sort((a, b) => near(b) - near(a) || after(a) - after(b)).slice(0, 4);
};
