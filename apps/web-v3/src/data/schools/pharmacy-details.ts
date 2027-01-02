/**
 * What the Faculty of Pharmacy's page shows and a School (types.ts) has no field for. The words, figures and
 * documents are the faculty's own, checked 29 Dec 2026 on the page of each programme, sgtuniversity.ac.in/pharmacy.
 * INTERIM items need the faculty's sign-off:
 * - Fees are those on the programme pages. The fee sheet (assets/docs/fees/pharmacy.pdf) is for 2024-25 and gives less.
 * - The brochure's address answers "not found", so no page links to it. It is kept here, for when the file is back.
 * - Pharmaceutical Regulatory Affairs carries an asterisk in the faculty's list and no page says why. It is kept, and
 *   the page asks applicants to confirm it with admissions.
 * - The Ph.D. page's "syllabus" is the regulations of the Pharm.D., so the Ph.D. has no syllabus here.
 * - The six photographs of laboratories come from the page of the university's Department of Pharmaceutical Science and
 *   Research, which has a dean of its own; the faculty's own pages have none. There they carry the names of rooms that
 *   the faculty's FAQ document also lists. Until the faculty confirms that they are its rooms, each is captioned by what
 *   it shows, and by no room's name.
 * - D.Pharm.: its page asks for 60% marks, the fee sheet of 2024-25 for 55%. The page is used.
 */
import { morePhotosOf, words, wordsOfEach } from "@/lib/cms";
import { live } from "@/data/site";
import { asset } from "./format";

export const vision = words("pharmacy/home", "Home page: headings and labels", "To be recognized as a dynamic hub of research excellence that inspires and empowers pharmacy graduates to become innovative problem-solvers, visionary leaders, and ethical professionals.");
export const mission = words("pharmacy/home", "Home page: headings and labels", [
  "Integrate advanced pharmaceutical education with research-led practical training.",
  "Promote ethical values and research integrity among students.",
  "Encourage innovation, critical thinking, and research excellence.",
  "Strengthen industry-academia research partnerships.",
  "Develop leadership, communication, and entrepreneurial skills through a student-centered, research-driven environment.",
]);

export const brochure = live("/assets/brochures-2026/pharmacy.pdf");
/** The address printed at the foot of every page of the faculty's site. */
export const officeEmail = words("pharmacy/home", "Home page: headings and labels", "info@sgtuniversity.org");
export const pciLetter = live("/pharmacy/docs/PCI-approval-2024-25.pdf");
export const qciStory = live("/pharmacy/news-and-events/haryanas-only-qci-a-grade-accredited-pharmacy-institution.html");

/** Where the agreement with each of the faculty's knowledge partners is written about. */
export const agreements: Record<string, string> = {
  "Systopic Laboratories": live("/pharmacy/news-and-events/from-campus-to-clinic-a-powerful-pharma-partnership.html"),
  "Marengo Asia Hospitals": live("/pharmacy/news-and-events/landmark-mou-with-marengo-asia-hospitals.html"),
  "Dr. Nature Wellness": live("/pharmacy/news-and-events/mou-with-dr-nature-wellness-pvt-ltd-jaipur.html"),
};

/* ── Programmes ────────────────────────────────────────────────────── */
const at = (p: string) => live(`/pharmacy/programmes/${encodeURI(p)}`);
const soe = (p: string) => asset(`/assets/docs/faculty/pharmacy/soe/SGTCOP - ${p}`);
const mpharm = at("Syllabus_M_Pharm_new.pdf");
const fromSchool = "Age of 17 years or more on 31 December of the year of admission. 10+2 with English as one of the subjects, and Physics, Chemistry, Mathematics and/or Biology, or any other qualification approved by the Pharmacy Council of India as equivalent.";
const fromBPharm = "B.Pharmacy with 55% marks (50% marks for SC/ST candidates), as per PCI regulations.";

