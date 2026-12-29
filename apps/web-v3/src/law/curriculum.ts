/**
 * What is studied, what it costs and how to get in, programme by programme.
 * Sources, all read 28 Dec 2026:
 * - Syllabus files "with effect from Year 2025", sgtuniversity.ac.in/law/programmes/2025-2026/.
 * - Scholarship Policy 2026-27, version 1.0, sgtuniversity.ac.in/about/docs/scholarship-policy-2026-27-I.pdf.
 * - Admission procedure, 2026-27, sgtuniversity.ac.in/admissions/admission-procedure.html.
 * - Ph.D. Regulations 2022 and First Amendment (2024), sgtuniversity.ac.in/research/phd.html.
 * - Law brochure 2026, page 11, for the seats.
 */
import type { ImageMetadata } from "astro";
import type { Photo } from "./cells";
import adr from "./media/mediation.jpg";
import ethics from "./media/cells/judicial-panel.jpg";
import drafting from "./media/study/bballb.jpg";
import moot from "./media/cells/moot-round.jpg";
import library from "./media/study/llm.jpg";
import office from "./media/cells/internship.jpg";
import seminar from "./media/cells/ipr-room.jpg";

export type Semester = { no: string; credits: number; hours: number; papers: string[]; /** Papers taken from the chosen specialisation. */ choice?: string };
export type Track = { name: string; papers: { semester: string; name: string }[] };
type Practice = { title: string; when?: string; text: string; photo: Photo; link?: { label: string; href: string } };
type Named = { term: string; text: string };

export type Curriculum = {
  facts: Named[];
  credits: number;
  /** Each year, as its semesters. */
  years?: Semester[][];
  codes?: boolean;
  tracks?: { title: string; intro: string; list: Track[] };
  practice?: { title: string; intro?: string; items: Practice[] };
  marks?: { intro: string; parts: { label: string; marks: number }[] };
  fees: { rows: Named[]; note: string };
  /** Set out in the Ph.D. regulations; the scholarship policy covers the other degrees. */
  concessions?: Named[];
  scholarship?: { by: string; slabs: { marks: string; waiver: string }[]; note: string; others: Named[] };
  steps: Named[];
  stages?: Named[];
};

const placement = { label: "Placement Cell", href: "/law/cells/internship-and-placement-cell" };
const clinics = ([a, b, c, d]: string[]): Curriculum["practice"] => ({
  title: "Four clinics, for credit",
  intro: "Practical papers count towards the degree like any other: 4 credits and 100 marks each.",
  items: [
    { title: "Settling disputes", when: a, text: "Negotiation, mediation, arbitration and online dispute resolution, with training on hypothetical problems.", photo: { src: adr, alt: "Students at a mediation table during a competition" }, link: { label: "The ADR Centre", href: "/law/cells/sdarc" } },
    { title: "Ethics and accounts", when: b, text: "The Bar Council’s code of conduct, contempt of court, and how a lawyer keeps a client’s accounts.", photo: { src: ethics, alt: "Speakers on a panel at the School of Law" } },
    { title: "Drafting", when: c, text: "Plaints, written statements, bail applications, writ petitions, wills and sale deeds, written as exercises.", photo: { src: drafting, alt: "Law students taking part in a class" } },
    { title: "Moot court and internship", when: d, text: "Court craft and a memorial, then time with a law firm, court, commission or NGO, recorded in a diary.", photo: { src: moot, alt: "A moot court round in progress" }, link: { label: "Moot Court Society", href: "/law/cells/moot-court-society" } },
  ],
});
const continuous: Curriculum["marks"] = {
  intro: "Every paper carries 100 marks, earned through the semester.",
  parts: [{ label: "Thematic assessment", marks: 40 }, { label: "Unit assessment", marks: 30 }, { label: "Experiential learning", marks: 20 }, { label: "Participation", marks: 10 }],
};

