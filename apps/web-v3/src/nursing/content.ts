/**
 * What the school's home page and its inner pages both say, kept once. Texts and photographs are the
 * school's own, from sgtuniversity.ac.in/nursing (read 29 to 31 Dec 2026).
 */
import { session } from "@/data/admission-open";
import { own } from "./pages";

type Img = { default: ImageMetadata };
const glob = (files: Record<string, Img>) => (name: string) => {
  const hit = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!hit) throw new Error(`nursing: missing image ${name}`);
  return hit[1].default;
};
export const photo = glob(import.meta.glob<Img>("../media/nursing/photos/*", { eager: true }));
export const facultyPhoto = glob(import.meta.glob<Img>("../media/nursing/faculty/*", { eager: true }));
export const placedPhoto = glob(import.meta.glob<Img>("../media/nursing/placed/*", { eager: true }));

export const mark = glob(import.meta.glob<Img>("../media/nursing/marks/*", { eager: true }));
export const hireLogo = glob(import.meta.glob<Img>("../media/nursing/recruiters/*", { eager: true }));

/* A photograph keeps its own shape: its ratio, to the nearest 0.05, picks a class. Rows of prints then share one height and nobody is cropped out. */
export const shape = (p: ImageMetadata) => `ns-r${Math.round((p.width / p.height) * 20) * 5}`;
export const sessionLabel = session.replace("-", "–");

/** A page of the official section, by its path there, as our own address. */
export const ns = (path: string) => own(`/nursing/${path}`);

/* About, from the school's home page. */
export const intro = "Formerly Dashmesh College of Nursing, the school prepares highly competent nursing professionals with ethical values to meet global standards.";
export const vision = "To be a globally recognized center of excellence in nursing education, research, and practice, committed to advancing health care and nurturing compassionate, competent, and ethical nursing professionals.";
export const mission = "To educate, empower, and inspire future nursing professionals through innovative, evidence-based academic programs and hands-on clinical training. By fostering a dynamic learning environment that integrates theory with practice, we aim to develop leaders in nursing who are equipped to deliver high-quality, patient-centered care across diverse healthcare settings.";
export const apart = [
  "Clinical training in the university's own NABH and NABL accredited hospital",
  "Labs for foundation, obstetrics, paediatrics, community health, nutrition and computer science",
  "Learning built on teamwork, creativity and critical thinking",
  "Teachers recognised with national and state awards"
];
/** nrsc.sgtuniversity.ac.in */
export const nrsc = "The centre opened in October 2018 on the fourth floor of C Block. It covers 13,500 sq ft, with rooms for basic, paediatric, OT, critical and emergency care. It is also an International Training Centre of the American Heart Association.";
export const deanQuote = "Nursing is a profession that requires dedication, compassion and a commitment to lifelong learning.";

