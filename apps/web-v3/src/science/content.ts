/**
 * Everything the Basic and Applied Sciences page says about the faculty.
 *
 * Source: sgtuniversity.ac.in/science and its subpages (home, about, departments,
 * programmes, placements, news, professor profiles), read 29 Dec 2026. Nothing is invented.
 *
 * To confirm with the school before launch: its name (the live site says "Forensic and
 * Basic Sciences", the university's faculty list says "Basic and Applied Sciences"), the
 * brochure (the live link is broken, so it is left out) and the graduates' consent.
 */
import { live } from "@/data/site";

export const name = "Basic and Applied Sciences";
export const path = "/science";
export type DeptId = "forensic" | "chemistry" | "environment" | "physics" | "mathematics";
export const seo = {
  title: "Faculty of Basic and Applied Sciences",
  description:
    "Physics, chemistry, mathematics, forensic science and environmental science at SGT University, Gurugram: programmes from B.Sc. to Ph.D., five laboratories, research and admissions.",
};


/** The page's sections in order, as in the subheader. */
export const contents = [
  { id: "careers", label: "Careers" },
  { id: "departments", label: "Departments" },
  { id: "study", label: "Programmes" },
  { id: "fieldwork", label: "Fieldwork" },
  { id: "faculty", label: "Faculty" },
  { id: "research", label: "Research" },
  { id: "news", label: "News" },
  { id: "admission", label: "Admission" },
];

/* ── Departments, each with its laboratory ─────────────────────────── */
/** `about` is the department's own description, shortened. `at` is where to centre the photograph. */
export const departments: { id: DeptId; name: string; about: string; studies: string[]; lab: string; photo: string; alt: string; at: string }[] = [
  {
    id: "physics", name: "Physics", lab: "Physics Lab", photo: "physics", at: "48% 60%",
    about: "Modern laboratories and qualified lab staff, with access to the latest physics research and industrial development.",
    studies: ["Quantum mechanics", "Condensed matter", "Electromagnetism", "Statistical mechanics", "Thermodynamics"],
    alt: "A student looks through the eyepiece of a spectrometer in a dark laboratory while two others take readings",
  },
  {
    id: "chemistry", name: "Chemistry", lab: "Chemistry Lab", photo: "chemistry", at: "50% 70%",
    about: "Teaching and advanced research in the frontier areas of chemistry and where it meets allied disciplines.",
    studies: ["Organic", "Inorganic", "Physical", "Analytical", "Industrial chemistry"],
    alt: "Students in white coats working along the benches of the chemistry laboratory",
  },
  {
    id: "mathematics", name: "Mathematics", lab: "Computerized Mathematics Lab", photo: "mathematics", at: "40% 70%",
    about: "Mathematics, statistics and data science, taught by experienced faculty in a well-equipped computer lab.",
    studies: ["Algebra", "Analysis", "Applied mathematics", "Statistics", "Machine learning"],
    alt: "Rows of students working at computers in the mathematics laboratory",
  },
  {
    id: "forensic", name: "Forensic Science", lab: "Forensic Lab", photo: "forensic", at: "58% 30%",
    about: "Training for forensic science professionals, from B.Sc. to Ph.D., with complete knowledge of the subject and its use in a court of law.",
    studies: ["Crime scene management", "Toxicology", "Serology", "Ballistics", "Digital forensics", "Forensic psychology"],
    alt: "A student in a white coat and gloves crouches beside evidence marker 12 behind crime scene tape",
  },
  {
    id: "environment", name: "Environmental Science", lab: "Environmental Lab", photo: "environmental", at: "55% 45%",
    about: "Professionals who can handle the scientific, legal, economic and policy concerns of managing the environment.",
    studies: ["Remote sensing and GIS", "Industrial ecology", "Climate adaptation", "Green economy", "Waste management"],
    alt: "A student prepares a sample beside a flame photometer in the environmental laboratory",
  },
];
export const deptName = Object.fromEntries(departments.map((d) => [d.id, d.name])) as Record<DeptId, string>;