/** The eight electives of each specialisation, in the order they are taken. */
const electives: Record<string, string[]> = {
  "Criminal law": ["Administration of criminal justice", "Offences against women", "Forensic law", "Criminology, penology and victimology", "Offences against children and juvenile justice", "Socio-economic offences", "Comparative criminal procedure", "International criminal law"],
  "Corporate law": ["Mergers and acquisitions", "Insolvency and Bankruptcy Code", "Securities law", "Corporate governance", "International financial law", "International trade law", "International commercial arbitration", "International investment law"],
  "Information technology and intellectual property": ["Copyrights and trademarks", "Patents and drafting", "Plant variety, geographical indication and biodiversity", "Law relating to AI, IoT and blockchain", "Data protection and privacy", "Regulation of e-commerce and digital marketing", "IP litigation", "IP and IT in emerging technology"],
};
const taken = (semesters: string[]): Track[] => Object.entries(electives).map(([name, papers]) => ({ name, papers: papers.map((p, i) => ({ semester: semesters[i], name: p })) }));

/** From the third year the two five-year degrees share every law paper. */
const lawYears: Semester[][] = [
  [
    { no: "V", credits: 20, hours: 25, papers: ["Administrative law", "Law of evidence (BSA)", "Property law", "Civil Procedure Code and Limitation Act", "Family law II"] },
    { no: "VI", credits: 20, hours: 25, papers: ["Interpretation of statutes", "Alternative dispute resolution, clinic", "Public international law and human rights", "Corporate law", "Environmental law"] },
  ],
  [
    { no: "VII", credits: 24, hours: 30, papers: ["Intellectual property rights", "Labour law I", "Private international law", "Professional ethics and accounting, clinic"], choice: "2 papers from your specialisation" },
    { no: "VIII", credits: 24, hours: 30, papers: ["Principles of taxation law", "Labour law II", "Banking law and negotiable instruments", "Drafting, pleading and conveyancing, clinic"], choice: "2 papers from your specialisation" },
  ],
  [
    { no: "IX", credits: 20, hours: 25, papers: ["Insurance law", "Competition law", "Cyber laws"], choice: "2 papers from your specialisation" },
    { no: "X", credits: 20, hours: 28, papers: ["Media law", "Land and real estate laws", "Moot court and internship, clinic"], choice: "2 papers from your specialisation" },
  ],
];
const fiveYearTracks: Curriculum["tracks"] = {
  title: "Choose one of three specialisations",
  intro: "You choose at the start of the fourth year, then take two papers from it in each of the last four semesters.",
  list: taken(["VII", "VII", "VIII", "VIII", "IX", "IX", "X", "X"]),
};

const oneOnly = [
  { term: "50%", text: "National-level achievement in sport, music, dance, theatre or the arts" },
  { term: "35%", text: "One of two siblings studying at SGT" },
  { term: "25%", text: "State-level achievement in sport or the arts" },
  { term: "25%", text: "In each later year, for 75% marks, every paper passed first time and 80% attendance" },
  { term: "5%", text: "Women, and children of defence and paramilitary personnel" },
  { term: "5%", text: "Every year, for students from north-eastern, southern and specified hill states" },
];
const slabs = [{ marks: "90% and above", waiver: "100%" }, { marks: "80 to 89.99%", waiver: "50%" }, { marks: "70 to 79.99%", waiver: "25%" }];
const limits = "It applies to tuition only, seats are limited, and it is reviewed every semester.";
const class12 = (spread: string): Curriculum["scholarship"] => ({ by: "Your best four Class 12 subjects, English included, or CUET", slabs, note: `${spread} ${limits}`, others: oneOnly });
const fiveYears = "The waiver is a total spread over the course, not repeated every year. The policy gives the split for three- and four-year degrees only, so ask admissions how it falls over five.";

const steps: Named[] = [
  { term: "Register", text: "Choose the programme on the admission portal, fill in the form and pay the ₹1,500 registration fee. You can also do this at the admission cell on campus." },
  { term: "Interview", text: "A personal interview, over Zoom if you applied online or at the university if you applied in person." },
  { term: "Provisional admission", text: "If you are eligible, you get an offer. Pay the acceptance fee by the date in the offer letter." },
  { term: "Documents", text: "Bring original marksheets, degrees and certificates for verification. If your result is awaited you can still apply." },
];

