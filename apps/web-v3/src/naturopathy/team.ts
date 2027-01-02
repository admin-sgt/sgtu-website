/**
 * The twelve people of the School, as their official profiles have them (sgtuniversity.ac.in/fnys/professors, read on 29 December 2026). "-" and "0"
 * are left out; long lists written as one sentence are taken apart; plain typing errors are put right. A private address (Gmail) is not shown.
 *
 * For the School to settle: the Dean has 25 years of experience here and over 27 in the biography; Dr. Sachin Ahlawat and Dr. Avnika Arren
 * have no years, Dr. Yumnam Thajamanbi Chanu no years and no publications; Dr. Shweta Malik has "04 Months".
 */
import { profiles } from "@/lib/cms";
import { faculty, news, pages, research, type Paper } from "@/data/schools/naturopathy";

type Profile = { degrees: string[]; years?: string; papers?: string; meetings?: string; books?: string; mail?: string; text?: string; teaches: string[]; studies: string[]; events?: string[] };
const listed: Record<string, Profile> = {
  "dr-sangeeth-somanadhapai": {
    degrees: ["BNYS", "MD", "M.Sc. (Applied Yoga)", "PGDCR"], years: "25 years", papers: "10", meetings: "28", mail: "sangeeth_fnys",
    teaches: ["Manipulative Therapeutics", "Yoga Therapy", "Acupuncture and Oriental Medicine", "Energy Medicine", "Naturopathic Rehabilitation"],
    studies: ["Yoga Therapy", "Music Therapy", "Acupuncture and Oriental Medicine"],
    events: ["talk-global-opportunities", "biostatistics-workshop", "vital-body-medicine"],
  },
  "dr-alok": {
    degrees: ["BNYS", "MPH (Health Economics)", "PhD (Community Medicine)"], years: "4 years", papers: "26", meetings: "17", mail: "alok_fnys",
    teaches: ["Community Medicine and Public Health", "Epidemiology and Biostatistics", "Maternal and Child Health", "Non-Communicable Disease Prevention", "Yoga and Naturopathy in Health Promotion"],
    studies: ["Yoga and Naturopathy in Lifestyle Disorders", "Mental Health and Sleep Research", "Non-Communicable Diseases and Preventive Care", "Bibliometric and Scientometric Health Research", "Digital Health and Public Health Innovation"],
  },
  "dr-moirangthem-joychand-singh": {
    degrees: ["BNYS", "MD"], years: "3 years", papers: "8", meetings: "10", mail: "joychand_fnys",
    text: "Dr. Joychand Singh is an Assistant Professor in the School of Naturopathy and Yogic Sciences at SGT University, Gurugram, India. He completed his BNYS in 2020 from SDM College of Naturopathy and Yogic Sciences, Ujire, Karnataka (RGUHS), and completed his MD in Clinical Yoga in 2024 from Alva’s College of Naturopathy and Yogic Sciences, Moodbidri, Karnataka (RGUHS). He has published research articles in peer-reviewed journals, with a total of eight recent publications to his credit. He has actively participated in both national and international conferences, presenting research findings and engaging in academic discussions. He has experience in guiding undergraduate dissertations and mentoring students in research methodology. Additionally, he is actively involved in academic, research, and clinical activities related to Yoga and Naturopathy, contributing to curriculum development, interdisciplinary collaboration, and the advancement of evidence-based practice in the field. He also takes part in organizing academic programs, workshops, and seminars, further supporting teaching, research, and clinical excellence.",
    teaches: ["Yoga Therapy", "Research Methodology & other naturopathy related subjects"],
    studies: ["Yoga Medicine", "Naturopathy Medicine", "Integrative Medicine", "Mind body Medicine", "Lifestyle disorder & Neuropsychology"],
    events: ["yoga-unplugged-2025", "talk-startups"],
  },
  "dr-sachin-ahlawat": {
    degrees: ["BNYS", "MD (Clinical Yoga)", "CCOT", "FCYScW"], papers: "2", meetings: "12", mail: "sachin_fnys",
    teaches: ["Yoga Application", "Yoga Therapy", "Yoga Philosophy", "Research Methodology", "Human Psychology"],
    studies: ["Neurophysiology & Psychoneuroimmunology of yoga", "Yoga and mental health", "Yoga and community health", "Philosophical and theoretical research in yoga"],
    events: ["yoga-unplugged-2025"],
  },
  "dr-ritesh-c": {
    degrees: ["BNYS", "MD (Naturopathy)"], years: "5 years", papers: "2", meetings: "45", mail: "ritesh_snys",
    teaches: ["Clinical Naturopathy", "Hydrotherapy", "Philosophy of Naturopathy", "Palliative Medicine & Rehabilitation"],
    studies: ["Sleep Medicine", "Aging", "Integrative Oncology", "Autoimmunity", "Lifestyle Medicine"],
  },
  "dr-yumnam-thajamanbi-chanu": {
    degrees: ["BNYS", "MD (Clinical Naturopathy)"], books: "1", meetings: "16", mail: "yumnam_snys",
    teaches: ["Philosophy of Naturopathy", "Psychology and Psychiatry", "Modern Diagnosis", "Hydrotherapy"],
    studies: ["Lifestyle Medicine", "Integrative Medicine", "Evidence-Based Naturopathy and Yoga"],
  },
  "dr-shweta-malik": {
    degrees: ["BNYS", "MD (Clinical Naturopathy)"], years: "4 months", papers: "1", books: "2", meetings: "20", mail: "shweta_snys",
    teaches: ["Nutrition and Dietetics", "Hydrotherapy", "Clinical Naturopathy", "Fasting Therapy"],
    studies: ["Evidence-Based Naturopathy", "Lifestyle Medicine", "Hydrotherapy and its Physiological Effects"],
  },
  "dr-rita-thapa": {
    degrees: ["BNYS"], years: "2 years", papers: "7", meetings: "6", mail: "rita_fnys",
    teaches: ["Acupuncture", "Yoga application", "Yoga Therapy", "Holistic Health", "Philosophy of Nature Cure"],
    studies: ["Yoga Therapy", "Mind-Body Medicine", "Medicine", "Acupuncture", "Hydrotherapy"],
    events: ["yoga-connect-2025", "biostatistics-workshop"],
  },
  "dr-palak-khargonkar": {
    degrees: ["BNYS", "M.Sc. Yoga"], years: "3 years", meetings: "10", mail: "palak_fnys",
    teaches: ["Hydrotherapy", "Manipulative Therapy", "Fasting Therapy", "Clinical Naturopathy and Yoga"],
    studies: ["Mind-Body Medicine", "Efficacy of naturopathy modalities in lifestyle management", "Acupuncture", "Fasting therapy"],
    events: ["talk-global-opportunities", "talk-startups"],
  },
  "dr-himanshu-sahu": {
    degrees: ["BNYS", "M.Sc. Yoga"], years: "1 year", meetings: "4", mail: "himanshusahu_fnys",
    teaches: ["Yoga Therapy", "Fasting therapy", "Manipulative Therapy", "Hydrotherapy"],
    studies: ["Yogic Intervention", "Applied fasting therapy", "Applied Nutrition Therapy"],
    events: ["talk-global-opportunities"],
  },
  "dr-avnika-arren": {
    degrees: ["BNYS"], meetings: "3",
    teaches: ["Yoga application", "Yoga Therapy", "Nutrition and Dietetics", "Philosophy of nature cure"],
    studies: ["Yoga therapy", "Mind body medicine", "Hydrotherapy", "Fasting therapy"],
    events: ["yoga-connect-2025"],
  },
  "miss-arti": {
    degrees: ["M.A. Yogic Science & Human Excellence"], years: "9 years", papers: "3", meetings: "2", mail: "arti_fyns",
    teaches: ["Yoga Therapy", "Theory & Practical"],
    studies: ["Therapeutic Asanas", "Pranayama", "Meditation & other relaxation techniques"],
    events: ["workshop-science-of-yoga", "camp-daulatabad"],
  },
};