/* ── Funded research and published work ────────────────────────────── */
export const grants = [
  { value: "₹99 lakh", by: "BIRAC", title: "Novel ULK1 inhibitors for the treatment of resistant cancer patients", who: "Dr. Sneh Lata, Chemistry", note: "SGT's share: ₹26.5 lakh", href: "dr-sneh-lata" },
  { value: "₹58 lakh", by: "ANRF-ECRG", title: "A graphene oxide biosensor that detects glioblastoma biomarkers", who: "Dr. Neha, Forensic Science", note: "Three years; approximate value", href: "dr-neha" },
  { value: "₹47.5 lakh", by: "SERB-CRG", title: "Selective ROCK2 degraders, a first-in-class approach to chronic obstructive pulmonary disease", who: "Dr. Sneh Lata, Chemistry", note: "Principal investigator", href: "dr-sneh-lata" },
  { value: "₹45 lakh", by: "DHR", title: "Decoding the anti-ageing effects of skimmianine", who: "Dr. Neha, Forensic Science", note: "Three years; approximate value", href: "dr-neha" },
  { value: "₹18.3 lakh", by: "SERB-TARE", title: "Extramural research project in organic chemistry", who: "Dr. Nutan Sharma, Chemistry", note: "Completed", href: "dr-nutan-sharma" },
];
export const record = [
  { lead: "A book", text: "Biosensors: Fundamentals and Applications, published by De Gruyter, Berlin.", who: "Dr. Chandra Mouli Pandey", href: "dr-chandra-mouli-pandey" },
  { lead: "Over 2,000 citations", text: "For more than 50 research articles on biosensors, with an h-index of 26.", who: "Dr. Chandra Mouli Pandey", href: "dr-chandra-mouli-pandey" },
  { lead: "12 patents filed", text: "In forensic science and crime scene investigation, alongside over 45 papers.", who: "Prof. (Dr.) Bhoopesh Kumar Sharma", href: "prof-dr-bhoopesh-kumar-sharma" },
  { lead: "A patent on petrol", text: "A green chemistry method that detects adulterated petrol using betanin, 2025.", who: "Dr. Neha", href: "dr-neha" },
  { lead: "Best Ph.D. Thesis Award", text: "For work on nonlinear dynamical systems and mathematical modelling, 2025.", who: "Dr. Manisha Yadav", href: "dr-manisha-yadav" },
  { lead: "550 cases reported", text: "To courts of law, while at the Directorate of Forensic Science Laboratories, Mumbai.", who: "Dr. Megha Walia", href: "ms-megha-walia" },
];
export const professorUrl = (slug: string) => live(`/science/professors/${slug}.html`);

/* ── The dean ──────────────────────────────────────────────────────── */
export const dean = {
  name: "Prof. (Dr.) Bhoopesh Kumar Sharma",
  role: "Dean and forensic expert",
  quote: "We believe in the power of human intuition and interdisciplinary dialogue to unlock new discoveries and solutions to global challenges.",
  more: "Our dedicated facilities are driven by a passion for solving the mysteries of the natural world and for making scientific advancements that can improve lives and contribute to employment generating industrial progress.",
  href: live("/science/meet-the-dean.html"),
};