/* Programmes: from sgtuniversity.ac.in/nursing/programmes/ and each programme page. */
export type Prog = { id: string; level: string; name: string; sub?: string; duration: string; perYear: string; perSem?: string; sems?: number; after: string; note?: string; eligibility: string[]; careers: string[]; page: string; photo: ImageMetadata; alt: string };
export const progs: Prog[] = [
  {
    // the 2024-25 fees PDF says 2.25 L a year and 60% in PCBE; the programme page (used) says ₹1,62,500 a semester and 45%
    id: "bsc", after: "10+2 with Biology", sems: 8, level: "Undergraduate", name: "B.Sc. Nursing (Basic)", duration: "4 years, 8 semesters", perYear: "₹3,25,000", perSem: "₹1,62,500",
    eligibility: ["17 years or more on 31 December of the year of admission", "10+2 with Physics, Chemistry, Biology and English, 45% aggregate", "Admission on merit in NCETSGTU, the university's nursing entrance test"],
    careers: ["Staff Nurse", "ICU / OT Nurse", "Community Health Nurse", "Nursing Officer, government services"],
    page: "programmes/bsc-in-nursing-basic.html", photo: photo("dept-child-health-3.jpg"), alt: "A teacher showing three students how to weigh a newborn, on a baby manikin",
  },
  {
    id: "pbbsc", after: "GNM diploma", sems: 4, level: "Undergraduate", name: "B.Sc. (Post Basic Nursing)", duration: "2 years, 4 semesters", perYear: "₹1,50,000", perSem: "₹75,000",
    note: "Up to 100% merit scholarships on tuition, based on the diploma",
    eligibility: ["Diploma in General Nursing and Midwifery", "Registered as R.N.R.M. with the State Nurses Registration Council", "English as one of the main subjects"],
    careers: ["Senior Nurse", "Ward Supervisor", "Infection Control Nurse", "Clinical Instructor"],
    page: "programmes/bsc-in-post-basic-nursing.html", photo: photo("prog-post-basic.jpg"), alt: "Post Basic B.Sc. Nursing students around a newborn manikin",
  },
  {
    id: "npcc", after: "B.Sc. and a year of work", sems: 4, level: "Postgraduate", name: "M.Sc. Nursing (NPCC)", sub: "Nurse Practitioner in Critical Care", duration: "2 years, 4 semesters", perYear: "₹2,25,000", perSem: "₹1,12,500",
    eligibility: ["B.Sc. or P.B.B.Sc. Nursing from an INC-recognised institution", "At least one year of clinical experience, preferably in critical care", "55% aggregate"],
    careers: ["Nurse Practitioner, Critical Care", "Clinical Nurse Specialist", "Critical Care Educator", "Emergency / Trauma Nurse"],
    page: "programmes/msc-npcc-nurse-practitioner-in-critical-care.html", photo: photo("nrsc-cover.jpg"), alt: "Nursing students around a critical-care bed in the simulation centre",
  },
  {
    // fees by specialisation, ₹1,50,000 (Community Health) to ₹2,00,000 (OBG, Medical-Surgical)
    id: "msc", after: "B.Sc. and a year of work", sems: 4, level: "Postgraduate", name: "M.Sc. Nursing", sub: "Five specialisations", duration: "2 years, 4 semesters", perYear: "₹1,50,000 – ₹2,00,000",
    note: "OBG, Child Health, Mental Health, Medical-Surgical and Community Health Nursing",
    eligibility: ["Registered Nurse and Registered Midwife", "B.Sc. Nursing or Post Basic B.Sc. Nursing, 55% aggregate", "One year of work experience after the degree"],
    careers: ["Nurse Practitioner", "Nurse Educator", "Nurse Researcher", "Nursing Superintendent"],
    page: "programmes/msc-nursing.html", photo: photo("dept-child-health-2.jpg"), alt: "Child Health Nursing students practising care on a baby manikin",
  },
  {
    id: "phd", after: "M.Sc. Nursing", level: "Doctoral", name: "Ph.D. (Nursing)", duration: "As per UGC norms", perYear: "₹1,50,000", perSem: "₹75,000",
    note: "Up to 100% merit scholarships; part-time research schedules possible",
    eligibility: ["M.Sc. (Nursing) degree", "55% aggregate", "English as one of the main subjects"],
    careers: ["Professor of Nursing", "Nurse Researcher", "Director of Nursing", "Chief Nursing Officer"],
    page: "programmes/phd-in-nursing.html", photo: photo("prog-phd.jpg"), alt: "Nursing scholars at work in the simulation centre",
  },
];

/* Hospitals: the affiliated-hospital page. Tulasi Healthcare has no photo there and is named in text only. */
export const gates = [
  { sign: "SGT Hospital", name: "SGT Hospital, on campus", note: "870+ beds, 61 of them for critical care. NABH and NABL accredited, and the main training hospital for our students.", photo: photo("sgt-hospital.jpg"), alt: "A nursing student examining an ear with an otoscope, hospital beds behind" },
  { sign: "Medanta – The Medicity", name: "Medanta – The Medicity", note: "MoU partner. Held a campus placement drive in June 2025.", photo: photo("medanta.jpg"), alt: "Nursing students in front of Medanta – The Medicity" },
  { sign: "Fortis Memorial", name: "Fortis Memorial Research Institute", note: "Fortis Memorial Research Institute, MoU partner. Campus placement drive in July 2025.", photo: photo("fortis.jpg"), alt: "Nursing students outside Fortis Memorial Research Institute" },
  { sign: "Max Hospital", name: "Max Hospital, Gurugram", note: "Gurugram. MoU signed in March 2025.", photo: photo("max.jpg"), alt: "Nursing students outside Max Hospital, Gurugram" },
  { sign: "Civil Hospital", name: "Civil Hospital, Gurugram", note: "Gurugram. Run by the Government of Haryana.", photo: photo("civil-hospital.jpg"), alt: "Nursing students in white coats at Civil Hospital, Gurugram" },
  { sign: "Cloudnine", name: "Cloudnine Hospitals", note: "Maternal and newborn care.", photo: photo("cloudnine.jpg"), alt: "A training session for nursing students in a classroom" },
  { sign: "Vidyasagar Institute", name: "Vidyasagar Institute of Mental Health", note: "Institute of Mental Health, Amritsar. Psychiatric care.", photo: photo("amritsar.jpg"), alt: "Nursing students and teachers gathered for a group photograph" },
];

