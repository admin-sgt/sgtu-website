/**
 * The people of the faculty. Names, titles and departments are in team.json (the homepage's data);
 * profiles.json holds each person's own page on sgtuniversity.ac.in, read 29 Dec 2026.
 */
import people from "./team.json";
import profiles from "./profiles.json";

export type Profile = {
  slug: string; id: string; name: string; title: string; field: string; head: boolean; dept: string; shown: string;
  experience?: string; publications?: string; conferences?: string; awards?: string; email?: string;
  qualification?: string[]; bio?: string[]; points?: string[]; teaching?: string[]; research?: string[]; developed?: string[];
};
const all = (profiles as Profile[]).map((p) => ({
  ...p,
  isDean: p.id === "pooja-pant",
  href: p.id === "pooja-pant" ? "/agri/meet-the-dean" : `/agri/professors/${p.slug}`,
  photo: p.id === "pooja-pant" ? "dean" : `team/${p.id}`,
  role: p.id === "pooja-pant" ? "Dean, Faculty of Agricultural Sciences" : [p.title, p.field].filter(Boolean).join(", "),
}));
export type Member = (typeof all)[number];
export const dean = all.find((p) => p.isDean)!;
export const professors = all.filter((p) => !p.isDean);

const link = new Map(all.map((p) => [p.id, p.href]));
export const departments = [...new Set(people.map((p) => p.dept))].map((name) => ({
  name, id: name.toLowerCase().replace(/[^a-z]+/g, "-"),
  people: people.filter((p) => p.dept === name).map((p) => ({ ...p, href: link.get(p.id), photo: `team/${p.id}` })),
}));

/** The dean's message on the official About page. Its words are kept; only slips of spelling and grammar ("Bachlor", "starving hard") are corrected. */
export const letter = [
  "We welcome you to SGT University, Gurugram. I assure you that we will help you to achieve objectives and goals in your life.",
  "SGT University is one of the leading and pioneering interdisciplinary education and research institutes in India, where blending of the good governance practices with distinctive pedagogy system prevails with strong infrastructure and facilities. The Faculty of Agricultural Sciences is one among the strong programmes which offer the Bachelor, Masters and Doctoral degrees in the field of agriculture and allied subjects, accredited by the Indian Council of Agricultural Research (ICAR), New Delhi, and NAAC A+.",
  "We provide not only an education; we even give strong hand holding and a better platform for placement and self-employment opportunities to the students. Agriculture encompasses various branches, viz. Horticulture, Plant Protection Management, Crop Improvement, Natural Resources Management, Soil Sciences and Agri-Business Management. All the disciplines are fully equipped with laboratories and learned faculty.",
  "Modern agriculture provides ample job opportunities in the public and private sectors. SGT teams are striving hard for shaping and grooming students to make them leaders for tomorrow.",
];
