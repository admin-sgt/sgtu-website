/**
 * Forgiving search, shared by the homepage search and the programme finder.
 * Each word a visitor types is matched, in this order, by
 *   1. the word itself or its beginning ("nurs" finds Nursing);
 *   2. words that mean the same here ("doctor" finds MBBS, "coding" finds BCA);
 *   3. its stem ("designing" finds Design);
 *   4. the closest spelling in the site's own words ("phisiotherapy").
 * Closer kinds of match rank higher. To teach it a word, add it to `similar`.
 */
import { normalise } from "./programme-search";

/** Left side: what people type. Right side: words the site uses for it. */
const similarWords: [string, string[]][] = [
  // Health
  ["doctor doctors physician medico neet", ["mbbs", "md", "ms", "bams", "bds", "bnys"]],
  ["surgeon", ["surgery", "mbbs", "ms", "bds"]],
  ["medicine medical", ["medicine", "medical", "mbbs", "md"]],
  ["dentist dentistry teeth tooth", ["dental", "dentistry", "bds", "mds"]],
  ["nurse nurses", ["nursing"]],
  ["pharmacist chemist drugs", ["pharmacy", "pharmaceutics", "pharmacology"]],
  ["physiotherapist physio", ["physiotherapy", "bpt", "mpt"]],
  ["psychologist counsellor counselor counseling counselling mind mentalhealth", ["psychology", "counselling", "counseling", "psychotherapy"]],
  ["ayurvedic ayurveda", ["ayurveda", "ayurvedic", "bams"]],
  ["yoga naturopathy naturopath", ["naturopathy", "yogic", "bnys"]],
  ["eye eyes optician", ["optometry", "optom", "ophthalmology"]],
  ["xray radiology radiologist scan mri", ["radio", "radiology", "imaging"]],
  ["lab dmlt bmlt mlt", ["laboratory"]],
  ["ot", ["operation theater"]],
  ["heart cardiology", ["cardiac"]],
  ["kidney", ["dialysis", "renal"]],
  ["skin", ["dermatology"]],
  ["child children", ["paediatrics", "paediatric"]],
  ["bone bones", ["orthopaedics"]],
  ["brain", ["neuro", "neurosciences", "cognitive"]],
  ["speech hearing", ["speech", "hearing", "audiology", "baslp"]],
  ["diet dietician dietitian food", ["nutrition", "dietetics"]],
  ["fitness gym sport", ["sports", "strength"]],
  ["paramedical", ["allied health"]],
  // Technology and science
  ["engineer jee", ["engineering", "btech"]],
  ["coding coder programming programmer software developer it computers", ["computer", "software", "bca", "mca"]],
  ["web website app", ["web", "software", "computer applications"]],
  ["ai artificial robotics robot chatgpt", ["ai", "artificial intelligence", "machine learning"]],
  ["hacking hacker cybersecurity infosec", ["cyber security", "information security"]],
  ["analytics analyst bigdata", ["analytics", "data science"]],
  ["maths math", ["mathematics", "statistics"]],
  ["biology bio life", ["biotechnology", "bio", "biochemistry", "microbiology"]],
  ["climate sustainability", ["environmental", "sustainability"]],
  ["crime criminal csi criminology", ["forensic"]],
  ["farming farmer farm crops", ["agriculture", "agronomy", "horticulture"]],
  ["gardening garden flowers", ["horticulture"]],
  ["electrical ece", ["electronics", "ece"]],
  // Business, law, hospitality
  ["business manager management", ["business", "management", "mba", "bba"]],
  ["startup startups entrepreneur", ["entrepreneurship", "innovation", "start up"]],
  ["accounts accountant accountancy ca", ["accounting", "commerce", "bcom"]],
  ["bank banking investment stock", ["finance", "bfsi", "fintech"]],
  ["advertising seo", ["marketing"]],
  ["lawyer lawyers advocate legal judge clat", ["law", "llb", "llm"]],
  ["chef cook cooking culinary baking", ["hotel", "hospitality"]],
  ["travel tourism tourist aviation", ["tourism", "hospitality"]],
  ["coffee", ["barista"]],
  // Arts, media, education
  // Not plain "communication": that would bring in Electronics & Communication Engineering.
  ["masscomm masscom bjmc mjmc jmc", ["mass communication", "media", "journalism", "communication film"]],
  ["journalist reporter news anchor", ["journalism", "news"]],
  ["movie movies cinema film films filmmaking", ["film", "films"]],
  ["actor actress drama", ["acting", "theatre"]],
  ["fashion clothes clothing textile designer", ["fashion", "design"]],
  ["graphic ui ux", ["graphics", "communication design"]],
  ["cartoon gaming games vfx", ["animation"]],
  ["interior architecture", ["interior"]],
  ["teacher teachers teaching tet", ["education", "bed", "teacher"]],
  ["politics government", ["political", "public policy"]],
  ["election elections voting", ["elections", "psephology"]],
  // Levels
  ["bachelor bachelors graduation ug 12th", ["undergraduate"]],
  ["master masters postgraduation pg", ["postgraduate"]],
  ["phd doctorate", ["phd", "doctoral"]],
  ["certificates certification short", ["certificate"]],
  // Pages
  ["fee fees cost price tuition", ["fees", "fee"]],
  ["hostel hostels pg accommodation accommodations room rooms stay mess", ["hostels", "accommodation"]],
  ["bus transport cab metro", ["transportation", "directions"]],
  ["job jobs vacancy hiring", ["jobs", "careers"]],
  ["placement package recruiters salary career", ["placements", "careers", "career", "recruiters"]],
  ["admission enrol enroll registration join eligibility", ["admission", "admissions", "apply"]],
  ["discount concession", ["scholarship", "scholarships"]],
  ["phone call address location email", ["contact", "directions", "email"]],
  ["result results datesheet", ["exam"]],
  ["ranking rankings nirf naac", ["ranking", "rankings", "nirf", "accreditation"]],
  ["complaint complaints ragging", ["grievance", "grievances", "complaints", "ragging"]],
  ["vc", ["vice chancellor"]],
  ["course courses degree degrees programme programmes program programs", ["programmes"]],
];

