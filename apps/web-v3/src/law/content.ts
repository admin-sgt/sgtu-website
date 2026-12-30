/**
 * School of Law homepage: the content that is richer than the shared school
 * model in data/schools/types.ts. Everything the model can hold (title, intro,
 * news, FAQs, contact, SEO) still comes from data/schools/law.ts or the CMS.
 *
 * Source: sgtuniversity.ac.in/law, its subpages, the 2026 prospectus
 * (/law/docs/Prospectus-new-1.pdf) and the LOKMANTRA brochure
 * (/law/docs/moot-court.pdf), read 28 Dec 2026. Facts are as published.
 */
import type { ImageMetadata } from "astro";
import { live } from "@/data/site";

import ballb from "./media/study/ballb.jpg";
import bballb from "./media/study/bballb.jpg";
import llb from "./media/study/llb.jpg";
import llm from "./media/study/llm.jpg";
import phd from "./media/study/phd.jpg";
import mootLectern from "./media/moot-lectern.jpg";
import trial from "./media/trial.jpg";
import mediation from "./media/mediation.jpg";
import legalAid from "./media/legal-aid.jpg";
import judicial from "./media/judicial.jpg";
import esg from "./media/centres/esg.jpg";
import constitution from "./media/centres/constitution.jpg";
import ipr from "./media/centres/ipr.jpg";
import forensic from "./media/centres/forensic.jpg";
import panchayat from "./media/centres/panchayat.jpg";
import adr from "./media/centres/adr.jpg";

export const law = (p: string) => live(`/law/${p}`);

const judgePhotos = import.meta.glob<{ default: ImageMetadata }>("./media/judges/*.jpg", { eager: true });
const judge = (file: string) => judgePhotos[`./media/judges/${file}.jpg`].default;
const boardPhotos = import.meta.glob<{ default: ImageMetadata }>("./media/board/*.jpg", { eager: true });
const portrait = (file: string) => boardPhotos[`./media/board/${file}.jpg`].default;

/** What the subheader lists: only the sections a visitor would look for by name. */
export const contents = [
  { id: "graduates", label: "Careers" },
  { id: "study", label: "Programmes" },
  { id: "bench", label: "The bench" },
  { id: "people", label: "Faculty" },
  { id: "centres", label: "Centres" },
  { id: "news", label: "News" },
  { id: "admission", label: "Admission" },
];

/** Side notes to the introduction. Prospectus 2026, "Excellence in every stat" and "Program details". */
export const notes = [
  { term: "Recognised by", text: "The Bar Council of India and the Government of Haryana" },
  { term: "Seats", text: "120 a year in each of the three LL.B. programmes" },
  { term: "Abroad", text: "A master’s programme in collaboration with Queen Mary University of London" },
  { term: "Library", text: "5,000+ books and e-books, with SCC Online, Lexis Nexis and J-Gate" },
];

/** Keyed by id in data/programmes.ts, which supplies the degree, name, duration and link. */
export type ProgrammeDetail = { entry: string; fee: string; eligibility: string; subjects: string[]; careers: string[]; photo: ImageMetadata; alt: string };
export const programmeDetails: Record<string, ProgrammeDetail> = {
  "law-bachelor-of-arts-bachelor-of-laws-ballb-hons": {
    entry: "After Class 12",
    fee: "₹97,500",
    eligibility: "Class 12 with 60% in aggregate, and English as a main subject.",
    subjects: ["Constitutional law", "Criminal law", "Contract law", "Economics", "Political science", "Sociology"],
    careers: ["Advocate", "Judicial services officer", "Civil services officer", "Law officer"],
    photo: ballb,
    alt: "Law students in class, seated along a row of desks",
  },
  "law-bba-llb-hons": {
    entry: "After Class 12",
    fee: "₹97,500",
    eligibility: "Class 12 with 60% in aggregate, and English as a main subject.",
    subjects: ["Corporate law", "Contracts and torts", "Accounting and finance", "Intellectual property", "Employment law", "Taxation"],
    careers: ["Corporate lawyer", "In-house counsel", "Compliance officer", "Legal consultant"],
    photo: bballb,
    alt: "Students raising their hands in a law class",
  },
  "law-bachelor-of-laws-llb-hons": {
    entry: "After any degree",
    fee: "₹80,000",
    eligibility: "A bachelor's degree in any subject with 55% in aggregate.",
    subjects: ["Constitutional law", "Jurisprudence", "Family law", "Administrative law", "Cyber laws", "Data protection and privacy"],
    careers: ["Litigation lawyer", "Criminal lawyer", "Judicial services", "Legal journalist"],
    photo: llb,
    alt: "A student raising her hand to answer in a lecture",
  },
  "law-llm-master-of-law": {
    entry: "After an LL.B.",
    fee: "₹80,000",
    eligibility: "A degree in law with 55% in aggregate.",
    subjects: ["Criminal law", "Corporate and commercial law", "Technology law and data protection", "Intellectual property rights"],
    careers: ["Judge", "Legal researcher", "Public prosecutor", "International lawyer"],
    photo: llm,
    alt: "Students reading between the stacks of the law library",
  },
  "law-phd-in-law": {
    entry: "After an LL.M.",
    fee: "₹75,000",
    eligibility: "A master's degree in law with 55%, and the university's entrance test or UGC-NET/JRF.",
    subjects: ["Constitutional law", "Human rights", "Environmental law", "International law", "Criminology", "Maritime law"],
    careers: ["Law teacher", "Legal researcher", "Government legal services"],
    photo: phd,
    alt: "Law students around a reading table in the library",
  },
};