export type Facts = {
  /** Its name where there is little room. */
  short: string;
  /** What it is, from its own page. */
  about: string;
  /** Beside the duration in programmes.ts: semesters, or the residency in full. */
  terms?: string;
  eligibility: string;
  /** "Top Job Profiles", word for word. The recruiters given beside them stay on the programme's own page. */
  jobs: string;
  admission?: string;
  /** Places a year, where its page gives them. */
  intake?: number;
  /** A year. */
  fee: string;
  scheme?: string;
  syllabus?: string;
  /** Its photograph in media/schools/pharmacy/programmes, without ".webp". */
  portrait: string;
  /** Has an asterisk in the faculty's list. */
  starred?: true;
};
/** By the id in data/programmes.ts, which has the names, the levels, the durations and the links. */
export const facts: Record<string, Facts> = wordsOfEach("pharmacy/programmes", {
  "pharmacy-b-pharm": { short: "B.Pharm.", about: "The Bachelor of Pharmacy (B Pharm) program offers a comprehensive 4-year course, divided into 8 semesters, aimed at equipping students with in-depth knowledge and practical skills in pharmacy.", terms: "8 semesters", eligibility: `${fromSchool} Minimum 60% aggregate in Class 12.`, admission: "Merit-based and personal interview", intake: 100, fee: "₹2,40,000", scheme: soe("B PHARM- 2026.pdf"), syllabus: live("/assets/docs/faculty/pharmacy/syllabus/B.Pharm_Syllabus_2026-_NEP2020.pdf"), jobs: "Pharmacist, Drug Inspector, Clinical Research Associate, Pharmaceutical Sales Representative, Pharmaceutical Marketing Manager, Regulatory Affairs Manager, Medical Science Liaison, Pathological Lab Scientist, Quality Control Analyst, Research and Development Executive, Pharmacovigilance Scientist, etc.", portrait: "b-pharm-inner" },
  "pharmacy-b-pharm-practice": { short: "B.Pharm. (Practice)", about: "The B Pharm Practice course is a comprehensive 2-year program, spread over 4 semesters, designed for those with a Diploma in Pharmacy and at least 4 years of experience as a Registered Pharmacist.", terms: "4 semesters", eligibility: "Diploma in Pharmacy with 60% marks, and minimum 4 years' experience as a Registered Pharmacist.", intake: 40, fee: "₹1,00,000", scheme: soe("B PHARM (PRACTICE) - 2026.pdf"), syllabus: at("Syllabus_B Pharm Practice_new.pdf"), jobs: "Clinical Research Associate, Regulatory Affairs Officer, Pharmacovigilance Specialist, Medical Science Liaison, Pharmaceutical Sales Representative, Drug Inspector, Quality Control Analyst, Pathological Lab Scientist, Production Manager, Medical Writer, etc.", portrait: "b-pharm-practice-inner" },
  "pharmacy-phd-in-pharm-d": { short: "Pharm.D.", about: "The Pharm D program is a comprehensive six-year professional doctorate program that includes five years of academic study followed by one year of residency training at SGT Hospital.", terms: "5 years + 1 year of residency at SGT Hospital", eligibility: "Age of 17 years or more on 31 December of the year of admission. 10+2 with Physics and Chemistry as compulsory subjects along with Mathematics or Biology with 60% marks, or Diploma in Pharmacy with 60% marks.", fee: "₹3,50,000", scheme: soe("Pharm D - 2026.pdf"), syllabus: at("SYLLABUS-Doctorate-pharma-regu-2024.pdf"), jobs: "Clinical Pharmacist, Medical Writer, Senior Clinical Research Associate, Drug Safety Associate, Chemical/Drug Technician, Research & Development Executive, Community Pharmacist, Drug Inspector, Pharmacoeconomics Researcher, Analytical Chemist, Teacher/Professor, etc.", portrait: "doctor-of-pharmacy-inner" },
  "pharmacy-m-pharm-in-pharmaceutics": { short: "Pharmaceutics", about: "The Master of Pharmacy in Pharmaceutics (M Pharm Pharmaceutics) is a specialized program designed to equip students with advanced knowledge and skills in drug formulation and development.", terms: "4 semesters", eligibility: fromBPharm, fee: "₹2,25,000", scheme: soe("M PHARM- Pharmaceutics - 2026.pdf"), syllabus: mpharm, jobs: "Formulation Scientist, Quality Assurance Manager, Clinical Research Associate, Regulatory Affairs Specialist, Drug Safety Associate, Research Scientist, Pharmaceutical Sales Manager, Production Manager, Lecturer/Professor, Medical Writer, etc.", portrait: "m-pharma-pharmaceuticals-inner" },
  "pharmacy-m-pharm-in-pharmacology": { short: "Pharmacology", about: "The Master of Pharmacy in Pharmacology (M Pharm in Pharmacology) is a comprehensive 2-year program designed to provide advanced knowledge and research skills in drug action and development.", terms: "4 semesters", eligibility: fromBPharm, intake: 12, fee: "₹2,00,000", scheme: soe("M PHARM- Pharmacology - 2026.pdf"), syllabus: mpharm, jobs: "Pharmacologist, Clinical Research Associate, Research Scientist, Drug Safety Associate, Biomedical Scientist, Regulatory Affairs Specialist, Medical Writer, Pathological Lab Scientist, Research Manager, etc.", portrait: "m-pharma-pharmacology-inner" },
  "pharmacy-m-pharm-in-pharmacy-practice": { short: "Pharmacy Practice", about: "The Master of Pharmacy in Pharmacy Practice (M Pharm in Pharmacy Practice) is a specialized 2-year program aimed at developing advanced skills and expertise in clinical pharmacy and medication management.", terms: "4 semesters", eligibility: fromBPharm, fee: "₹1,80,000", scheme: soe("M PHARM- Pharmacy Practice - 2026.pdf"), syllabus: mpharm, jobs: "Clinical Pharmacist, Medication Therapy Management Specialist, Pharmacoeconomic Analyst, Medication Safety Officer, Medical Science Liaison, Pharmacovigilance Specialist, Regulatory Affairs Associate, Quality Assurance Manager, Research Scientist, Lecturer/Professor, etc.", portrait: "m-pharma-practice-inner" },
  "pharmacy-m-pharm-in-pharmacy-quality-assurance": { short: "Pharmaceutical Quality Assurance", about: "The Master of Pharmacy in Quality Assurance (M Pharm in Quality Assurance) is a rigorous 2-year program designed to equip students with the expertise required to ensure the highest standards of quality in pharmaceutical manufacturing and operations.", terms: "4 semesters", eligibility: fromBPharm, fee: "₹2,25,000", scheme: soe("M PHARM- Phrmaceutical quality assurance -QA - 2026.pdf"), syllabus: mpharm, jobs: "Quality Assurance Manager, Quality Assurance Tester, Quality Assurance Specialist, Quality Control Executive, Quality Assurance Officer, Quality Assurance Executive, Quality Assurance Associate, Regulatory Affairs Officer, Medical Writer, Pharmacovigilance Specialist, etc.", portrait: "m-pharma-quality-inner" },
  "pharmacy-m-pharm-in-pharmacognosy": { short: "Pharmacognosy", about: "The Master of Pharmacy in Pharmacognosy (M Pharm Pharmacognosy) is a specialized postgraduate program focusing on the study of medicinal plants and natural products.", terms: "4 semesters", eligibility: fromBPharm, fee: "₹2,25,000", scheme: soe("M PHARM -Pharmacognosy - 2026.pdf"), syllabus: mpharm, jobs: "Research Scientist, Quality Control Manager, Clinical Research Associate, Pharmacist, Medical Writer, Regulatory Affairs Officer, Pharma Consultant, Lecturer, Sales and Distribution Executive, etc.", portrait: "m-pharmacy-pharmacognosy-inner" },
  "pharmacy-m-pharm-in-pharmaceutical-chemistry": { short: "Pharmaceutical Chemistry", about: "This advanced program is designed for students with a background in pharmacy, offering a focused curriculum over a period of 2 years (4 semesters).", terms: "4 semesters", eligibility: fromBPharm, intake: 15, fee: "₹1,80,000", scheme: soe("M PHARM- Pharmaceutical Chemisrty - 2026.pdf"), syllabus: mpharm, jobs: "Pharmacologist, Analytical Chemist, Biomedical Scientist, Clinical Research Associate, Drug Control Officer, Medical Writer, Research Scientist, Quality Assurance Specialist, Research & Development Manager, Lecturer, etc.", portrait: "m-pharma-pharmaceutical-chemistry-inner" },
  "pharmacy-m-pharma-in-pharmaceutical-regulatory-affairs": { short: "Pharmaceutical Regulatory Affairs*", about: "The Master of Pharmacy in Drug Regulatory Affairs (M Pharm in Drug Regulatory Affairs) is a specialized 2-year program focused on equipping students with the knowledge and skills required to navigate the complex regulatory environment of the pharmaceutical industry.", terms: "4 semesters", eligibility: fromBPharm, fee: "₹2,25,000", scheme: soe("M PHARM- Regulatory affairs - RA - 2026.pdf"), syllabus: mpharm, jobs: "Regulatory Affairs Officer, Pharmacovigilance Specialist, Clinical Research Associate, Medical Writer, Quality Assurance/Quality Control Officer, Drug Safety Associate, Clinical Data Manager, Pharmaceutical Industry Researcher, Medical Coder, etc.", portrait: "m-pharma-Pharmaceutical-Regulatory-Affairs", starred: true },
  "pharmacy-phd-in-pharm-d-post-baccalaureate": { short: "Pharm.D. (Post Baccalaureate)", about: "The PharmD (Post Baccalaureate) program is a specialized course designed for students who have completed a Bachelor of Pharmacy (B.Pharm) and wish to advance their knowledge and clinical skills in pharmacy practice.", terms: "2 years + 1 year of residency at SGT Hospital", eligibility: fromBPharm, fee: "₹3,50,000", scheme: soe("PHARM D (PB) - 2026.pdf"), syllabus: at("PharmD_regu_2008.pdf"), jobs: "Clinical Pharmacist, Hospital Pharmacy Director, Hospital Staff Pharmacist, Retail Pharmacist, Drug Expert, Research Officer, Lecturer/Assistant Professor, Drug Inspector, Medical Writer, Regulatory Affairs Associate, Pharmaceutical Sales Executive, etc.", portrait: "phd-pharmcy-Post-Baccalaureate" },
  "pharmacy-phd-in-pharmacy": { short: "Ph.D.", about: "The PhD in Pharmacy is a prestigious program aimed at advanced research and academic excellence in the field of pharmacy.", eligibility: "Master of Pharmacy with 55% marks.", fee: "₹1,50,000", jobs: "Professor, Researcher, Biomedical Scientist, Analytical Chemist, Pharmacy Manager, Clinical Pharmacist, Pharmaceutical Engineer, Pharmaceutical Organic Chemist, Project Manager, Medical Writer, etc.", portrait: "doctor-of-philosopy-inner" },
  "pharmacy-diploma-in-pharmacy": { short: "D.Pharm.", about: "The Diploma in Pharmacy (D Pharma) is a 2-year program designed to equip students with foundational knowledge and practical skills in the field of pharmacy.", eligibility: `${fromSchool} Minimum 60% marks in Physics, Chemistry, Mathematics, or Biology.`, admission: "Merit-based", intake: 60, fee: "₹1,20,000", scheme: soe("D PHARM - 2026.pdf"), syllabus: at("Syllabus_D. Pharm_new.pdf"), jobs: "Pharmacist, Medical Transcriptionist, Analytical Chemist, Production Executive, Research & Development Executive, Pathological Lab Scientist, Medical Representative, Drug Inspector, Quality Control Analyst, Pharmaceutical Sales Representative, etc.", portrait: "diploma-pharmacy-inner" },
}, (_, id) => id, (_, id) => id);