export const centres = ["CHC and PHC Farukhnagar", "PHC Garhi, Daultabad and Wazirabad", "PHC Gurgaon village"];

/* Departments, from the five department pages. Heads as the faculty list names them; it names none for the other two. */
export const departments = [
  { name: "Medical Surgical Nursing", disc: "medical.jpg", photo: photo("dept-medical-surgical.jpg"), alt: "Students preparing a bedside procedure on a manikin", head: "Prof. (Dr.) Pawan Kumar", text: "Classroom knowledge and clinical practice in tandem, with the skills lab, the simulation lab and evidence-based practice.", points: ["Nursing care in the acute, sub-acute and chronic phases of illness", "Rehabilitation at each stage of illness"], page: "departments/medical-surgical-nursing.html" },
  { name: "Community Health Nursing", disc: "community.jpg", photo: photo("dept-community.jpg"), alt: "A teacher and students unpacking a community health bag", text: "Promotive, preventive, curative and rehabilitative care for people, families and communities.", points: ["Screening for tuberculosis, cancer cervix, hypertension and diabetes", "Health education for all age groups, and periodic surveys"], page: "departments/community-health-nursing.html" },
  { name: "Child Health Nursing", disc: "child.jpg", photo: photo("dept-child-health-3.jpg"), alt: "A teacher showing three students how to weigh a newborn, on a baby manikin", head: "Dr. Khushbu", text: "Children's growth and development, and how their care differs from the care of adults.", points: ["An air-conditioned lab with models, manikins and instruments", "Prepares nurses for neonatal and paediatric intensive care"], page: "departments/pediatric-child-health-nursing.html" },
  { name: "Obstetric and Gynaecological Nursing", disc: "obg.jpg", photo: photo("dept-obg.jpg"), alt: "A teacher explaining a model of the pelvis to three students", head: "Ms. Deepak", text: "Evidence-based, women-centric care across obstetric and gynaecological settings.", points: ["Simulation in a realistic, risk-free environment", "Research for maternal and child health"], page: "departments/obstetric-and-gynecological-nursing.html" },
  { name: "Mental Health Nursing", disc: "mental.jpg", photo: photo("dept-mental-session.jpg"), alt: "Nursing students laughing and waving during a session in the auditorium", text: "Psychiatric nursing, from the biological foundation of mental disease to services in the hospital and the community.", points: ["Legal and ethical principles in psychiatric nursing", "Research studies, workshops and conferences"], page: "departments/psychiatric-mental-health-nursing.html" },
];
export const discPhoto = glob(import.meta.glob<Img>("../media/nursing/depts/*", { eager: true }));

/* Dean: meet-the-dean.html and the home-page message. */
export const deanBooks = ["Community Health Nursing – II, for GNM students", "MLHP Log Book, for B.Sc. and Post Basic B.Sc. Nursing", "Clinical/Practical Record for the B.Sc. Nursing programme"];