/** Prospectus 2026, programme table, items 6 and 7. */
export const diplomas =
  "One-year diplomas and PG diplomas are also offered in alternative dispute resolution, criminology and forensic science, ESG, and intellectual property.";

/**
 * Positions in the courtroom photograph. `focus` is where the camera looks, as a
 * fraction of the photograph; `zoom` is on top of the size that fills the frame.
 */
export type Position = {
  id: string;
  place: string;
  title: string;
  text: string;
  facts: { term: string; text: string }[];
  link: { label: string; href: string };
  photo: ImageMetadata;
  alt: string;
  focus: { x: number; y: number; zoom: number };
  side: "left" | "right";
};
export const positions: Position[] = [
  {
    id: "moot",
    place: "At the lectern",
    title: "Moot court",
    text: "The Moot Court Society trains first-time mooters, then sends them out to compete. In 2024 the school’s first international moot drew 56 teams from India and abroad. LOKMANTRA, its flagship, reached a tenth edition in 2026.",
    facts: [
      { term: "Winners", text: "B.L. Purohit Memorial National Moot Court Competition, 2025" },
      { term: "Runners-up", text: "DGIM National Moot Court Competition, 2025" },
      { term: "Best memorial", text: "Lex Judicium National Moot Court Competition, 2026" },
    ],
    link: { label: "The Moot Court Society", href: "/law/cells/moot-court-society" },
    photo: mootLectern,
    alt: "A student speaking from the respondent’s lectern in the school’s moot court",
    focus: { x: 0.87, y: 0.32, zoom: 1.75 },
    side: "left",
  },
  {
    id: "trial",
    place: "Across the floor",
    title: "Trial advocacy",
    text: "In the SGTU–Ranka International Trial Advocacy Competition, teams run a case from opening statement to verdict. More than 50 teams, some from overseas, came to campus for the third edition from 13 to 15 March 2026.",
    facts: [
      { term: "On the dais", text: "Justice J.K. Maheshwari of the Supreme Court of India, at the inaugural session" },
      { term: "With", text: "Ranka Public Charitable Trust, Jaipur" },
    ],
    link: { label: "The competition", href: "/law/trial-advocacy" },
    photo: trial,
    alt: "A student counsel addressing the judges at a trial advocacy final",
    focus: { x: 0.16, y: 0.34, zoom: 1.75 },
    side: "right",
  },
  {
    id: "mediation",
    place: "At the table",
    title: "Mediation",
    text: "Some disputes are better settled than fought. The SGT University ADR Centre trains students in mediation, negotiation, arbitration and client counselling, and hosts the Dr. Lalit Bhasin International Mediation Competition. The second edition is scheduled for 2027.",
    facts: [
      { term: "Partners", text: "Indian Mediation Federation, Society of Indian Law Firms, and EYR Center for Legal Studies, Indonesia" },
      { term: "Research", text: "A study of mediation’s hundred-year evolution, in India and abroad" },
    ],
    link: { label: "The ADR Centre", href: "/law/cells/sdarc" },
    photo: mediation,
    alt: "Students seated as responding party and mediator in a mediation round",
    focus: { x: 0.56, y: 0.7, zoom: 1.6 },
    side: "left",
  },
  {
    id: "legal-aid",
    place: "In the gallery",
    title: "Legal aid",
    text: "A court belongs to the public. At the Legal Aid Cell a lawyer from the District Legal Services Authority visits every week to deal with grievances, and students take legal awareness to people who may never have met an advocate.",
    facts: [
      { term: "On campus", text: "Its own office and a dedicated phone line, open to people outside the university" },
      { term: "In schools", text: "Student-led sessions on the POCSO Act, 2012" },
    ],
    link: { label: "The Legal Aid Cell", href: "/law/cells/legal-aid-cell" },
    photo: legalAid,
    alt: "Law students speaking with women at a legal aid outreach meeting",
    focus: { x: 0.53, y: 0.33, zoom: 1.7 },
    side: "right",
  },
  {
    id: "judiciary",
    place: "On the bench",
    title: "Judicial services",
    text: "The Centre for Judicial Services coaches students for the states’ judicial examinations over twelve months, alongside their degree.",
    facts: [
      { term: "Entry", text: "An objective test, a subjective test and an interview" },
      { term: "Every week", text: "An MCQ test, with essay answer practice for the mains" },
      { term: "Open to", text: "B.A. LL.B., BBA LL.B., LL.B. and LL.M. students of the school" },
    ],
    link: { label: "The Centre for Judicial Services", href: "/law/cells/centre-for-judicial-services" },
    photo: judicial,
    alt: "A student speaking at a Centre for Judicial Services session",
    focus: { x: 0.5, y: 0.5, zoom: 1 },
    side: "left",
  },
];

