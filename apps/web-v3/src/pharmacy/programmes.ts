/**
 * The faculty's thirteen programmes, one page each. Names, durations, fees, entry, job profiles and documents are the ones of the
 * faculty's page (data/programmes.ts, data/schools/pharmacy-details.ts); what is added here is from each programme's own page on
 * sgtuniversity.ac.in/pharmacy/programmes, read 29 Dec 2026, shortened. Left out: what is praise and no fact ("one of the top
 * colleges"), and years of admission that are past.
 * INTERIM, for the faculty to confirm:
 * - The B.Pharm. page says the college is among India's top 100 pharmacy institutes by NIRF, without a year. Not repeated.
 * - The M.Pharm. in Pharmaceutical Chemistry page describes its syllabus as molecular pharmacology; its list of subjects is used.
 * - Two recruiters no longer have the name the pages give them (Ranbaxy, Quintiles), and the D.Pharm. page lists Hindustan Aeronautics.
 *   The lists are shown as they are.
 */
import { words, wordsOfEach } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import { media, taught, typeset, type Course } from "@/components/pharmacy/content";
import { labPhotos, specialisations } from "@/data/schools/pharmacy-details";
import { programmes } from "@/data/programmes-live";
import { pharmacySchool } from "@/data/schools/pharmacy";
import { article } from "./articles";
import { heads } from "./team";

export const PROGRAMMES = "/pharmacy/programmes";
type Subject = string | { name: string; text: string };
type More = {
  /** After whose name one asks for it, and which studies come before it. */
  from: "school" | "diploma" | "bachelor" | "master";
  /** The least marks, in a few words. */
  marks: string;
  overview: string;
  /** What is studied: a sentence, then the subjects, in groups where its page has them in groups. */
  study: string;
  subjects: { title?: string; items: Subject[] }[];
  /** How it is taught. */
  way: string[];
  recruiters: string;
  /** Three of the faculty's events that belong to it: page and why. */
  events: [slug: string, why: string][];
  /** Questions of the faculty's FAQ that are about it. */
  asks?: string[];
  /** A sharper photograph of the same kind, where the page's own is very small. */
  photo?: string;
  at?: "left" | "right" | "top";
};

const events = {
  fest: "pharmapick-3-job-fest", ipc: "educational-visit-to-ipc", tech: "national-technology-day-2026", clinical: "workshop-on-clinical-pharmacy-services", camp: "awareness-and-health-check-up-camp", research: "navigating-excellence-in-clinical-research",
  aiims: "poster-presentation-competition-at-aiims-delhi-on-20-th-21-st-july-2023", syllabus: "two-days-workshop-on-revised-pharmacy-syllabus", industry: "academia-industry-interaction", tb: "tuberculosis-the-walking-time-bomb", stats: "statistical-tools-used-in-health-sciences-research",
  nature: "mou-with-dr-nature-wellness-pvt-ltd-jaipur", proposal: "research-proposal-and-book-writing", taipei: "scholarship-and-fellowship-programs-for-research-scholars-in-taiwan", startup: "pharma-anveshan-2025", day: "world-pharmasists-day-on-september-25", amr: "national-conference-on-the-theme-pandemic-of-anti-microbial-resistance-role-ofpharmacist-in-preparedness", fest2: "pharmapick-2-job-fest",
};