/* Faculty: the 61 people on sgtuniversity.ac.in/nursing/about.html, in the site's order. The dean is shown in his own section. */
export const facultyRows: [string, string, string][] = [
  ["prof-dr-pawan-kumar", "Prof. (Dr.) Pawan Kumar", "Professor & HOD, Medical Surgical Nursing"],
  ["dr-sarika-yadav", "Dr. Sarika Yadav", "Professor & Associate Dean"],
  ["mrs-deepak", "Ms. Deepak", "Professor & HOD, OBG Nursing"],
  ["dr-gopal-singh-charan", "Dr. Gopal Singh Charan", "Professor & Associate Dean (Research)"],
  ["dr-khushbu", "Dr. Khushbu", "Associate Professor & HOD, Child Health Nursing"],
  ["ms-s-jasmin-debora", "Dr. Jasmin Debora", "Professor"],
  ["mrs-anu-grover", "Ms. Anu Grover", "Associate Professor"],
  ["ms-usha-yadav", "Ms. Usha Yadav", "Associate Professor & Simulation Lab Training Officer"],
  ["ms-kul-pooja", "Ms. Kul Pooja", "Associate Professor"],
  ["ms-amandeep-kaur", "Ms. Amandeep Kaur", "Associate Professor"],
  ["ms-rajwant-kaur", "Ms. Rajwant Kaur", "Associate Professor"],
  ["mrs-poonam-ahlawat", "Ms. Poonam Ahlawat", "Associate Professor"],
  ["ms-rachna", "Ms. Rachna Tanwar", "Associate Professor"],
  ["mrs-nutan-kumari", "Dr. Nutan Kumari", "Associate Professor"],
  ["dr-shalu", "Dr. Shalu", "Assistant Professor"],
  ["mrs-varsha", "Ms. Varsha", "Assistant Professor"],
  ["mrs-ritu-yadav", "Ms. Ritu Yadav", "Assistant Professor"],
  ["ms-jyoti", "Ms. Jyoti", "Assistant Professor"],
  ["ms-pooja-singh", "Ms. Pooja Singh", "Assistant Professor"],
  ["ms-gyan-jyoti", "Ms. Gyan Jyoti", "Assistant Professor"],
  ["ms-veena-s-chaudhary", "Ms. Veena S. Chaudhary", "Assistant Professor"],
  ["mr-subjot-balan-namath", "Mr. Subjot Balan Namath", "Assistant Professor"],
  ["ms-ruchika-singh", "Ms. Ruchika Singh", "Assistant Professor"],
  ["ms-banapriya-sahoo", "Ms. Banapriya Sahoo", "Assistant Professor"],
  ["mr-naveen", "Mr. Naveen", "Assistant Professor"],
  ["ms-km-sonam", "Ms. KM Sonam", "Assistant Professor"],
  ["ms-khiumajuliu-abonmai", "Ms. Khiumajuliu Abonmai", "Assistant Professor"],
  ["ms-nicky-tyag", "Ms. Nicky Tyagi", "Assistant Professor"],
  ["ms-nitika-thakur", "Ms. Nitika Thakur", "Assistant Professor"],
  ["ms-sapna-yadav", "Ms. Sapna Yadav", "Assistant Professor"],
  ["ms-manidipa-sarkar", "Ms. Manidipa Sarkar", "Assistant Professor"],
  ["ms-simpi-raheja", "Ms. Simpi Raheja", "Assistant Professor"],
  ["ms-shelly-chabungbam", "Ms. Shelly Chabungbam", "Assistant Professor"],
  ["ms-krishma-jindal", "Ms. Krishma Jindal", "Assistant Professor"],
  ["mrs-abhishek-singh", "Mr. Abhishek Singh", "Assistant Professor"],
  ["ms-snehapriya", "Ms. Sneha Priya", "PG Tutor"],
  ["ms-nitika-sharma", "Ms. Nitika Sharma", "PG Tutor"],
  ["ms-divya", "Ms. Divya", "PG Tutor"],
  ["ms-tanya-yadav", "Ms. Tanya Yadav", "PG Tutor"],
  ["ms-preeti-jaiswal", "Ms. Preeti Jaiswal", "PG Tutor"],
  ["ms-komal", "Ms. Komal", "PG Tutor"],
  ["ms-inu-arya", "Ms. Inu Arya", "PG Tutor"],
  ["ms-kirti", "Ms. Kirti", "PG Tutor"],
  ["ms-ruby", "Ms. Ruby", "PG Tutor"],
  ["ms-tamanna", "Ms. Tamanna", "PG Tutor"],
  ["ms-mamita-gurung", "Ms. Mamita Gurung", "PG Tutor"],
  ["ms-sapna-singh", "Ms. Sapna Singh", "PG Tutor"],
  ["ms-shreyasi-hui", "Ms. Shreyasi Hui", "PG Tutor"],
  ["ms-harshlata-peter", "Ms. Harshlata Peter", "PG Tutor"],
  ["ms-manasi-biswas", "Ms. Manasi Biswas", "PG Tutor"],
  ["ms-sakshi-lakhera", "Ms. Sakshi Lakhera", "PG Tutor"],
  ["ms-kritika-sain", "Ms. Kritika Sain", "PG Tutor"],
  ["ms-neelam", "Ms. Neelam", "PG Tutor"],
  ["ms-ankita", "Ms. Ankita", "PG Tutor"],
  ["ms-purnima-sharma", "Ms. Purnima Sharma", "PG Tutor"],
  ["ms-pooja", "Ms. Pooja", "PG Tutor"],
  ["ms-harjinder", "Ms. Harjinder", "PG Tutor"],
  ["ms-himani-sangwan", "Ms. Himani Sangwan", "PG Tutor"],
  ["ms-himani-sajwan", "Ms. Himani Sajwan", "PG Tutor"],
  ["ms-khushboo-kulariya", "Ms. Khushboo Kulariya", "PG Tutor"],
];
export const faculty = facultyRows.map(([slug, name, role]) => ({ slug, name, role, photo: facultyPhoto(`${slug}.jpg`), profile: ns(`professors/${slug}.html`) }));
/* One row, dean first, then by post as the school lists them. */
export const people = [
  { name: "Prof. (Dr.) Sunil Kumar Dular", role: "Professor & Dean", photo: photo("dean-sunil-kumar-dular.jpg"), profile: ns("meet-the-dean.html"), group: "lead" },
  ...faculty.map((f, i) => ({ ...f, group: i < 6 ? "lead" : f.role.startsWith("Associate") ? "Associate Professors" : f.role === "PG Tutor" ? "PG Tutors" : "Assistant Professors" })),
];

