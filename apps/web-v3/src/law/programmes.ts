/**
 * What each programme page says beyond the ledger on the homepage. Keyed by id in
 * data/programmes.ts. Source: sgtuniversity.ac.in/law/programmes/, read 28 Dec 2026.
 */
import type { ImageMetadata } from "astro";
import type { FaqBlock } from "@/data/schools/types";
import { programmes } from "@/data/programmes";
import { live } from "@/data/site";
import { programmeDetails, law } from "./content";
import { curricula } from "./curriculum";
import pair from "./media/study-pair.jpg";
import steps from "@/media/law-students-steps.jpg";
import courtroom from "./media/courtroom.jpg";
import talk from "./media/expert-talk.jpg";
import judicial from "./media/judicial.jpg";

type Page = {
  /** The degree as the school writes it in the eligibility heading, where that differs. */
  eligibilityName?: string;
  degree: string; name: string; overview: string; length: string; fee: string; year: string;
  photo: ImageMetadata; alt: string; focus: "left" | "centre" | "right";
  studyTitle: string; subjects: string[]; more?: { title: string; text: string };
  apply: string[]; outcomes: string[]; careers: string[]; faq: FaqBlock["items"];
  scheme?: string; syllabus: string;
};

const afterSchool = ["Class 12, passed", "60% in aggregate", "English as one of the main subjects"];