/* ── Laboratories ──────────────────────────────────────────────────── */
/** Photographs by department, files in media/schools/pharmacy/photos, all 2000 wide or more. */
export const labPhotos: Record<string, { file: string; caption: string; alt: string }[]> = words("pharmacy/labs", "Labs", {
  "Pharmacognosy": [{ file: "lab-pharmacognosy.webp", caption: "At the microscope", alt: "A student at a microscope, with others at work behind" }],
  "Pharmaceutics": [
    { file: "lab-pharmaceutics-2.webp", caption: "Looking at a powder in a beaker", alt: "A student holding a beaker of powder up to the light" },
    { file: "lab-pharmaceutics-1.webp", caption: "Reading a measuring cylinder", alt: "A student reading a measuring cylinder" },
  ],
  "Pharmacology": [
    { file: "lab-pharmacology-1.webp", caption: "Looking through a microscope", alt: "A student looking through a microscope" },
    { file: "lab-pharmacology-2.webp", caption: "Focusing on a slide", alt: "Students at a row of microscopes, one turning the focus" },
  ],
  "Pharmacy Practice": [{ file: "blood-pressure.jpg", caption: "Learning to take blood pressure", alt: "Students round a table taking a blood pressure reading" }],
  "Pharmaceutical Chemistry and Quality Assurance": [{ file: "lab-pharmaceutical-chemistry-lab.webp", caption: "Stirring a solution", alt: "A student stirring a solution in a measuring cylinder" }],
});
/** On the faculty's page each department has two photographs or more, which take turns: these join its own there. `folder` is in media/schools/pharmacy. */
export const moreLabPhotos: Record<string, { folder: string; file: string; caption: string; alt: string }[]> = words("pharmacy/labs", "Labs", {
  "Pharmacognosy": [{ folder: "photos", file: "microscope-row.webp", caption: "A class at the microscopes", alt: "Students in white coats at a row of microscopes" }],
  "Pharmacy Practice": [
    { folder: "stories", file: "workshop-cps-4.webp", caption: "At the workshop on Clinical Pharmacy Services", alt: "Students in white coats at their desks during a workshop" },
    { folder: "stories", file: "workshop-cps-3.webp", caption: "After the workshop on Clinical Pharmacy Services", alt: "Speakers, teachers and students after the workshop, several in white coats" },
  ],
  "Pharmaceutical Chemistry and Quality Assurance": [{ folder: "photos", file: "step-laboratory.webp", caption: "Working with a pipette", alt: "A student using a pipette beside shelves of reagents" }],
});
/** What the hero shows is not shown again among the laboratories on that page. */
export const inHero = ["blood-pressure.jpg"];
/** A step of "How students learn" that has one photograph takes turns with this one, by the step's title. */
export const stepTurns: Record<string, { folder: string; file: string; alt: string }> = words("pharmacy/home", "Home page: headings and labels", {
  "Foundations": { folder: "stories", file: "deeksharambh2.webp", alt: "New students in a classroom, listening to a speaker" },
  "Laboratory learning": { folder: "photos", file: "lab-pharmaceutics-1.webp", alt: "A student reading a measuring cylinder" },
  "Research": { folder: "photos", file: "lab-pharmacognosy.webp", alt: "A student at a microscope, with others at work behind" },
  "Professional development": { folder: "stories", file: "pharmapick3-3.webp", alt: "A student speaking at an interview across a table" },
});
/** The master's programmes with a department's name, by their ids in data/programmes.ts. */
export const specialisations: Record<string, string[]> = {
  "Pharmacognosy": ["pharmacy-m-pharm-in-pharmacognosy"],
  "Pharmaceutics": ["pharmacy-m-pharm-in-pharmaceutics"],
  "Pharmacology": ["pharmacy-m-pharm-in-pharmacology"],
  "Pharmacy Practice": ["pharmacy-m-pharm-in-pharmacy-practice"],
  "Pharmaceutical Chemistry and Quality Assurance": ["pharmacy-m-pharm-in-pharmaceutical-chemistry", "pharmacy-m-pharm-in-pharmacy-quality-assurance"],
};
/** What the B.Pharm. page and the FAQ document list without saying which department it belongs to. */
export const shared = words("pharmacy/labs", "Labs", [
  "Molecular Modelling cum Bioinformatics Laboratory, with advanced software",
  "SGT Medicines Information Center, with advanced software",
  "National Reference Simulation Centre (NRSC), for skill-building",
  "Well-maintained medicinal herbal garden and museum",
]);