/* Placed alumni: the placements page, plus Aditi from the university alumni page. */
export const placed = [
  ["muskan.jpg", "Ms. Muskan Sehrawat", "Nursing Officer", "AIIMS Delhi", "aiims.png"],
  ["amit.jpg", "Mr. Amit", "Nursing Officer", "Safdarjung Hospital, Delhi", "vmmc-safdarjung.svg"],
  ["abhishek-malik.jpg", "Mr. Abhishek Malik", "Master's in Nursing", "University of Western Australia", "uwa.svg"],
  ["mansi.jpg", "Ms. Mansi", "Nursing Officer", "VMMC Safdarjung Hospital", "vmmc-safdarjung.svg"],
  ["deepak.jpg", "Mr. Deepak", "Nursing Officer", "ESIC Okhla", "esic.png"],
  ["aditi.jpg", "Ms. Aditi", "Nutrition Officer", "Sir Ganga Ram Hospital", "sir-ganga-ram.png"],
  ["akansha.jpg", "Ms. Akansha Shokeen", "Nursing Officer", "Lok Nayak Hospital, Delhi", ""],
  ["jitender.jpg", "Mr. Jitender", "Nursing Officer", "Lok Nayak Hospital, Delhi", ""],
  ["anju.jpg", "Ms. Anju Dagar", "Nursing Officer", "LNJP Hospital, Delhi", ""],
  ["raushan.jpg", "Mr. Raushan Kumar", "", "GMCH, Chandigarh", "gmch-chandigarh.png"],
  ["mohit.jpg", "Mr. Mohit Bishnoi", "Aged Care Support Worker", "Australia", ""],
].map(([file, name, role, place]) => ({ photo: placedPhoto(file), name, role, place }));