const pages: Record<string, Page> = {
  "law-bachelor-of-arts-bachelor-of-laws-ballb-hons": {
    eligibilityName: "B.A., LL.B.(Hons.)",
    degree: "B.A. LL.B. (Hons.)", name: "Bachelor of Arts and Bachelor of Laws (Honours)",
    overview: "The school’s flagship degree: five years that join a broad liberal education to a full training in law.",
    length: "5 years, 10 semesters", fee: "₹97,500", year: "₹1,95,000",
    photo: pair, alt: "Two law students in court dress working at a laptop", focus: "centre",
    studyTitle: "Law, read alongside society",
    subjects: ["Constitutional law", "Criminal law", "Contract law", "Economics", "Political science", "Sociology"],
    apply: afterSchool,
    outcomes: [
      "Demonstrate legal expertise across major areas of law, including constitutional, criminal and contract law.",
      "Analyse socio-legal issues using economics, political science and sociology.",
      "Research and write on law through structured projects, case studies and fieldwork.",
      "Present persuasive arguments in moot courts and legal forums.",
      "Apply legal knowledge to contemporary legal, social and policy problems.",
      "Uphold ethical standards and professional responsibility in legal practice.",
    ],
    careers: ["Advocate", "corporate lawyer", "legal advisor", "legal consultant", "legal analyst", "law officer", "legal executive", "judicial services officer", "civil services officer"],
    faq: [
      { q: "What is the duration and structure of the programme?", a: "It is a 5-year integrated programme combining undergraduate studies in liberal arts with professional legal education." },
      { q: "What are the eligibility criteria?", a: "Students who have completed Class 12 in any stream, with the minimum marks. Admission is based on merit." },
      { q: "What makes this different from a regular law degree?", a: "It integrates humanities with core law subjects, and emphasises research, real-world application and interdisciplinary learning from day one." },
      { q: "What teaching methods are used?", a: "Interactive lectures, moot courts, case studies, project work and field research. Several teachers often take a course together, so a social question is argued from more than one discipline." },
      { q: "Is there help with internships and careers?", a: "Students get guidance and support for internships at law firms, NGOs, courts and legal research bodies. Career support is provided through the university’s placement cell." },
    ],
    scheme: "programmes/SOE-Bachelor-In-Law.pdf", syllabus: "programmes/2025-2026/ba-llb-2025.docx",
  },
  "law-bba-llb-hons": {
    degree: "BBA LL.B. (Hons.)", name: "Bachelor of Business Administration and Bachelor of Laws (Honours)",
    overview: "Business administration and law in one five-year degree, for people who want to work where the two meet.",
    length: "5 years, 10 semesters", fee: "₹97,500", year: "₹1,95,000",
    photo: steps, alt: "Students sharing a laptop on the campus steps", focus: "centre",
    studyTitle: "The law that business runs on",
    subjects: ["Business environment and law", "Corporate law", "Contracts and torts", "Business regulations and policy", "International business and trade", "Accounting and finance", "Employment law", "Intellectual property law", "Taxation"],
    apply: afterSchool,
    outcomes: [
      "Demonstrate a sound understanding of legal and business fundamentals.",
      "Apply legal knowledge in resolving corporate and commercial disputes.",
      "Think critically to solve complex legal and business issues.",
      "Communicate legal arguments and business strategies effectively.",
      "Show professional ethics and leadership in multidisciplinary settings.",
      "Adapt to national and international legal environments.",
    ],
    careers: ["Corporate lawyer", "in-house counsel", "compliance officer", "legal consultant", "legal advisor", "legal analyst", "advocate", "public prosecutor", "family lawyer", "criminal lawyer", "fund manager", "financial analyst", "risk and compliance analyst", "legal executive"],
    faq: [
      { q: "What do I need to be eligible?", a: "Class 12 from a recognised board with a minimum of 60% marks. Admission is merit-based or through entrance tests." },
      { q: "Can I choose a specialisation?", a: "Yes. At the start of the fourth year you choose criminal law, corporate law, or information technology and intellectual property, and take eight papers in it." },
      { q: "What kind of internships are provided?", a: "Internships with law firms, corporate legal departments, NGOs and government bodies." },
      { q: "Can this degree help me enter the judiciary or civil services?", a: "Yes. The legal foundation supports preparation for Judicial Services and UPSC exams, especially in law, polity and ethics." },
      { q: "How does it differ from a traditional LL.B.?", a: "Unlike the 3-year LL.B., this integrated course combines legal education with business management, for a broader set of skills." },
    ],
    scheme: "programmes/SOE-Bachelor_in_business_administration.pdf", syllabus: "programmes/2025-2026/bba-llb-2025.docx",
  },
  "law-bachelor-of-laws-llb-hons": {
    degree: "LL.B. (Hons.)", name: "Bachelor of Laws (Honours)",
    overview: "Three years, open to graduates of any discipline: the qualifying degree for legal practice, joining theory with practical work.",
    length: "3 years, 6 semesters", fee: "₹80,000", year: "₹1,60,000",
    photo: courtroom, alt: "Students arguing a case in the School of Law’s moot court", focus: "centre",
    studyTitle: "From the Constitution to code",
    subjects: ["Constitutional law", "Administrative law", "Family law", "Jurisprudence", "Forensic science", "Offences against women and children", "Cyber laws", "Data protection and privacy", "Blockchain, AI and IoT"],
    apply: ["A bachelor’s degree in any discipline", "55% in aggregate", "English as one of the main subjects"],
    outcomes: [
      "Demonstrate a comprehensive understanding of Indian constitutional, civil, criminal and corporate laws.",
      "Apply critical thinking and legal reasoning to real-world legal problems.",
      "Conduct legal research and present the findings effectively.",
      "Understand and comply with ethical and professional standards in legal practice.",
      "Adapt to international and emerging legal domains.",
      "Engage in legal drafting, client counselling, advocacy and litigation.",
    ],
    careers: ["Advocate", "corporate lawyer", "criminal lawyer", "litigation lawyer", "legal advisor", "legal analyst", "judicial services", "law teacher", "legal journalist", "government services"],
    faq: [
      { q: "Who is eligible to apply?", a: "Any graduate, from any recognised university, with a minimum of 55% marks." },
      { q: "Is the programme recognised by the Bar Council of India?", a: "Yes. It strictly adheres to the guidelines and standards set by the BCI." },
      { q: "Can I practise law after completing this course?", a: "Yes. Graduates are eligible to register with the State Bar Council and appear for the All India Bar Examination (AIBE) to begin legal practice." },
      { q: "What can I do after the LL.B. (Hons.)?", a: "Become an advocate, judicial officer, legal consultant or legal advisor, go on to an LL.M. or Ph.D., or prepare for UPSC, judiciary or other competitive exams." },
      { q: "How is this different from a 5-year integrated programme?", a: "The 3-year LL.B. (Hons.) is for students who already hold a bachelor’s degree. The 5-year programmes are for students directly after Class 12." },
    ],
    scheme: "programmes/SOE-bachelor_in_law_llb.pdf", syllabus: "programmes/2025-2026/bachelor-of-laws-llb-hons.docx",
  },
  "law-llm-master-of-law": {
    degree: "LL.M.", name: "Master of Law",
    overview: "One year of advanced study for academia, research, legal practice, policy-making and the judicial services.",
    length: "1 year, 2 semesters", fee: "₹80,000", year: "₹1,60,000",
    photo: talk, alt: "Students, faculty and guests after an expert talk at the School of Law", focus: "centre",
    studyTitle: "A year to go deeper",
    subjects: ["Comparative public law", "Law and justice in a globalising world", "International criminal law", "Administration of criminal justice in India", "Data protection and data privacy", "Electronic commerce", "Telecommunication and media laws", "Law of cyber crimes and forensics", "International trade law"],
    apply: ["A degree in law, of 3 or 5 years", "55% in aggregate", "English as one of the main subjects"],
    outcomes: [
      "Demonstrate advanced legal reasoning and research in specialised domains.",
      "Critically analyse and apply complex legal principles in national and international contexts.",
      "Develop scholarly legal writing, publishable research papers and policy-oriented work.",
      "Engage with contemporary legal challenges through comparative and interdisciplinary lenses.",
      "Contribute to legal academia, the judiciary, legislative drafting or corporate legal teams.",
    ],
    careers: ["Judge", "civil judge", "public prosecutor", "advocate", "tax advocate", "corporate lawyer", "international lawyer", "legal advisor", "legal officer", "legal researcher", "law clerk", "guest faculty", "solicitor", "notary", "oath commissioner"],
    faq: [
      { q: "What are the eligibility criteria for the one-year LL.M.?", a: "Holders of an LL.B. (3-year or 5-year) from a recognised university, with the minimum qualifying percentage as per BCI norms." },
      { q: "Is it recognised by the Bar Council of India and the UGC?", a: "Yes. It follows the UGC guidelines for the one-year LL.M. and meets all BCI recognition standards." },
      { q: "Can I study part-time or by distance learning?", a: "No. This is a full-time, on-campus programme." },
      { q: "Are internships or court visits part of the curriculum?", a: "Yes. Internships, legal clinics and court observations are encouraged and supported." },
      { q: "What career opportunities follow?", a: "Academic careers, doctoral studies, and roles in the judiciary, corporate law firms, policy think tanks and government legal departments." },
    ],
    syllabus: "programmes/2025-2026/LL.M.OBE%202025.docx",
  },
  "law-phd-in-law": {
    degree: "Ph.D. in Law", name: "Doctor of Philosophy (Law)",
    overview: "In-depth, original research in the field of law you choose, with regular feedback from the faculty.",
    length: "3 to 6 years", fee: "₹75,000", year: "₹1,50,000",
    photo: judicial, alt: "A speaker at the lectern during a seminar at the School of Law", focus: "left",
    studyTitle: "Fields you can research",
    subjects: ["Conflict resolution", "Constitutional law", "Criminology", "Environmental law", "Financial law", "Human rights", "Intellectual property law", "International law", "Jurisprudence", "Maritime law", "Public international law", "Taxation law"],
    more: { title: "While you research", text: "Take part in ongoing research projects, get regular feedback from the faculty, and gain teaching experience." },
    apply: ["A master’s degree in law", "55% in aggregate, with UGC relaxations for reserved categories", "The university’s entrance test, or UGC-NET/JRF in law"],
    outcomes: [
      "Conduct original legal research that advances theory and practice.",
      "Critically analyse complex legal issues using interdisciplinary methods.",
      "Produce a doctoral thesis that contributes new knowledge to the field of law.",
      "Publish research findings in reputed national and international journals.",
      "Engage in academic life through teaching, seminars and conferences.",
      "Uphold the highest standards of research ethics and academic integrity.",
    ],
    careers: ["Legal researcher", "judicial services", "government legal services", "advocate", "corporate lawyer", "intellectual property lawyer", "legal advisor", "legal analyst", "legal journalist", "compliance officer"],
    faq: [
      { q: "Who is eligible to apply?", a: "Candidates with an LL.M. from a recognised university with at least 55% marks or equivalent. Relaxations apply for reserved categories as per UGC norms." },
      { q: "How long does it take?", a: "A minimum of 3 years, including coursework, and a maximum of 6 years, as per UGC regulations." },
      { q: "Is there an entrance exam?", a: "Yes. Candidates must qualify in the university’s entrance test or hold a valid UGC-NET/JRF qualification in law." },
      { q: "What areas can I specialise in?", a: "Popular research areas include constitutional, criminal, corporate, environmental, intellectual property and international law, and human rights." },
      { q: "Is there support for publishing research?", a: "Yes. Scholars are encouraged and supported to publish in peer-reviewed journals and present at conferences." },
    ],
    syllabus: "programmes/SYLLABUS-phd-in-law.pdf",
  },
};