/* ── Teachers ──────────────────────────────────────────────────────── */
/** A post that a teacher's own profile gives and the directory leaves out: what is shown in place of the directory's title. */
export const posts: Record<string, string> = words("pharmacy/home", "Home page: headings and labels", {
  "Prof. (Dr.) Sonal Setya": "Associate Dean and Head of Department",
  "Prof. (Dr.) Vijay Bhalla": "Professor; Dean, ICIA, SGT University",
});

/* ── More photographs of each story, by the name of its page ───────── */
const listed: Record<string, string[]> = {
  "pharmapick-3-job-fest.html": ["pharmapick3-1.webp", "pharmapick3-2.webp", "pharmapick3-4.webp"],
  "national-technology-day-2026.html": ["ntd3.webp", "ntd1.webp", "ntd2.webp"],
  "navigating-excellence-in-clinical-research.html": ["conference1.webp", "conference2.webp", "conference4.webp"],
  "pharma-anveshan-2026.html": ["anveshn1.jpg", "anvesn8.jpg", "anvsn10.jpg"],
  "importance-of-hpv-disease-prevention.html": ["hpv.webp"],
  "statistical-tools-used-in-health-sciences-research.html": ["statastical.webp"],
  "mou-with-dr-nature-wellness-pvt-ltd-jaipur.html": ["mou-dr-wellness.webp"],
  "deeksharambh-2025.html": ["deeksharambh.webp", "deeksharambh2.webp"],
  "scholarship-and-fellowship-programs-for-research-scholars-in-taiwan.html": ["taipai.webp"],
  "research-proposal-and-book-writing.html": ["research-proposal.webp"],
  "pharmapick-2.0-job-fest.html": ["pharma-pic1.webp", "pharma-pic2.webp", "pharma-pic3.webp"],
  "from-campus-to-clinic-a-powerful-pharma-partnership.html": ["clinic.webp", "clinic1.webp", "clinic2.webp"],
  "pharma-anveshan-2025.html": ["pharma-anwesham1.webp", "pharma-anwesham2.webp", "pharma-anwesham3.webp"],
  "educational-visit-to-ipc.html": ["ipc.webp", "ipc1.webp", "ipc3.webp"],
  "academia-industry-interaction.html": ["academia1.webp", "academia2.webp"],
  "two-days-workshop-on-revised-pharmacy-syllabus.html": ["pharmacy-syllabus1.webp", "pharmacy-syllabus2.webp", "pharmacy-syllabus3.webp", "workshop-2.webp", "workshop-4.webp"],
  "fdp-on-universal-human-values.html": ["human-values.webp", "human-values1.webp", "human-values2.webp", "fdp1.webp", "fdp2.webp"],
  "pharma-anveshan-2024.html": ["anveshan-1.webp", "anveshan-2.webp", "anveshan-4.webp"],
  "world-pharmasists-day-on-september-25.html": ["WORLD PHARMASISTS DAY ON September 25.webp", "WORLD PHARMASISTS DAY ON September 25-a.webp", "WORLD PHARMASISTS DAY ON September 25-c.webp"],
  "poster-presentation-competition-at-aiims-delhi-on-20-th-21-st-july-2023.html": ["Poster Presentation Competition at AIIMS, DELHI.webp", "Poster Presentation Competition at AIIMS, DELHI-a.webp", "Poster Presentation Competition at AIIMS, DELHI-c.webp"],
  "workshop-on-clinical-pharmacy-services.html": ["workshop-cps-1.webp", "workshop-cps-2.webp", "workshop-cps-3.webp"],
  "expert-talk-on-process-of-innovation-development-trl-commercialization-of-lab-technologies-tech-transfer.html": ["Expert Talk on Process of Innovation, Development-a.webp", "Expert Talk on Process of Innovation, Development-b.webp", "Expert Talk on Process of Innovation, Development-c.webp"],
  "awareness-and-health-check-up-camp.html": ["Awareness and Health Check-up Camp-a.webp", "Awareness and Health Check-up Camp-b.webp", "Awareness and Health Check-up Camp-c.webp"],
  "tuberculosis-the-walking-time-bomb.html": ["Tuberculosis The Walking Time Bomb.webp"],
};
/** With the photos of the CMS, where it has them. The first photo of a story is the main one and not in here. */
export const morePhotos = morePhotosOf("pharmacy", listed);
/**
 * Two events of 2024 that the faculty's news has a second time, in March 2026, with the same words: the second page, by the
 * name of the first. Its photographs are with the event, but for four that the event has already
 * (workshop-1 and -3 are pharmacy-syllabus1 and 3, fdp6 and 7 are human-values and human-values3).
 */