const more: Record<string, More> = wordsOfEach("pharmacy/programmes", {
  "pharmacy-b-pharm": {
    from: "school", marks: "60% in Class 12",
    overview: "A four-year undergraduate course that covers the pharmaceutical sciences from the laboratory bench to the patient. The curriculum and syllabus are prescribed by the Pharmacy Council of India, New Delhi.",
    study: "The syllabus includes practical sessions, industrial visits and a final-year project. Among its key subjects are:",
    subjects: [{ items: ["Pharmaceutical Inorganic Chemistry", "Novel Drug Delivery Systems", "Pharmacoeconomics"] }],
    way: ["Laboratories equipped with industrial-use fume hoods, rotatory evaporators, high vacuum pumps, ventilated cabinets, and fire-resistant cabinets", "Advanced industrial lab with multi-mill and 8-station rotary compression machine", "Skill-building at the National Reference Simulation Centre (NRSC)", "Opportunities for research projects and internships", "Focus on developing communication and leadership skills"],
    recruiters: "Divis Laboratories Ltd., Cipla Ltd., Aurobindo Pharma Ltd., Lupin Ltd., GlaxoSmithKline, Cadila Healthcare Ltd., Abbott India Ltd., Pfizer Ltd., Sun Pharma, Medanta Medicity",
    events: [[events.fest, "More than 20 organisations came to recruit and to offer internships."], [events.ipc, "A day with pharmacopoeial standards, regulation and quality control."], [events.tech, "A quiz, a debate, a poster competition, and talks on AI and patents."]],
    asks: ["What is the eligibility for B.Pharm.?", "What are the career options after B.Pharm.?", "What package can I expect after completing B.Pharm.?", "Can I go abroad after B.Pharm?", "Can I apply for government jobs after B.Pharm.?", "What is the difference between D.Pharm., B.Pharm. and Pharm.D.?"],
  },
  "pharmacy-b-pharm-practice": {
    from: "diploma", marks: "60% in the Diploma, 4 years’ experience",
    overview: "For working professionals with a Pharmacy Diploma. The course upgrades the knowledge and skills of practising pharmacists, so that they can provide high-quality pharmaceutical care and services.",
    study: "The syllabus gives an understanding of modern pharmacy practice, and the subjects are its practical side.",
    subjects: [
      { title: "What the syllabus covers", items: ["Advanced Pharmacotherapeutics", "Clinical Pharmacy and Hospital Pharmacy", "Pharmacoepidemiology and Pharmacoeconomics", "Drug Information and Patient Counselling", "Pharmaceutical Care and Ethics", "Research Methodology and Biostatistics", "Drug Interactions and Patient Care"] },
      { title: "The subjects", items: ["Clinical Pharmacy Practice", "Pharmacotherapeutics I & II", "Hospital and Community Pharmacy", "Pharmacovigilance and Safety Pharmacology", "Evidence-Based Medicine", "Pharmacy Law and Regulatory Affairs", "Patient Care and Communication Skills"] },
    ],
    way: ["Extensive hands-on training in community pharmacies and hospital settings", "Emphasis on communication skills to interact effectively with patients and healthcare professionals", "Promotion of research and innovation in pharmacy practice"],
    recruiters: "Cipla Ltd., Sun Pharma, Aurobindo Pharma, Dr. Reddy’s Laboratories, Pfizer Ltd., Lupin Ltd., GlaxoSmithKline, Abbott India Ltd., Bayer, Alkem Laboratories Ltd.",
    events: [[events.clinical, "Led by a pharmacy officer who took this course here in 2019."], [events.camp, "Blood pressure, blood sugar and counselling for a village."], [events.amr, "What a pharmacist can do against antimicrobial resistance."]],
  },
  "pharmacy-phd-in-pharm-d": {
    from: "school", marks: "60% in Class 12, or in the Diploma",
    overview: "A six-year professional degree: five years of academic study, then a year of residency at SGT Hospital. It gives the clinical knowledge and the patient care skills to deliver pharmacy services in hospitals, clinics and the community.",
    study: "Five years of pharmaceutical science and clinical practice come before the residency. Elective subjects and specialisations follow your interests and career goals. Core subjects include:",
    subjects: [{ items: ["Human Anatomy and Physiology", "Pharmaceutical Organic Chemistry", "Pharmacognosy and Phytopharmaceuticals", "Hospital and Community Pharmacy", "Clinical Research and Pharmacovigilance", "Pharmaceutical Jurisprudence and Ethics"] }],
    way: ["Extensive clinical training in hospital and community pharmacy settings", "A one-year residency program at SGT Hospital", "A strong focus on developing clinical decision-making and direct patient care skills", "Modern teaching methodologies, including case-based learning and simulations"],
    recruiters: "Fortis, Apollo, Biocon, Ranbaxy, Quintiles Inc, Indegene, Pfizer, IQVIA, Cactus Communications, Eli Lilly and Company",
    events: [[events.aiims, "A Pharm.D. student won first prize for her poster at AIIMS, Delhi."], [events.research, "The faculty’s 4th National Conference of Pharmacy Practice."], [events.clinical, "Prescription auditing and preventing medication errors."]],
    asks: ["What is the difference between D.Pharm., B.Pharm. and Pharm.D.?", "Does SGT have facilities related to clinical pharmacy?", "Does SGT provide internship opportunities?", "What documents are required for admission to Pharmacy?"],
  },
  "pharmacy-m-pharm-in-pharmaceutics": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "How a medicine is designed, developed and tested. The programme covers drug development, clinical pharmacy and research, in theory and at the bench, and prepares its graduates for the pharmaceutical industry, research institutions and academia.",
    study: "Core subjects, electives and research projects over four semesters. Key subjects include:",
    subjects: [{ items: ["Advanced Pharmaceutics", "Drug Development and Research Methodologies", "Biopharmaceutics and Pharmacokinetics", "Regulatory Affairs and Quality Assurance", "Pharmaceutical Product Development", "Industrial Pharmacy", "Pharmaceutical Analysis"] }],
    way: ["Hands-on experience in laboratories", "Guidance from experienced faculty throughout the course", "Real-world exposure through industry interactions"],
    recruiters: "Apollo Hospitals, IQVIA, Teva Pharmaceuticals, AG Medical Communications, Sun Pharmaceuticals, Novartis, Novozymes, Cipla, Dr. Reddy’s Laboratories, Zydus Cadila, Glenmark Pharmaceuticals, Abbott India, Biocon, Wockhardt, Ranbaxy",
    events: [[events.syllabus, "The syllabus of this specialisation was revised at a workshop on our campus."], [events.industry, "Biotenic Pharma on pre-clinical studies and pharmacokinetic modelling."], [events.fest, "More than 20 organisations came to recruit and to offer internships."]],
  },
  "pharmacy-m-pharm-in-pharmacology": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "Drugs and their effects on living organisms. The programme gives advanced knowledge and skills in pharmacology, and prepares its students for pharmaceutical research, drug development and clinical trials.",
    study: "The syllabus goes from the action of drugs on the human body to pharmacotherapeutics, toxicology and pharmacovigilance. It also looks at autonomic, cardiovascular, respiratory and genitourinary pharmacology.",
    subjects: [{ items: [{ name: "Pharmacokinetics", text: "Drug absorption, distribution, metabolism, and elimination" }, { name: "Pharmacodynamics", text: "Drug interactions with the body, including efficacy and toxicity" }, { name: "Pharmaceutical Analysis", text: "Analysis of medicines to ensure quality, purity, and potency" }, { name: "Pharmacology of Systemic Diseases", text: "How drugs affect diseases such as diabetes, hypertension, and cancer" }, { name: "Clinical Pharmacology", text: "Pharmacological principles in patient care and research" }] }],
    way: ["In-depth study of drug interactions and mechanisms of action", "Practical exposure to modern pharmacological techniques", "Research opportunities to explore drug development and safety", "Industry collaborations for practical experience"],
    recruiters: "Novartis, Dr. Reddy’s Laboratories, AstraZeneca, Syngene, Sun Pharmaceuticals, Glenmark Pharmaceuticals, Ranbaxy, Cipla, Lupin, Aurobindo Pharma, Biocon, Pfizer, Johnson & Johnson, Merck, GlaxoSmithKline",
    events: [[events.stats, "Clinical data management, and hands-on training in SPSS."], [events.clinical, "M.Pharm. students of Pharmacology took part in the alumni talk."], [events.tb, "A guest lecture and an awareness drive in front of SGT Hospital."]],
  },
  "pharmacy-m-pharm-in-pharmacy-practice": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "Clinical pharmacy and medication management. The programme gives specialised clinical and patient-care skills, with a curriculum on pharmaceutical care, patient counselling and the latest advancements in pharmacy practice.",
    study: "The core courses train pharmacists in the practical applications of pharmacy. The syllabus may also take up medication therapy management, quality improvement and healthcare systems.",
    subjects: [{ items: ["Advanced Pharmacotherapeutics", "Clinical Pharmacy Practice and Patient Counselling", "Hospital and Community Pharmacy Management", "Interprofessional Healthcare Communication", "Evidence-Based Medicine in Pharmacy", "Pharmaceutical Care Planning and Implementation", "Research Methodology and Dissertation"] }],
    way: ["Practical training in community and hospital pharmacy settings", "Emphasis on interprofessional collaboration and healthcare teamwork", "Personalised guidance and mentorship from experienced faculty", "Exposure to the latest advancements in pharmacy practice"],
    recruiters: "Apollo Hospitals, Fortis Healthcare, Max Healthcare, Manipal Hospitals, Medanta, Narayana Health, Wockhardt Hospitals, Gleneagles Global Hospitals, Cloudnine Hospitals, Aster DM Healthcare",
    events: [[events.research, "The department’s 4th National Conference of Pharmacy Practice."], [events.clinical, "Prescription auditing and preventing medication errors."], [events.camp, "Blood pressure, blood sugar and counselling for a village."]],
  },
  "pharmacy-m-pharm-in-pharmacy-quality-assurance": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "How the quality of a medicine is assured. The course trains professionals to implement and maintain quality systems in pharmaceutical manufacturing, research and development.",
    study: "Students explore the principles, methods and regulations of pharmaceutical quality assurance, and learn to work to Good Manufacturing Practice (GMP) and Good Laboratory Practice (GLP).",
    subjects: [
      { title: "Semesters 1 and 2", items: ["Modern Pharmaceutical Analytical Techniques", "Quality Management Systems", "Regulatory Affairs", "Pharmaceutical Validation", "Quality Control and Quality Assurance", "Product Development and Technology Transfer"] },
      { title: "Semesters 3 and 4", items: ["Industry Internship or Research Project", "Thesis Work and Viva-Voce"] },
    ],
    way: ["Practical training in modern quality assurance techniques and instruments", "Guidance from faculty with industry-specific knowledge", "Exposure to current industry standards and practices"],
    recruiters: "Sun Pharmaceutical Industries, Dr. Reddy’s Laboratories, Cipla, Lupin Pharmaceuticals, Aurobindo Pharma, Biocon, Wockhardt, Zydus Cadila, Glenmark Pharmaceuticals, Novartis",
    events: [[events.ipc, "Pharmacopoeial standards and quality control measures, seen at first hand."], [events.tech, "Industry experts on innovation, AI-driven technologies and patents."], [events.fest, "More than 20 organisations came to recruit and to offer internships."]],
  },
  "pharmacy-m-pharm-in-pharmacognosy": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "Natural medicines and plant-based therapeutics. The programme studies medicinal plants and their bioactive compounds in depth, and prepares its students for herbal product industries and research institutions.",
    study: "Students learn to isolate, purify and analyse natural products and to explore their therapeutic applications. The syllabus also includes intellectual property rights, patent laws and the regulations of the field.",
    subjects: [{ items: ["Medicinal Plant Biotechnology", "Advanced Analytical Techniques for Natural Products", "Pharmacological Screening of Herbal Drugs", "Phytopharmaceuticals and Cosmeceuticals", "Natural Product Drug Discovery", "Industrial Pharmacognosy", "Herbal Drug Development and Clinical Research", "Molecular Pharmacognosy"] }],
    way: ["Practical training in herbal drug extraction and formulation", "A medicinal plant garden for hands-on learning", "Research facilities for herbal drug development", "Regular industry interactions and guest lectures"],
    recruiters: "Cipla, Dr. Reddy’s Laboratories, Sun Pharmaceutical Industries, Aurobindo Pharma, Roche, Pfizer, Biocon Limited, Alkem Laboratories",
    events: [[events.nature, "Joint research in herbal products, nutraceuticals and functional foods."], [events.industry, "Biotenic Pharma on internships, workshops and hands-on training."], [events.tech, "Industry experts on innovation, AI-driven technologies and patents."]],
  },
  "pharmacy-m-pharm-in-pharmaceutical-chemistry": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "Drug synthesis, analysis techniques and the molecular side of drug design. The course prepares its students for pharmaceutical research, drug development and quality control.",
    study: "Four semesters that take in drug discovery, development, analysis and regulation, in theory and in practice. The subjects include:",
    subjects: [{ items: ["Advanced Medicinal Chemistry", "Drug Synthesis and Analysis Techniques", "Molecular Modelling and Drug Design", "Advanced Instrumental Analysis", "Pharmaceutical Process Chemistry", "Drug Metabolism and Pharmacokinetics", "Regulatory Affairs and Quality Assurance", "Research Methodology and Scientific Writing", "Seminar and Journal Club"] }],
    way: ["Practical training with sophisticated instrumentation for drug characterization", "Regular seminars and workshops led by industry experts", "Opportunities to take part in national and international conferences", "Collaborations with pharmaceutical companies for internships and placements"],
    recruiters: "Novartis, Dr. Reddy’s Laboratories, AstraZeneca, Syngene, Sun Pharmaceuticals, Glenmark Pharma, Lupin, Cipla, Piramal, Aurobindo Pharma",
    events: [[events.industry, "Biotenic Pharma on pre-clinical studies and pharmacokinetic modelling."], [events.stats, "Clinical data management, and hands-on training in SPSS."], [events.tech, "Industry experts on innovation, AI-driven technologies and patents."]],
    photo: "lab-pharmaceutics-1.webp", at: "right",
  },
  "pharmacy-m-pharma-in-pharmaceutical-regulatory-affairs": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "The rules a medicine has to meet before it reaches a patient. The course gives the regulatory expertise to register pharmaceuticals and medical devices in Indian and international markets.",
    study: "A significant part of the programme is a research project under faculty guidance. The subjects around it include:",
    subjects: [{ items: ["Pharmaceutical Regulatory Affairs (Indian and International)", "Drug and Medical Device Regulatory Affairs", "Clinical Trial Regulations", "Regulatory Writing and Documentation", "Good Manufacturing Practices (GMP)", "Good Laboratory Practices (GLP)", "Good Clinical Practices (GCP)", "Research Project in Regulatory Affairs"] }],
    way: ["A curriculum that covers both Indian and international regulatory landscapes", "Research skills developed through guided projects", "Opportunities for internships and industry exposure", "Practical applications of regulatory knowledge"],
    recruiters: "Amneal Pharmaceuticals, Bristol Myers Squibb, Medtronic, Merck Limited, Aurobindo Pharma, Zydus Lifesciences, Abbott, IPCA Laboratories",
    events: [[events.ipc, "Regulatory practices and drug standards, seen at first hand."], [events.startup, "Business models, regulation and market trends in pharma."], [events.tech, "Industry experts on innovation, AI-driven technologies and patents."]],
    photo: "lab-pharmaceutics-2.webp", at: "right",
  },
  "pharmacy-phd-in-pharm-d-post-baccalaureate": {
    from: "bachelor", marks: "55% in B.Pharm.",
    overview: "For graduates of the B.Pharm. who want clinical expertise. Two years of study are followed by a year of residency at SGT Hospital.",
    study: "Four semesters of clinical pharmacy, with hospital rotations and internships, then the residency year. Key subjects include:",
    subjects: [{ items: ["Clinical Pharmacy and Therapeutics", "Hospital Pharmacy", "Clinical Pharmacokinetics", "Biostatistics and Research Methodology", "Pharmacoepidemiology", "Clinical Toxicology", "Drug and Poison Information", "Pharmacoeconomics", "Clinical Research", "Pharmacogenomics", "Medication Therapy Management", "Patient Safety and Quality Assurance"] }],
    way: ["Practical training through hospital rotations and a full year of residency at SGT Hospital", "A research-oriented curriculum with opportunities for publications", "Regular workshops, seminars, and guest lectures by industry experts", "A dedicated placement cell to assist students with career opportunities"],
    recruiters: "Lupin, Pfizer, Cipla, AbbVie, Piramal, Johnson & Johnson, Central Drugs Standard Control Organization (CDSCO), State Drug Control Administration (SDCA), Indian Council of Medical Research (ICMR), Council of Scientific and Industrial Research (CSIR), Defence Research and Development Organisation (DRDO), government pharmacy colleges or universities, All India Institute of Medical Sciences (AIIMS), Postgraduate Institute of Medical Education and Research (PGIMER), Jawaharlal Institute of Postgraduate Medical Education and Research (JIPMER)",
    events: [[events.research, "The faculty’s 4th National Conference of Pharmacy Practice."], [events.clinical, "Prescription auditing and preventing medication errors."], [events.amr, "What a pharmacist can do against antimicrobial resistance."]],
    photo: "blood-pressure.jpg",
  },
  "pharmacy-phd-in-pharmacy": {
    from: "master", marks: "55% in M.Pharm.",
    overview: "Specialised research, innovation, and the skills for leadership in academia, industry and research institutions.",
    study: "The subjects are tailored to each scholar’s area of specialisation within pharmacy, in areas such as drug delivery systems and pharmacotherapy. Duration and intake follow UGC norms.",
    subjects: [],
    way: ["Research facilities and collaborations with industry partners", "Encouragement to publish in reputable journals", "Specialised research and its practical applications"],
    recruiters: "Cipla, Sun Pharmaceuticals, Dr. Reddy’s Laboratories, Aurobindo Pharma, Biocon, Glenmark Pharma, Novartis, Pfizer, Johnson & Johnson, Indian Institute of Science (IISc)",
    events: [[events.taipei, "Scholarships and fellowships for research scholars in Taiwan."], [events.proposal, "How to write a research proposal and a book."], [events.stats, "Clinical data management, and hands-on training in SPSS."]],
  },
  "pharmacy-diploma-in-pharmacy": {
    from: "school", marks: "60% in Class 12",
    overview: "The basics of the pharmaceutical sciences in two years, as a foundation for roles across the healthcare sector.",
    study: "The syllabus covers the essentials of pharmaceutical education. Key subjects include:",
    subjects: [{ items: ["Pharmaceutics I & II", "Pharmaceutical Chemistry I, II & III", "Pharmacognosy", "Biochemistry and Clinical Pathology", "Human Anatomy and Physiology", "Health Education and Community Pharmacy", "Pharmacology and Toxicology", "Pharmaceutical Jurisprudence", "Drug Store and Business Management", "Hospital and Clinical Pharmacy"] }],
    way: ["Practical training and well-equipped laboratories", "Industry interactions for hands-on experience", "Personalized guidance from experienced faculty"],
    recruiters: "Cipla, Sun Pharmaceuticals, Dr. Reddy’s Laboratories, Aurobindo Pharma, Glenmark Pharma, Apollo Hospitals, Biocon, Intas Pharmaceuticals, Torrent Pharmaceuticals, Hindustan Aeronautics Limited",
    events: [[events.day, "Poster making, a quiz and the relabelling of over-the-counter drugs."], [events.camp, "Blood pressure, blood sugar and counselling for a village."], [events.fest2, "Over 30 companies and hospitals, and more than 450 participants."]],
    asks: ["What is the difference between D.Pharm., B.Pharm. and Pharm.D.?", "Is Pharmacy only about working in a medical shop?", "What documents are required for admission to Pharmacy?"],
  },
}, (_, id) => id, (_, id) => programmes.find((p) => p.id === id)?.name ?? id, ["asks", "photo"]);