/* News, from sgtuniversity.ac.in/nursing/news-and-events/. */
export const news = [
  { date: "11 Jul 2026", title: "Winner at the ICC National Nursing Excellence Awards 2026", url: ns("news-and-events/winner-at-the-icc-national-nursing-excellence-awards-2026.html"), photo: photo("news-icc-2026.jpg"), alt: "School of Nursing staff receiving the award on stage" },
  { date: "12 May 2026", title: "International Nurses Week 2026", url: ns("news-and-events/international-nurses-week-2026.html"), photo: photo("news-nurses-week-2026.jpg"), alt: "Teachers and students at the International Nurses Week celebration" },
  { date: "15 Oct 2025", title: "ICC National Nursing Excellence Award 2024", url: ns("news-and-events/faculty-of-nursing-sgt-university-wins-icc-national-nursing-excellence-award-2024.html"), photo: photo("news-icc-2024.jpg"), alt: "The ICC National Nursing Excellence Award 2024 plaque" },
  { date: "16 Aug 2025", title: "Breastfeeding Week Celebration 2025", url: ns("news-and-events/breastfeeding-week-celebration-2025.html"), photo: photo("news-breastfeeding-2025.jpg"), alt: "Posters on display in a corridor for Breastfeeding Week" },
  { date: "5 Jul 2025", title: "Campus placement drive with Fortis Healthcare", url: ns("news-and-events/campus-placement-drive-with-fortis-healthcare.html"), photo: photo("news-fortis-drive.jpg"), alt: "Faculty and Fortis Healthcare guests at the placement drive" },
  { date: "25 Jun 2025", title: "Campus placement drive with Medanta – The Medicity", url: ns("news-and-events/campus-placement-drive-with-medanta.html"), photo: photo("news-medanta-drive.jpg"), alt: "Faculty welcoming Medanta guests at the placement drive" },
  { date: "10 May 2025", title: "PG nursing students' educational visit to CMC Vellore", url: ns("news-and-events/excursion-and-educational-visit-to-cmc-vellore.html"), photo: photo("news-cmc-vellore.jpg"), alt: "Teachers presenting a memento during the CMC Vellore visit" },
  { date: "6 May 2025", title: "Utah Tech University students visit the school", url: ns("news-and-events/sgt-university-welcomes-utah-tech-university-students.html"), photo: photo("news-utah-tech.jpg"), alt: "A speaker addressing Utah Tech University students" },
  { date: "30 Apr 2025", title: "Swasthya Sakhi: training ASHA workers for maternal health", url: ns("news-and-events/swasthya-sakhi.html"), photo: photo("news-swasthya-sakhi.jpg"), alt: "Guests on stage at the Swasthya Sakhi programme for ASHA workers" },
  { date: "8 Nov 2024", title: "Onsite skill standardisation and simulation training", url: ns("news-and-events/onsite-skill-standardization-and-simulation-training.html"), photo: photo("news-onsite-skill.jpg"), alt: "Nursing staff holding certificates after simulation training" },
  { date: "17 Sep 2024", title: "Newborn care training for nursing staff", url: ns("news-and-events/nursing-staff-with-cutting-edge-newborn-care-training.html"), photo: photo("news-newborn-care.jpg"), alt: "A trainer demonstrating newborn care to nursing staff" },
];

/* Before you apply: FAQs from the programme pages, word for word. */
export const faqs = [
  { q: "Is there clinical training during the course?", a: "Yes. Students have clinical duties and internships at the university's own hospital and at partner hospitals." },
  { q: "What happens at the simulation centre?", a: "Students practise clinical skills on manikins at the NRSC before they work with real patients." },
  { q: "Do I need ICU experience for M.Sc. NPCC?", a: "You need at least one year of clinical experience, preferably in critical care or an ICU." },
  { q: "Is an internship included?", a: "Yes. Clinical internships and practical rotations are part of the curriculum." },
  { q: "Is there a hostel?", a: "Yes. There are furnished hostels for male and female students." },
  { q: "Can I do a Ph.D. after M.Sc. Nursing?", a: "Yes. The M.Sc. prepares you for doctoral research and for senior posts in nursing education." },
  { q: "Can I do a Ph.D. while working as a nurse?", a: "Yes. Part-time and flexible schedules are possible, subject to university norms and your supervisor's approval." },
  { q: "Does the university help with placement?", a: "Yes. The Training and Placement Cell arranges recruitment with hospitals in India and abroad." },
];
export const applyPoints = ["B.Sc. Nursing: admission on merit in NCETSGTU", "Post Basic, M.Sc. and Ph.D.: eligibility in each programme above", "Hostels for male and female students"];

/* Alumni in their own words, from the school's home page, which shows each one's employer, not a portrait. */
export const voices = [
  { name: "Ms. Priyanka", at: "Nursing Officer, AIIMS, New Delhi", logo: "aiims.png", say: "I chose SGT College of Nursing due to its excellent reputation, environment, and opportunities. I am grateful for the time instructors have dedicated to training us to think critically and act with compassion." },
  { name: "Ms. Ananya Upreti", at: "Nursing Officer, Six Sigma Health Care, Delhi", logo: "six-sigma.png", say: "The faculty-student interaction is highly friendly, which encourages me to study and excel in my field. The college has highly experienced faculty, dedicated staff, excellent infrastructure and labs, and well-stocked libraries." },
  { name: "Mr. Govinda", at: "Nursing Officer, ILBS, New Delhi", logo: "ilbs.png", say: "SGT University gave me the highest academic education and played an important part in shaping my profession. My academic career at SGT University has been incredible, and all the staff, teachers, and administration have been supportive." },
];