export const again: Record<string, { label: string; href: string }> = words("pharmacy/home", "Home page: headings and labels", {
  "two-days-workshop-on-revised-pharmacy-syllabus.html": { label: "Reposted in March 2026", href: live("/pharmacy/news-and-events/two-day-workshop-focused-on-revising-the-pharmacy-syllabus.html") },
  "fdp-on-universal-human-values.html": { label: "Reposted in March 2026", href: live("/pharmacy/news-and-events/universal-human-values.html") },
});
/**
 * Student life goes by in these photographs, newest first: students at what they do, and never a poster. Each opens the story it
 * belongs to, by the name of its page; every other story is in the list under them. `cut` is a part of one of the story's own
 * photographs, kept in media/schools/pharmacy/photos, where the whole of it has a cut face, a stamp or an empty ceiling in sight;
 * `file` is then the whole one, which it opens on. Without it, the story opens on its own first photograph.
 * `at` is the side that stays in view where a photograph is wider than its frame.
 */
export const moments: { page: string; short: string; file?: string; cut?: string; alt: string; at?: "start" | "left" | "right" | "end" }[] = words("pharmacy/home", "Home page: headings and labels", [
  { page: "pharmapick-3-job-fest.html", short: "PharmaPICK 3.0", cut: "row-pharmapick-3-job-fest.webp", file: "pharmapick3-3.webp", alt: "A student speaking at an interview across a table" },
  { page: "navigating-excellence-in-clinical-research.html", short: "Navigating Excellence in Clinical Research", cut: "row-navigating-excellence-in-clinical-research.webp", alt: "Students listening in rows of blue auditorium seats" },
  { page: "pharma-anveshan-2026.html", short: "Pharma Anveshan 2026", cut: "row-pharma-anveshan-2026.webp", alt: "Students with rosettes in the front rows of a full auditorium" },
  { page: "deeksharambh-2025.html", short: "Deeksharambh", cut: "row-deeksharambh-2025.webp", alt: "New students in a lecture hall, listening to a speaker" },
  { page: "pharma-anveshan-2025.html", short: "Pharma Anveshan 2025", file: "pharma-anwesham2.webp", alt: "Seven students in blue shirts as a panel on the stage, one speaking", at: "start" },
  { page: "educational-visit-to-ipc.html", short: "Visit to the Indian Pharmacopoeia Commission", cut: "row-educational-visit-to-ipc.webp", file: "ipc1.webp", alt: "Students in white coats at the Indian Pharmacopoeia Commission, Ghaziabad" },
  { page: "pharma-anveshan-2024.html", short: "Pharma Anveshan 2024", file: "anveshan-2.webp", alt: "Students and teachers in front of the stage, the front row kneeling", at: "right" },
  { page: "world-pharmasists-day-on-september-25.html", short: "World Pharmacists Day", file: "WORLD PHARMASISTS DAY ON September 25-b.webp", alt: "Students holding up the posters they drew", at: "end" },
  { page: "poster-presentation-competition-at-aiims-delhi-on-20-th-21-st-july-2023.html", short: "Poster competition at AIIMS, Delhi", file: "Poster Presentation Competition at AIIMS, DELHI-b.webp", alt: "Participants round a long table at the competition" },
  { page: "workshop-on-clinical-pharmacy-services.html", short: "Workshop on Clinical Pharmacy Services", file: "workshop-cps-4.webp", alt: "Students in white coats at their desks, one taking notes", at: "end" },
  { page: "awareness-and-health-check-up-camp.html", short: "Awareness and Health Check-up Camp", file: "Awareness and Health Check-up Camp.webp", alt: "Students and teachers setting out for the camp, with a banner and the university bus" },
]);
/** A second photograph for a step of "How students learn", by the step's title. */
export const stepPhotos: Record<string, { file: string; alt: string }> = words("pharmacy/home", "Home page: headings and labels", {
  "Practical exposure": { file: "step-pharmacopoeia-commission.webp", alt: "Students in white coats listening at the Indian Pharmacopoeia Commission" },
});