const list = (t: string) => t.split(/,\s*(?![^()]*\))/).map((x) => x.replace(/^etc\.?$/, "").trim()).filter(Boolean);
const faq = pharmacySchool.sections.flatMap((s) => (s.kind === "faq" ? s.items : []));
const department = (id: string) => Object.keys(specialisations).find((d) => specialisations[d].includes(id));

export type Programme = Omit<Course, "jobs"> & Omit<More, "events" | "asks" | "recruiters" | "photo"> & {
  slug: string; href: string; group: string; jobs: string[]; recruiters: string[]; asks: { q: string; a: string }[];
  events: { a: ReturnType<typeof article>; why: string }[];
  /** Its own photograph, and a large one of the laboratory for the page. */
  photo: ImageMetadata; lab: { src: ImageMetadata; alt: string; x?: string };
  department?: string; head?: (typeof heads)[number];
};
const labOf: Record<string, string> = { Pharmacognosy: "lab-pharmacognosy.webp" };
/** What a programme that belongs to no one department shows. */
const general: Record<string, [file: string, alt: string]> = {
  "pharmacy-b-pharm": ["step-laboratory.webp", "A student using a pipette beside shelves of reagents"],
  "pharmacy-b-pharm-practice": ["blood-pressure.jpg", "Students round a table taking a blood pressure reading"],
  "pharmacy-phd-in-pharm-d": ["blood-pressure.jpg", "Students round a table taking a blood pressure reading"],
  "pharmacy-m-pharma-in-pharmaceutical-regulatory-affairs": ["row-educational-visit-to-ipc.webp", "Students in white coats at the Indian Pharmacopoeia Commission, Ghaziabad"],
  "pharmacy-phd-in-pharm-d-post-baccalaureate": ["lab-pharmacology-2.webp", "Students at a row of microscopes, one turning the focus"],
  "pharmacy-phd-in-pharmacy": ["pharmacy-about2.webp", "A student at a rotary evaporator"],
  "pharmacy-diploma-in-pharmacy": ["lab-pharmacology-2.webp", "Students at a row of microscopes, one turning the focus"],
};