/** law/justice-rajesh-bindal.html */
export const honorary = {
  linkLabel: "Career and work",
  text: "Justice Rajesh Bindal, a former judge of the Supreme Court of India, is Honorary Professor at the School of Law. He brings four decades at the Bar and on the Bench to discussions of constitutional interpretation, judicial reasoning, electronic evidence and dispute resolution.",
  href: "/law/justice-rajesh-bindal",
  career: [
    { year: "1985", text: "Begins practice before the Punjab and Haryana High Court" },
    { year: "2006", text: "Judge, Punjab and Haryana High Court" },
    { year: "2021", text: "Chief Justice, Allahabad High Court" },
    { year: "2023", text: "Judge, Supreme Court of India" },
    { year: "2026", text: "Retires from the Supreme Court" },
  ],
};

/** law/legal-luminaries.html. Offices as listed there; Justice Bindal's updated from his own page. */
export const luminaries = [
  {
    court: "Supreme Court of India",
    judges: [
      { name: "D.Y. Chandrachud", office: "Former Chief Justice of India", photo: judge("chandrachud") },
      { name: "Deepak Mishra", office: "Former Chief Justice of India", photo: judge("misra") },
      { name: "Rajesh Bindal", office: "Former Judge", photo: judge("bindal") },
      { name: "J.K. Maheshwari", office: "Former Judge", photo: judge("maheshwari") },
      { name: "Pankaj Mithal", office: "Former Judge", photo: judge("mittal") },
      { name: "Kurian Joseph", office: "Former Judge", photo: judge("joseph") },
      { name: "Adarsh Kumar Goel", office: "Former Judge", photo: judge("goel") },
      { name: "Swatanter Kumar", office: "Former Judge; former Chairperson, NGT", photo: judge("kumar") },
      { name: "Ajay Rastogi", office: "Former Judge", photo: judge("rastogi") },
      { name: "Navin Sinha", office: "Former Judge", photo: judge("sinha") },
      { name: "Hemant Gupta", office: "Chairperson, New Delhi International Arbitration Centre", photo: judge("gupta") },
    ],
  },
  {
    court: "High Courts",
    judges: [
      { name: "Govind Mathur", office: "Former Chief Justice, Allahabad", photo: judge("mathur") },
      { name: "C. Hari Shankar", office: "Delhi", photo: judge("shankar") },
      { name: "Rekha Palli", office: "Delhi", photo: judge("palli") },
      { name: "Chandra Dhari Singh", office: "Delhi", photo: judge("singh") },
      { name: "Anup Jairam Bhambhani", office: "Delhi", photo: judge("bhambhani") },
      { name: "Neena Bansal Krishna", office: "Delhi", photo: judge("krishna") },
      { name: "Saurabh Banerjee", office: "Delhi", photo: judge("banerjee") },
      { name: "Shalinder Kaur", office: "Delhi", photo: judge("kaur") },
      { name: "Tejas Karia", office: "Delhi", photo: judge("karia") },
      { name: "J.K. Ranka", office: "Former Judge, Rajasthan", photo: judge("ranka") },
    ],
  },
];