/* ── Fieldwork and training ────────────────────────────────────────── */
export const field: { id: string; title: string; text: string; alt: string }[] = [
  { id: "tem", title: "Electron microscopy at AIIMS", text: "Working on the TEM at SAIF, New Delhi, 14 March 2024.", alt: "A student operates a transmission electron microscope, with a micrograph on the screen" },
  { id: "exhumation", title: "Exhumation techniques", text: "Forensic Science students in practical training.", alt: "Students in white coats watch a trainer dig behind crime scene tape" },
  { id: "evidence", title: "Simulated crime scene", text: "Collecting evidence by the investigation protocol.", alt: "A student in a hair net places numbered evidence markers on a tiled floor" },
  { id: "polygraph", title: "Deception detection workshop", text: "Practical work with polygraph instruments.", alt: "A volunteer sits connected to a polygraph while students take readings" },
  { id: "air", title: "Air quality monitoring", text: "An outdoor session on the instruments that measure it.", alt: "Students gather around air quality monitoring instruments outdoors" },
  { id: "stereozoom", title: "Stereozoom microscopy", text: "Detailed forensic examination at the Sherlock Institute of Forensic Science.", alt: "Students stand around a colleague using a stereozoom microscope" },
  { id: "jaipur", title: "Internship in Jaipur", text: "One month at the State Forensic Science Laboratory.", alt: "A group of students outside the State Forensic Science Laboratory in Jaipur" },
];

/* ── Graduates ─────────────────────────────────────────────────────── */
export const graduates = [
  { id: "garima-joshi", name: "Garima Joshi", role: "Fingerprint Expert", at: "Delhi Police", batch: "2023-2025" },
  { id: "shri-prakash-pandey", name: "Shri Prakash Pandey", role: "Scientific Assistant, Photography Division", at: "FSL Delhi", batch: "2022-2024" },
  { id: "tarun-munjal", name: "Tarun Munjal", role: "Environmental Engineer", at: "Omicron Testing and Research Laboratory, Dubai", batch: "2022-2024" },
  { id: "deepti", name: "Deepti", role: "", at: "Delhi Pollution Control Committee", batch: "2021-2023" },
  { id: "isha-gautam", name: "Isha Gautam", role: "", at: "3rd Eye Techno Pvt. Ltd.", batch: "2022-2025" },
  { id: "khushi-tiwari", name: "Khushi Tiwari", role: "Fingerprint Expert", at: "Delhi Police", batch: "2023-2025" },
  { id: "priyanka-kumari-prasad", name: "Priyanka Kumari Prasad", role: "Scientific Trainee", at: "Truth Lab", batch: "2022-2024" },
  { id: "nishi-gautam", name: "Nishi Gautam", role: "", at: "SGS India Private Limited", batch: "2022-2024" },
];
export const voice = {
  text: "While exploring career options, my professors and staff have provided great encouragement. Teachers are incredibly helpful and cooperative: they guided my Master's degree.",
  name: "Aakash Verma", role: "M.Sc. Physics, 2022",
};
export const placementsUrl = live("/science/placements.html");
export const recruiters: [file: string, name: string][] = [
  ["delhi-police", "Delhi Police"], ["fsl-delhi", "Forensic Science Laboratory, Delhi"], ["bank-of-america", "Bank of America"], ["mankind", "Mankind"],
  ["concentrix", "Concentrix"], ["jubilant-biosys", "Jubilant Biosys"], ["niit", "NIIT"], ["physicswallah", "PhysicsWallah"], ["3rd-eye", "3rd Eye Techno Solutions"],
  ["biopetroclean", "BioPetroClean"], ["bytedance", "ByteDance"], ["ust", "UST"], ["prism-johnson", "Prism Johnson"], ["ozone", "Ozone Pharmaceuticals"],
  ["environics", "Environics"], ["data-bridge", "Data Bridge Market Research"], ["byjus", "BYJU'S"], ["dotpe", "DotPe"], ["zimyo", "Zimyo"], ["college-dekho", "CollegeDekho"],
  ["college-chalo", "College Chalo"], ["junglee-games", "Junglee Games"], ["learning-shala", "Learning Shala"], ["imts", "IMTS Institute"], ["sairabh", "Sairabh"], ["absolute-assets", "Absolute Assets"],
  // Employers named on the placements page; logos from their own websites.
  ["sgs", "SGS India"], ["truth-labs", "Truth Labs Forensic Services"], ["dpcc", "Delhi Pollution Control Committee"], ["piramal-finance", "Piramal Finance"],
  ["snitch", "SNITCH"], ["omicron", "Omicron Testing and Research Laboratory, Dubai"], ["jm-envirolab", "J.M. EnviroLab"], ["vardan", "Vardan Envirolab"],
  ["starex-university", "Starex University, Gurugram"], ["career-advice-point", "Career Advice Point"], ["adri", "Asian Development Research Institute, Patna"],
];