const similar = new Map<string, string[]>();
for (const [typed, means] of similarWords) for (const w of typed.split(" ")) similar.set(w, [...(similar.get(w) ?? []), ...means]);

/** Two typed words that make one idea. */
const phrases: [RegExp, string][] = [
  [/\bmental health\b/g, "mentalhealth"], [/\bx ray\b/g, "xray"], [/\bbig data\b/g, "bigdata"], [/\bcyber ?security\b/g, "cybersecurity"],
  [/\bmass (comm?|communications?|media)\b/g, "masscomm"],
  [/\bph ?d\b/g, "phd"], [/\bi t\b/g, "it"], [/\ba i\b/g, "ai"], [/\bcivil services?\b/g, "politics"],
];

/** Words that say nothing about what is wanted; ignored unless they are all there is. */
const filler = new Set(("a an and the in of for to at on with from about after before how what which who where is are i me my we do can want need like become be best top good " +
  "study studying learn making course courses degree degrees programme programmes program programs college university school sgt sgtu gurgaon gurugram").split(" "));

/** The words of a query, degrees rejoined: "b tech" and "m sc" become "btech" and "msc". */
function split(query: string): string[] {
  let q = normalise(query);
  for (const [from, to] of phrases) q = q.replace(from, to);
  const out: string[] = [];
  let carry = "";
  for (const w of q.split(" ").filter(Boolean)) {
    if (w.length === 1 && !carry && out.length && out[out.length - 1].length <= 2 && !filler.has(out[out.length - 1])) out[out.length - 1] += w;
    else if (w.length === 1) carry += w;
    else { out.push(carry + w); carry = ""; }
  }
  if (carry) out.push(carry);
  return out;
}

/** Edits between two words (a swap of neighbours counts once), or `max + 1` when there are more than `max`. */
function distance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let older: number[] = [], prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], older[j - 2] + 1);
    }
    if (Math.min(...row) > max) return max + 1;
    older = prev; prev = row;
  }
  return prev[b.length];
}

const stem = (w: string) => { const s = w.replace(/(ings?|ers?|ors?|ists?|ies|es|s)$/, ""); return s.length >= 4 ? s : w; };

type Way = { find: string; weight: number };
export type Query = {
  /** Only filler ("courses", "best college"): nothing in particular was asked for. */
  generic: boolean;
  words: number;
  /** How many of the words an entry has, and how well it has them. Texts are normalised, with a space at each end. */
  score(text: string, title?: string): { hits: number; weight: number };
};

/** Prepares a search over these texts; their own words are the dictionary for spelling. */
export function createSearch(texts: string[]): (query: string) => Query {
  const dictionary = [...new Set(texts.join(" ").split(" ").filter((w) => w.length > 1))];
  const known = new Set(dictionary);
  const speller = [...new Set([...dictionary, ...similar.keys()])].filter((w) => w.length >= 4);

  /** Beginning of a word; very short terms must be the whole word ("md" is not "mds"). */
  const means = (w: string, weight: number): Way => ({ find: w.length <= 3 ? ` ${w} ` : ` ${w}`, weight });
  const viaSimilar = (w: string, weight: number) => (similar.get(w) ?? []).map((m) => means(m, weight));

  const ways = (w: string): Way[] => {
    if (similar.has(w)) return [{ find: ` ${w} `, weight: 1 }, ...viaSimilar(w, 0.8)];
    if (w.length === 2 && known.has(w)) return [{ find: ` ${w} `, weight: 1 }];
    if (dictionary.some((d) => d.startsWith(w))) return [{ find: ` ${w} `, weight: 1 }, { find: ` ${w}`, weight: 0.9 }];
    const root = stem(w);
    if (root !== w) {
      if (similar.has(root)) return viaSimilar(root, 0.7);
      if (dictionary.some((d) => d.startsWith(root))) return [{ find: ` ${root}`, weight: 0.7 }];
    }
    if (w.length < 4 || /\d/.test(w)) return [];
    const max = w.length >= 8 ? 2 : 1;
    let near = max + 1, close: string[] = [];
    for (const d of speller) {
      // Compared whole, and with the beginning of longer words, for a word still being typed.
      const n = Math.min(distance(w, d, max), w.length >= 5 && d.length > w.length ? distance(w, d.slice(0, w.length), max) + 0.5 : max + 1);
      if (n < near) { near = n; close = [d]; } else if (n === near && n <= max) close.push(d);
    }
    if (near > max) return [];
    return close.flatMap((d) => (similar.has(d) ? [{ find: ` ${d} `, weight: 0.6 }, ...viaSimilar(d, 0.5)] : [{ find: ` ${d}`, weight: 0.6 }]));
  };

  return (query) => {
    const typed = split(query);
    const useful = typed.filter((w) => !filler.has(w));
    const wanted = (useful.length ? useful : typed).map(ways);
    return {
      generic: typed.length > 0 && !useful.length,
      words: wanted.length,
      score(text, title = "") {
        let hits = 0, weight = 0;
        for (const options of wanted) {
          let best = 0;
          for (const o of options) if (text.includes(o.find)) best = Math.max(best, o.weight + (title.includes(o.find) ? 0.5 * o.weight : 0));
          if (best) { hits++; weight += best; }
        }
        return { hits, weight };
      },
    };
  };
}