/** The dean's words, verbatim from her message in the 2026 prospectus. */
export const dean = {
  name: "Prof. (Dr.) Richa Chaudhary",
  role: "Dean, School of Law",
  quote: "True legal education lies in understanding the human impact of the law and using it as a tool to promote fairness, equality, and social transformation.",
  href: "/law/meet-the-dean",
};

/** The advisory boards, a page each (parts/BoardPage.astro). law/index.html gives every member a photograph, a post and at most a line. */
export type Adviser = { name: string; note: string; photo: ImageMetadata; text?: string; link?: { label: string; href: string } };
export type Board = { title: string; href: string; lede: string; members: Adviser[] };
export const boards: Board[] = [
  {
    title: "Academic Advisory Board",
    href: "/law/academic-advisory-board",
    lede: "Vice chancellors, professors and a leader of the Bar who advise the school on what it teaches.",
    members: [
      { name: "Prof. Upendra Baxi", note: "Emeritus Professor of Law, University of Warwick", photo: portrait("baxi"), text: "A globally respected legal scholar. Spoke in the school’s constitutional law lecture series in 2025.", link: { label: "The lecture series", href: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr" } },
      { name: "Prof. R. Venkata Rao", note: "Vice Chancellor, IIULER; former Vice Chancellor, NLSIU Bengaluru", photo: portrait("venkata-rao"), text: "A distinguished academician with 45+ years of experience in legal education. Spoke in the school’s constitutional law lecture series in 2024.", link: { label: "The lecture series", href: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr" } },
      { name: "Dr. Lalit Bhasin", note: "President, Society of Indian Law Firms", photo: portrait("bhasin"), text: "A veteran legal professional with 60+ years of experience. The school’s international mediation competition carries this name.", link: { label: "The competition", href: "/law/cells/sdarc" } },
      { name: "Prof. T.V. Subba Rao", note: "Professor Emeritus", photo: portrait("subba-rao"), text: "Specialises in constitutional and human rights law. Spoke in the school’s lecture series in 2024 and 2025.", link: { label: "The lecture series", href: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr" } },
      { name: "Prof. V. Vijayakumar", note: "Former Vice Chancellor, NLIU Bhopal", photo: portrait("vijayakumar"), text: "Also a former Vice Chancellor of Dr. Ambedkar Law University. Spoke in the school’s constitutional law lecture series in 2025.", link: { label: "The lecture series", href: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr" } },
    ],
  },
  {
    title: "Industrial Advisory Board",
    href: "/law/industrial-advisory-board",
    lede: "Advocates, law firm partners and founders who keep the school close to the profession.",
    members: [
      { name: "Kumar Mukesh", note: "Hon. Secretary, Bar Council of Delhi", photo: portrait("mukesh") },
      { name: "Sudhir Mishra", note: "Founder and Managing Partner, Trust Legal", photo: portrait("mishra"), text: "Door Tenant at No5 Barristers’ Chambers, UK. Namesake of the school’s centre for ESG and environmental law.", link: { label: "Visit the centre", href: "/law/smcec" } },
      { name: "Rahul Gupta", note: "Rahul Gupta & Associates", photo: portrait("rahul-gupta"), text: "Founder of the firm, advocates and legal advisors." },
      { name: "Rani Patel", note: "President and Founder, Aarohan", photo: portrait("patel") },
      { name: "Gauhar Mirza", note: "Saraf and Partners", photo: portrait("mirza") },
      { name: "Sachin Kapoor", note: "Co-founder, Trumsy", photo: portrait("kapoor") },
      { name: "Annshu Davar", note: "Advocate, Supreme Court of India", photo: portrait("davar") },
      { name: "Anuj Kumar", note: "Founder, Legal Desire Media", photo: portrait("kumar"), text: "Editor-in-Chief of the Fashion Law Journal." },
      { name: "Abhishek Gupta", note: "S.G. & Associates", photo: portrait("abhishek-gupta"), text: "Formerly at Luthra & Luthra Law Offices." },
      { name: "Smrithi Francis Earayil", note: "Advocacy practitioner, Scotland", photo: portrait("earayil"), link: { label: "Full profile", href: "/law/professors/smiriti-francis" } },
      { name: "Abhinav Mishra", note: "Panel Counsel, Government of India", photo: portrait("abhinav-mishra") },
    ],
  },
];

/** Bound volumes on the shelf. `binding` picks the cover cloth in Shelf.astro. */
export type Volume = { id: string; spine: string; title: string; text: string; binding: "calf" | "leather" | "ledger" | "cloth" | "black"; photo?: ImageMetadata; alt?: string; link: { label: string; href: string } };
export const volumes: Volume[] = [
  {
    id: "constitution",
    spine: "The Constitution",
    title: "Centre for Constitutional Governance and Human Rights",
    text: "Home of The Living Constitution, a digital museum of the Constitution of India launched on 22 April 2026 with the Advanced Study Institute of Asia, holding Parliamentary debates and National Archives sources. The centre also runs an annual lecture series on constitutional law.",
    binding: "leather",
    photo: constitution,
    alt: "SGT University’s Chancellor with Najeeb Jung at the launch of The Living Constitution",
    link: { label: "Visit the centre", href: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr" },
  },
  {
    id: "climate",
    spine: "ESG & Climate",
    title: "Sudhir Mishra Centre for ESG, Environmental Law and Climate Change",
    text: "Set up in 2025 with the law firm Trust Legal, for research, policy advocacy and public outreach on environmental law. Green Justice, the school’s international moot on environmental law, runs under its aegis.",
    binding: "ledger",
    photo: esg,
    alt: "Sudhir Mishra and Dean Richa Chaudhary holding the signed agreement for the centre",
    link: { label: "Visit the centre", href: "/law/smcec" },
  },
  {
    id: "ipr",
    spine: "Intellectual Property",
    title: "Centre for Intellectual Property Rights Studies",
    text: "Patents, copyright, trademarks and the questions AI puts to all three. The centre teaches, publishes and advises inventors, artists and entrepreneurs on protecting their work.",
    binding: "calf",
    photo: ipr,
    alt: "Speakers at an intellectual property session run by the centre",
    link: { label: "Visit the centre", href: "/law/cells/ciprsc" },
  },
  {
    id: "forensic",
    spine: "Forensic Science",
    title: "Centre for Criminal Investigation and Forensic Science",
    text: "Crime-scene exercises on campus, with training in the chain of custody and the cross-examination of expert witnesses. Offers a one-year PG Diploma in Criminology and Forensic Science.",
    binding: "black",
    photo: forensic,
    alt: "Students at a mock crime scene behind police tape on the campus lawn",
    link: { label: "Visit the centre", href: "/law/cells/centre-for-criminal-investigation-forensic-science" },
  },
  {
    id: "panchayat",
    spine: "Panchayati Raj",
    title: "Centre for Panchayati Raj",
    text: "Local self-government, from the constitutional form of the panchayat to how it works in practice. Set up in August 2024, it runs seminars, workshops and classes for other faculties too.",
    binding: "calf",
    photo: panchayat,
    alt: "Guests at the Centre for Panchayati Raj orientation seminar in September 2024",
    link: { label: "Visit the centre", href: "/law/cells/centre-for-panchayti-raj" },
  },
  {
    id: "sports",
    spine: "Sports Law",
    title: "Centre for Sports Law and Athlete Welfare",
    text: "The school’s newest centre, established in 2026, covers sports governance, anti-doping, integrity and safe sport. It runs an online certificate course on dispute resolution in sports law.",
    binding: "cloth",
    link: { label: "Visit the centre", href: "/law/cells/centre-for-sports-law-and-athlete-welfare" },
  },
  {
    id: "adr",
    spine: "Dispute Resolution",
    title: "SGT University Alternative Dispute Resolution Centre",
    text: "Workshops, competitions and research in mediation, arbitration and online dispute resolution, with short certificate courses open to students and professionals.",
    binding: "leather",
    photo: adr,
    alt: "Faculty and guests holding signed agreements in a university meeting room",
    link: { label: "Visit the centre", href: "/law/cells/sdarc" },
  },
  {
    id: "journal",
    spine: "SGTU Law Journal",
    title: "SGTU Law Journal",
    text: "The school’s own journal. The 2024 and 2025 volumes are free to read online.",
    binding: "ledger",
    link: { label: "Read the journal", href: "/law/journal" },
  },
];

/** Agreements listed in the 2026 prospectus. */
export const partners = [
  "UK-India Legal Partnership",
  "IIULER, Goa",
  "NUSRL, Ranchi",
  "Indian Mediation Federation",
  "Trust Legal",
  "Ranka Public Charitable Trust, Jaipur",
];

/** Five of the career pathways on the programme pages; the rest are under each programme in Study. */
export const pathways = ["an advocate", "a corporate lawyer", "a public prosecutor", "a judicial services officer", "a legal journalist"];

/** From the alumni testimonials on law/index.html, one whole sentence. */
export const voice = { quote: "In addition to classroom teaching, the university emphasizes practical skills.", name: "Chailsi Singh" };