export const programmePages: Programme[] = taught(["pharmacy"]).flatMap((g) => g.items.map((c) => {
  const m = more[c.id], d = department(c.id), slug = c.href.split("/").pop()!.replace(/\.html$/, "");
  const own = d ? (labPhotos[d].find((p) => p.file === labOf[d]) ?? labPhotos[d].at(-1)!) : undefined, [file, alt] = general[c.id] ?? [own!.file, own!.alt];
  return {
    ...c, ...m, slug, href: `${PROGRAMMES}/${slug}`, group: g.title, eligibility: typeset(c.eligibility ?? ""), jobs: list(c.jobs ?? ""), recruiters: list(m.recruiters),
    // A question that an editor words anew or removes in the CMS is left out here
    asks: (m.asks ?? []).flatMap((q) => faq.find((x) => x.q === q) ?? (console.warn(`No question: ${q}`), [])),
    events: m.events.map(([s, why]) => ({ a: article(s), why })),
    photo: m.photo ? media("photos", m.photo)! : media("programmes", `${c.portrait}.webp`)!, lab: { src: media("photos", file)!, alt },
    department: d, head: heads.find((h) => h.area === d),
  };
}));
export const programme = (id: string) => programmePages.find((p) => p.id === id)!;
/** By what one has already. */
const before: { from: More["from"][]; ids?: string[]; id: string; title: string; text: string }[] = words("pharmacy/programmes", "Programmes", [
  { id: "after-class-12", from: ["school"], title: "After Class 12", text: "With Physics and Chemistry, and Mathematics or Biology." },
  { id: "after-a-diploma", from: ["diploma"], title: "After a Diploma in Pharmacy", text: "For registered pharmacists at work. A diploma with 60% marks also opens the Pharm.D." },
  { id: "after-b-pharm", from: ["bachelor"], title: "After a B.Pharm.", text: "Eight programmes, all with 55% marks, or 50% for SC/ST candidates." },
  { id: "after-m-pharm", from: ["master"], title: "After an M.Pharm.", text: "Research, for as long as UGC norms set." },
]);
export const routes = before.map((b) => ({ ...b, items: programmePages.filter((p) => b.from.includes(p.from)) }));
