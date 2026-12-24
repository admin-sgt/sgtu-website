/**
 * Text matching for the programme finder, shared by the build (which writes
 * each programme's search text) and the browser (which normalises the query
 * the same way). "B.Tech.", "b tech" and "btech" all match.
 */
export function normalise(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/** Words people search for that the published titles don't contain. */
const aliases: [RegExp, string][] = [
  [/computer science/i, "cse cs computer"],
  [/artificial intelligence|\bAI\b/, "ai"],
  [/machine learning|\bML\b/, "ml"],
  [/electronics (&|and) communication/i, "ece electronics"],
  [/mechanical/i, "mech"],
  [/journalism/i, "jmc bjmc mjmc media"],
  [/^MBBS$/, "doctor medicine neet"],
  [/^(BDS|MDS)$/, "dentist dentistry"],
  [/^(MD|MS)$/, "doctor medicine neet pg"],
  [/LL\.[BM]\./, "law lawyer"],
  [/hotel|hospitality/i, "hospitality hotel"],
  [/data science/i, "data analytics"],
  [/business administration|^BBA|^MBA/i, "management business"],
  [/pharm/i, "pharmacy"],
  [/nurs/i, "nursing nurse"],
  [/psycholog/i, "psychology"],
  [/design/i, "design"],
];

/** Abbreviations written both ways: "b tech" and "btech". */
const squash = (text: string) => normalise(text).replace(/ /g, "");

export function searchText(parts: { degree: string; subject: string; name: string; extra: string[] }): string {
  const { degree, subject, name, extra } = parts;
  const alias = aliases
    .filter(([pattern]) => pattern.test(degree) || pattern.test(subject) || pattern.test(name))
    .map(([, words]) => words);
  const pieces = degree.split(/[\s–-]+/).map(squash); // "BA LL.B." → "ba", "llb"
  return normalise([degree, squash(degree), ...pieces, subject, name, ...extra, ...alias].join(" "));
}