const fiveYearFees: Curriculum["fees"] = {
  rows: [{ term: "A semester", text: "₹97,500" }, { term: "A year", text: "₹1,95,000" }, { term: "All five years", text: "₹9,75,000" }],
  note: "The five-year total is ten semesters at the current fee, before any scholarship. Hostel, transport, examination and registration charges are separate.",
};
const fiveYearFacts: Named[] = [{ term: "Seats", text: "120 a year" }, { term: "Credits", text: "231" }, { term: "Classes", text: "25 to 33 hours a week" }];

export const curricula: Record<string, Curriculum> = {
  "law-bachelor-of-arts-bachelor-of-laws-ballb-hons": {
    facts: fiveYearFacts, credits: 231, codes: true,
    years: [
      [
        { no: "I", credits: 25, hours: 30, papers: ["English I", "Political science I: thought and theory", "History I: an overview of Indian history", "Law of torts, motor vehicles and consumer protection", "Legal methods and research", "Multi-disciplinary course I", "Value-added course I"] },
        { no: "II", credits: 25, hours: 30, papers: ["English II", "Political science II: Indian government", "History II: legal and constitutional history", "Constitutional law I", "Law of contract I and Specific Relief Act", "Multi-disciplinary course II", "Value-added course II"] },
      ],
      [
        { no: "III", credits: 27, hours: 33, papers: ["Economics I", "Political science III: public policy", "Sociology I: an introduction", "Law of crimes I (BNS)", "Constitutional law II", "Law of contract II", "Multi-disciplinary course III"] },
        { no: "IV", credits: 26, hours: 32, papers: ["Economics II", "Political science IV: international relations", "Sociology II: sociology of India", "Law of crimes II (BNSS)", "Jurisprudence", "Family law I", "Value-added course III"] },
      ],
      ...lawYears,
    ],
    tracks: fiveYearTracks, practice: clinics(["Semester VI", "Semester VII", "Semester VIII", "Semester X"]), marks: continuous,
    fees: fiveYearFees, scholarship: class12(fiveYears), steps,
  },
  "law-bba-llb-hons": {
    facts: fiveYearFacts, credits: 231, codes: true,
    years: [
      [
        { no: "I", credits: 25, hours: 30, papers: ["English I", "Management practices and organisational behaviour", "Business environment and ethical practices", "Law of torts, motor vehicles and consumer protection", "Legal methods and research", "Multi-disciplinary course I", "Value-added course I"] },
        { no: "II", credits: 25, hours: 30, papers: ["English II", "Managerial economics", "Financial accounting", "Constitutional law I", "Law of contract I and Specific Relief Act", "Multi-disciplinary course II", "Value-added course II"] },
      ],
      [
        { no: "III", credits: 27, hours: 33, papers: ["Cost and management accounting", "Marketing management", "Innovation and entrepreneurial development", "Law of crimes I (BNS)", "Constitutional law II", "Law of contract II", "Multi-disciplinary course III"] },
        { no: "IV", credits: 26, hours: 32, papers: ["Financial management", "Human resource management", "Production and operations management", "Law of crimes II (BNSS)", "Jurisprudence", "Family law I", "Value-added course III"] },
      ],
      ...lawYears,
    ],
    tracks: fiveYearTracks, practice: clinics(["Semester VI", "Semester VII", "Semester VIII", "Semester X"]), marks: continuous,
    fees: fiveYearFees, scholarship: class12(fiveYears), steps,
  },
  "law-bachelor-of-laws-llb-hons": {
    facts: [{ term: "Seats", text: "120 a year" }, { term: "Credits", text: "152" }, { term: "Classes", text: "30 to 35 hours a week" }], credits: 152, codes: true,
    years: [
      [
        { no: "I", credits: 24, hours: 30, papers: ["Constitutional law I", "Law of contract I and Specific Relief Act", "Family law I", "Law of crimes I (BNS)", "Law of torts, motor vehicles and consumer protection", "Legal methods and research"] },
        { no: "II", credits: 24, hours: 30, papers: ["Constitutional law II", "Law of contract II", "Family law II", "Law of crimes II (BNSS)", "Environmental law", "Property law"] },
      ],
      [
        { no: "III", credits: 28, hours: 35, papers: ["Jurisprudence", "Civil Procedure Code and Limitation Act", "Law of evidence (BSA)", "Corporate law", "Intellectual property rights", "Alternative dispute resolution, clinic"], choice: "1 paper from your specialisation" },
        { no: "IV", credits: 28, hours: 35, papers: ["Administrative law", "Interpretation of statutes", "Labour law I", "Banking law and negotiable instruments", "Principles of taxation law", "Professional ethics and accounting, clinic"], choice: "1 paper from your specialisation" },
      ],
      [
        { no: "V", credits: 24, hours: 30, papers: ["Public international law and human rights", "Labour law II", "Drafting, pleading and conveyancing, clinic"], choice: "3 papers from your specialisation" },
        { no: "VI", credits: 24, hours: 33, papers: ["Land and real estate laws", "Private international law", "Moot court and internship, clinic"], choice: "3 papers from your specialisation" },
      ],
    ],
    tracks: { title: "Choose one of three specialisations", intro: "You choose in the third semester and take eight papers from it by the end of the degree.", list: taken(["III", "IV", "V", "V", "V", "VI", "VI", "VI"]) },
    practice: clinics(["Semester III", "Semester IV", "Semester V", "Semester VI"]), marks: continuous,
    fees: {
      rows: [{ term: "A semester", text: "₹80,000" }, { term: "A year", text: "₹1,60,000" }, { term: "All three years", text: "₹4,80,000" }],
      note: "The three-year total is six semesters at the current fee, before any scholarship. Hostel, transport, examination and registration charges are separate.",
    },
    scholarship: class12("The waiver is a total, spread over the course: in a three-year degree, half in the first year and a quarter in each of the next two. The policy goes by Class 12 marks for every undergraduate degree, so ask admissions if your bachelor’s marks count instead."), steps,
  },
  "law-llm-master-of-law": {
    facts: [{ term: "Specialisations", text: "Four" }, { term: "Credits", text: "24" }, { term: "Classes", text: "13 to 14 hours a week" }], credits: 24,
    years: [[
      { no: "I", credits: 13, hours: 13, papers: ["Research methods and legal writing", "Comparative public law", "Law and justice in a globalising world"], choice: "2 papers from your specialisation" },
      { no: "II", credits: 11, hours: 14, papers: ["Dissertation"], choice: "4 papers from your specialisation" },
    ]],
    tracks: {
      title: "Choose one of four specialisations", intro: "Two papers in the first semester and four in the second, with a dissertation.",
      list: Object.entries({
        "Criminal law": ["International criminal law", "Administration of criminal justice in India", "Police law and administration", "Criminology, penology and victimology", "Socio-economic offences", "Law of cyber crime and forensics"],
        "Corporate and commercial laws": ["Fundamentals of company law", "Competition law", "Corporate governance", "Insolvency and Bankruptcy Code, 2016", "Corporate taxation", "International trade law"],
        "Technology laws and data protection": ["Data protection and data privacy", "Electronic commerce", "Telecommunication and media laws", "Regulatory framework of the cyber world", "Artificial intelligence, IoT and emerging technologies", "Law of cyber crime and forensics"],
        "Intellectual property rights": ["General principles of intellectual property law", "Copyright and designs", "Patents and trade secrets", "Trademarks and geographical indications", "Plant varieties and farmers’ rights", "Biological diversity and traditional knowledge"],
      }).map(([name, papers]) => ({ name, papers: papers.map((p, i) => ({ semester: i < 2 ? "I" : "II", name: p })) })),
    },
    practice: {
      title: "Beyond the lectures",
      items: [
        { title: "A dissertation", when: "Semester II", text: "Original research on a subject you choose, for 3 credits and 100 marks, with a paper that can be published.", photo: { src: library, alt: "Students reading between the stacks of the law library" }, link: { label: "The Law Journal", href: "/law/journal" } },
        { title: "Internships and court visits", text: "Internships, legal clinics and court observation are encouraged and supported.", photo: { src: office, alt: "A visitor welcomed at the Internship and Placement Cell" }, link: placement },
        { title: "Seminars and conferences", text: "Presentations, conferences and events with lawyers, judges and researchers.", photo: { src: seminar, alt: "Law students along both sides of a long table at a seminar" }, link: { label: "Judges who have visited", href: "/law/legal-luminaries" } },
      ],
    },
    marks: { intro: "Every paper carries 100 marks. The dissertation is split evenly, 50 and 50.", parts: [{ label: "Internal assessment", marks: 60 }, { label: "End-semester examination", marks: 40 }] },
    fees: {
      rows: [{ term: "A semester", text: "₹80,000" }, { term: "The whole course", text: "₹1,60,000" }],
      note: "Before any scholarship. Hostel, transport, examination and registration charges are separate.",
    },
    scholarship: {
      by: "Your marks in the LL.B.", slabs, note: `In a one-year programme the whole waiver falls in that year. ${limits}`,
      others: [{ term: "+5%", text: "SGT’s own graduates, on top of the 50% and 25% waivers" }, { term: "20%", text: "SGT’s own graduates with 60 to 70%" }, ...oneOnly.filter((o) => !o.text.startsWith("In each later"))],
    },
    steps,
  },
  "law-phd-in-law": {
    facts: [{ term: "Admission", text: "Twice a year, July and December" }, { term: "Course work", text: "12 credits, in the first year" }, { term: "Entry", text: "Entrance test and interview" }], credits: 12,
    fees: {
      rows: [{ term: "A semester", text: "₹75,000" }, { term: "A year", text: "₹1,50,000" }],
      note: "Payable each semester until the thesis is submitted. At admission there is also ₹10,000 caution money, refundable, and a ₹2,500 alumni registration fee.",
    },
    concessions: [
      { term: "50%", text: "Teaching and other staff of SGT University" },
      { term: "25%", text: "Bachelor’s and master’s degrees both from SGT" },
      { term: "20%", text: "Master’s degree from SGT" },
    ],
    steps: [
      { term: "Apply", text: "Applications close on the second Saturday of July for one batch and of December for the other." },
      { term: "Entrance test", text: "70 multiple-choice questions, half on law and half on research methodology, a week after applications close. You need 50% to be called for interview. NET, JRF, SLET and M.Phil. holders are exempt: their earlier marks count instead." },
      { term: "Interview", text: "Present your research interest to the Research Advisory Committee. The test counts for 70% of the merit list and the interview for 30%." },
      { term: "Counselling", text: "Bring original marksheets, degrees and certificates, and a no-objection certificate if you are employed." },
    ],
    stages: [
      { term: "Course work", text: "At least one semester, 12 credits: research methodology and publication ethics, statistics and computing, and a subject paper. You need 55% to continue." },
      { term: "A plan and a supervisor", text: "Submit your research plan within a month of finishing. You can propose a supervisor, and the committee confirms one." },
      { term: "Research", text: "A progress report every six months, and training in teaching: you may be given 4 to 6 hours a week as a teaching or research assistant." },
      { term: "Pre-Ph.D. seminar", text: "Present the finished work to the committee, faculty and other scholars, and correct the thesis in the light of what they say." },
      { term: "Thesis and viva", text: "Your supervisor and at least two outside examiners read the thesis. You then defend it in public." },
      { term: "If you need longer", text: "The six-year limit can be extended by two years. Women, and scholars with a disability of over 40%, may take up to ten." },
    ],
  },
};