/* ── News ──────────────────────────────────────────────────────────── */
const story = (slug: string) => live(`/science/news-and-events/${slug}.html`);
export const news = [
  { date: "10 March 2026", iso: "2026-03-10", title: "Durable value in the age of AI excitement", text: "Two sessions by Mr. Ritavan with the Prodigy Club and the School of Engineering's CODE Club.", href: story("sgt-university-prodigy-code-club-ai-education-sessions-2026"), image: "ai-sessions", alt: "Speakers holding a memento at the Prodigy Club session" },
  { date: "7 March 2026", iso: "2026-03-07", title: "Ramanujan's Legacy: a two-day conference", text: "Number theory, mock theta functions, continued fractions and a session on Vedic mathematics.", href: story("sgt-university-ramanujan-legacy-conference-2026-mathematics"), image: "ramanujan", alt: "Guests on stage at the Ramanujan's Legacy conference" },
  { date: "27 October 2025", iso: "2025-10-27", title: "Quality statistics and data for everyone", text: "A hands-on session in R Studio for World Statistics Day.", href: story("quality-statistics-data-everyone") },
  { date: "16 May 2025", iso: "2025-05-16", title: "Mathematical thinking for the ML and AI world", text: "Dr. Agraj Gupta of Publicis Sapient, with the Bhaskara Club.", href: story("mathematical-thinking-ml-ai") },
  { date: "18 April 2025", iso: "2025-04-18", title: "Environmental Fest, with the Waterman of India", text: "Dr. Rajendra Singh on rivers: “Water is climate, and the climate is water.”", href: story("environmental-fest-2025") },
  { date: "February 2024", iso: "2024-02-25", title: "RACES 2024", text: "An international conference on chemical and environmental sciences: more than 100 posters and 40 oral papers.", href: story("races-2024"), image: "races", alt: "Delegates and faculty at the RACES 2024 conference" },
];
export const newsUrl = live("/science/news-and-events/index.html");
export const blogsUrl = live("/science/blogs/index.html");
export const feeUrl = live("/assets/docs/fees/faculty-of-science.pdf");

/** Answered from the programme pages: eligibility, fees and scholarships. */
export const faqs = [
  { q: "Who can apply for B.Sc. Forensic Science?", a: "Students with 10+2 in physics, chemistry and biology or mathematics, with English as a main subject and at least 60%." },
  { q: "Do I need mathematics for B.Sc. Statistics & Data Science?", a: "Yes. Mathematics is a compulsory subject in your 10+2, with at least 60% overall." },
  { q: "Can I study here without a science degree?", a: "Yes. The PG Diploma in Environmental Sustainability and Climate Resilience is open to graduates of any discipline, and the MBA in Forensic Accounting and Fraud Investigation also takes commerce, management and law graduates." },
  { q: "What do the programmes cost?", a: "From ₹1,00,000 a year for the PG Diploma to ₹2,00,000 a year for the MBA. B.Sc. Forensic Science is ₹1,75,000 a year and a Ph.D. is ₹1,50,000 a year. Fees may change for the next session." },
  { q: "Are there scholarships?", a: "Yes. Merit scholarships cover up to 100%." },
];
export const pages = [
  { label: "Departments", href: live("/science/departments/index.html") },
  { label: "All programmes", href: live("/science/programmes/index.html") },
  { label: "Meet the dean", href: live("/science/meet-the-dean.html") },
  { label: "Placements and training", href: placementsUrl },
  { label: "News and events", href: newsUrl },
  { label: "Blogs", href: blogsUrl },
];