/** The same under the names the CMS has for them; cms/scripts/seed-v3.mjs imports this. */
export type Details = { slug: string; qualification: string[]; experience?: string; publications?: string; conferences?: string; email?: string; bio: string[]; teaching: string[]; research: string[]; books?: string; events?: string[] };
export const saved: Details[] = Object.entries(listed).map(([slug, p]) => ({
  slug, qualification: p.degrees, experience: p.years, publications: p.papers, conferences: p.meetings, email: p.mail && `${p.mail}@sgtuniversity.org`, bio: p.text ? [p.text] : [], teaching: p.teaches, research: p.studies, books: p.books, events: p.events,
}));
const details = new Map(profiles("naturopathy", saved).map((d) => [d.slug, d]));

export const story = (id: string) => { const s = news.find((n) => n.id === id); if (!s) throw new Error(`The story "${id}" is used on a page of /fnys, but it is not published in the CMS. Publish it again.`); return s; };
export const team = faculty.people.map((p) => {
  const of = details.get(p.slug);
  if (!of) throw new Error(`No profile for ${p.slug}`);
  const wrote = (a: Paper) => a.authors.includes(p.name);
  return {
    ...p, degrees: of.qualification, years: of.experience, papers: of.publications, meetings: of.conferences, books: of.books, mail: of.email, text: of.bio.join("\n\n") || undefined, teaches: of.teaching, studies: of.research,
    events: (of.events ?? []).map(story), listed: [...research.papers.filter(wrote), ...research.chapters.filter(wrote)],
  };
});
export type Person = (typeof team)[number];
/** The page of whoever has one, for the authors of the publications. */
export const profile = (name: string) => team.find((p) => p.name === name)?.href;
export const TEAM = pages.team;