/** sgtuniversity.ac.in/life-at-sgt/accommodation.html, read 28 Dec 2026. */
const hostel = { q: "Is there a hostel, or a bus from Delhi?", a: "Both. Men and women have separate, furnished hostels on campus with round-the-clock security, a mess and a gym; an air-conditioned room costs extra. University buses run from almost all areas of Delhi." };

/** The address of a programme's page: the live site's, without ".html". */
export const programmeUrl = (href: string) => href.replace(/\.html$/, "");

export const programmePages = programmes.filter((p) => pages[p.id]).map((p) => {
  const page = pages[p.id];
  return {
    ...page,
    ...curricula[p.id],
    faq: [...page.faq, hostel],
    id: p.id,
    short: page.degree.replace(" (Hons.)", ""),
    href: programmeUrl(p.href),
    slug: programmeUrl(p.href).split("/").pop()!,
    entry: programmeDetails[p.id].entry,
    documents: [
      { label: "Brochure (PDF)", href: live("/assets/brochures-2026/law-brochure.pdf") },
      { label: `Syllabus (${page.syllabus.endsWith("pdf") ? "PDF" : "Word"})`, href: law(page.syllabus) },
      ...(page.scheme ? [{ label: "Exam scheme, 2022 batch (PDF)", href: law(page.scheme) }] : []),
    ],
  };
});
