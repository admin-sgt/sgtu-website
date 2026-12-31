/**
 * The programmes, each from its own page on sgtuniversity.ac.in/nursing/programmes (read 31 Dec 2026).
 * Names, durations, fees and photographs of the five degrees are content.ts's. The two diplomas have official pages but
 * are not in the official list of programmes; those pages give no fee.
 */
import { live } from "@/data/site";
import { feeStructures } from "@/data/admissions";
import { photo, progs, type Prog } from "./content";
import anm from "@/media/nursing/inner/anm.webp";
import gnm from "@/media/nursing/inner/gnm.webp";
import { own } from "./pages";

type More = {
  /** As the university writes it in full. */
  full: string; award: string; overview: string[]; strengths?: string[]; subjects?: string[]; outcomes?: string[]; careers: string[]; eligibility: string[];
  scholarship?: string[]; asks: { q: string; a: string }[]; fees?: [string, string][]; papers?: { label: string; href: string }[]; counselling?: string[];
};
const more: Record<string, More> = {
  bsc: {
    full: "Bachelor of Science (Nursing) (Basic)", award: "B.Sc. (Nursing)",
    overview: ["The B.Sc. Nursing course at SGT University is designed to equip students with essential skills for a rewarding healthcare career.", "This comprehensive four-year undergraduate course combines theoretical knowledge with practical training, preparing students to excel in various healthcare settings."],
    subjects: ["Anatomy and Physiology", "Nursing Foundation", "Medical-Surgical Nursing", "Community Health Nursing", "Mental Health Nursing", "Child Health Nursing", "Obstetrics and Gynaecological Nursing", "Nursing Research and Statistics"],
    eligibility: ["Age of 17 years or more on 31 December of the year of admission", "10+2 or equivalent with Science (Physics, Chemistry, Biology) and English, with a minimum of 45% aggregate marks (PCBE)", "The candidate should be medically fit", "Admission is on merit in the Nursing Common Entrance Test (NCETSGTU) conducted by SGT University"],
    outcomes: ["Demonstrate competency in patient care across diverse health settings", "Apply evidence-based nursing practices for quality care delivery", "Communicate effectively with patients, families, and healthcare teams", "Promote preventive and rehabilitative healthcare in communities"],
    careers: ["Staff Nurse", "ICU / OT Nurse", "Community Health Nurse", "Nurse Educator", "Nursing Officer, government services", "Nurse Administrator", "Clinical Research Associate", "Home Healthcare Nurse", "Military Nurse", "Higher education: M.Sc. Nursing, NPCC, Ph.D."],
    papers: [{ label: "Entrance test and counselling notices", href: live("/admissions/nursing-notice") }],
    asks: [
      { q: "What is the duration of the B.Sc. Nursing course at SGT University?", a: "The course is of four years’ duration, divided into eight semesters." },
      { q: "Is clinical training provided during the course?", a: "Yes. Students undergo clinical duties and internships at reputed hospitals and within the university’s multispecialty hospital." },
      { q: "What is the role of the National Reference Simulation Centre (NRSC)?", a: "NRSC offers simulation-based learning through advanced manikins, providing a safe space for students to practice clinical skills before working with real patients." },
      { q: "Are there placement opportunities after completing the course?", a: "Yes. SGT University provides placement assistance, and many students are recruited by top hospitals, clinics, and public health departments." },
      { q: "What is the eligibility to join the B.Sc. Nursing?", a: "Candidates must have completed 10+2 with Physics, Chemistry, and Biology (PCB and English) with a minimum of 45% aggregate marks as prescribed by regulatory bodies. Entrance exams may apply." },
    ],
  },
  pbbsc: {
    full: "Bachelor of Science (Post Basic Nursing)", award: "P.B.B.Sc. (Nursing)",
    overview: ["The Post Basic Bachelor of Science in Nursing at SGT University is designed to equip registered nurses with specialised knowledge and advanced skills in nursing practice.", "This two-year course builds on the knowledge and experience the nurses already have, preparing them for higher roles in healthcare settings."],
    subjects: ["Advanced Nursing Theories", "Clinical Nursing Practice", "Leadership and Management in Nursing", "Research Methodology", "Community Health Nursing", "Mental Health Nursing", "Maternal and Child Health Nursing", "Medical-Surgical Nursing"],
    eligibility: ["Diploma in General Nursing and Midwifery from a recognised Board or University", "Registered as R.N.R.M. with the State Nurses Registration Council", "The candidate should be medically fit", "English as one of the main subjects"],
    scholarship: ["Up to 100% merit-based scholarships on tuition fees, based on the diploma"],
    outcomes: ["Demonstrate advanced clinical decision-making skills in diverse healthcare settings", "Apply nursing theories and evidence-based practices to ensure patient-centred care", "Exhibit leadership in healthcare delivery and nursing management", "Promote community and public health through effective outreach and care planning"],
    careers: ["Staff Nurse / Senior Nurse", "ICU / OT / Emergency Nurse", "Nurse-in-Charge / Ward Supervisor", "Community Health Nurse", "Home Healthcare Nurse", "Nursing Superintendent", "Hospital Quality Manager", "Infection Control Nurse", "Nursing Coordinator", "Clinical Instructor / Tutor in Nursing Colleges", "Assistant Lecturer", "Research Assistant in Health Projects", "Nursing Curriculum Developer", "School Health Nurse", "Community Health Officer"],
    asks: [
      { q: "Who is eligible for the P.B.B.Sc. Nursing program?", a: "Candidates must have completed General Nursing and Midwifery (GNM) and be registered as R.N.R.M. (Registered Nurse Registered Midwife) with the State Nursing Council." },
      { q: "What is the duration of the course?", a: "The course duration is 2 years." },
      { q: "Is an internship included in the program?", a: "Yes, students undergo clinical internships and practical rotations as an integral part of the curriculum." },
      { q: "What are the career prospects after completing P.B.B.Sc. Nursing?", a: "Graduates can work as staff nurses, ward supervisors, nurse educators, clinical instructors, nursing administrators, or pursue postgraduate studies (M.Sc. Nursing or further specialisations)." },
      { q: "Does SGT University provide placement support?", a: "Yes, SGT University has a dedicated Training and Placement Cell that facilitates recruitment in top hospitals, healthcare institutions, and international nursing placements." },
    ],
  },
  npcc: {
    full: "Master of Science (Nursing) (Nurse Practitioner in Critical Care)", award: "M.Sc. (Nursing)",
    overview: ["The M.Sc. Nursing specialising in Nurse Practitioner in Critical Care (NPCC) is an advanced program designed to prepare registered nurses for leadership roles in critical care settings.", "It equips students with advanced clinical skills, theoretical knowledge, and research capabilities to deliver high-quality care to critically ill patients, with emphasis on evidence-based practice, advanced health assessment, pharmacology, and critical care management."],
    strengths: ["Advanced coursework on critical care principles, including complex medical conditions and interventions", "Expert faculty with extensive experience in critical care nursing, offering valuable mentorship", "Extensive hands-on training in the Critical Care Unit at SGT Hospital", "Career guidance and 100% placement assistance"],
    subjects: ["Advanced Health / Physical Assessment", "Advanced Pathophysiology", "Advanced Pharmacology", "Critical Care Nursing", "Research Methodology and Biostatistics", "Nursing Education", "Nursing Management", "Clinical Practicum in Critical Care Settings", "Thesis / Dissertation"],
    eligibility: ["Registered B.Sc. Nursing or P.B.B.Sc. Nursing from an institution recognised by the Indian Nursing Council", "A minimum of one year of clinical experience, preferably in critical care", "Minimum marks: 55% aggregate"],
    outcomes: ["Conduct need-based research studies", "Perform comprehensive patient assessments in high-acuity settings", "Deliver evidence-based interventions to critically ill patients", "Manage ventilators, infusions, and advanced life support systems", "Collaborate effectively within multidisciplinary healthcare teams", "Perform advanced roles such as clinical experts, managers, educators"],
    careers: ["Nurse Practitioner, Critical Care / ICU", "Clinical Nurse Specialist (CNS)", "Critical Care Educator", "Nursing Supervisor, ICU", "Clinical Research Nurse", "Emergency / Trauma Care Nurse", "Academic Faculty or Researcher"],
    asks: [
      { q: "What is the duration of the NPCC program?", a: "It is a 2-year full-time postgraduate program." },
      { q: "Do I need ICU experience to apply?", a: "At least 1 year of clinical experience is required, preferably in a critical care or ICU setting." },
      { q: "Does SGT University provide placement assistance?", a: "Yes, the university provides 100% placement support through its training and placement cell." },
      { q: "What kind of clinical training will I receive?", a: "You will gain hands-on clinical practicum experience at leading hospitals such as Max Healthcare, Medanta, Park Hospital, etc." },
      { q: "What are the job prospects after completing the NPCC program?", a: "Graduates can work in ICUs, emergency departments, trauma units, or take up teaching, research, and leadership roles in healthcare institutions." },
    ],
  },
  msc: {
    full: "Master of Science (Nursing)", award: "M.Sc. (Nursing)",
    overview: ["The M.Sc. Nursing course is for registered nurses who desire to update their knowledge and practice and to specialise. It prepares them to become leaders, to advance their skills in practice, and to enter nursing research and education.", "Supported by SGT Hospital and the National Reference Simulation Centre, including simulation labs and a community clinic, students put their clinical skills into practice. Graduates are well-equipped to work as nurse educators or in advanced practice roles, as nurse practitioners or clinical specialists.", "The program offers five specialities, so that each student can pursue their own area of interest."],
    subjects: ["Advanced Nursing Theory and Practice", "Nursing Research and Evidence-Based Practice", "Healthcare Policy and Ethics", "Leadership and Management in Nursing", "Pathophysiology and Pharmacology for Advanced Practice", "Specialised nursing courses: Obstetric, Pediatric, Psychiatric, Medical-Surgical or Community Health Nursing"],
    eligibility: ["Registered Nurse and Registered Midwife or equivalent with any State Nursing Council", "B.Sc. Nursing, B.Sc. (Hons.) Nursing or Post Basic B.Sc. Nursing", "Minimum one year of work experience after B.Sc. Nursing or Post Basic B.Sc. Nursing", "Minimum marks: 55% aggregate"],
    fees: [["Obstetric and Gynaecological Nursing", "₹2,00,000"], ["Medical-Surgical Nursing", "₹2,00,000"], ["Child Health (Paediatric) Nursing", "₹1,75,000"], ["Mental Health (Psychiatric) Nursing", "₹1,75,000"], ["Community Health Nursing", "₹1,50,000"]],
    scholarship: ["Up to 100% merit-based scholarships on tuition fees, based on UG aggregate", "5% extra scholarship for SGT alumni"],
    outcomes: ["Demonstrate advanced clinical competence and holistic care delivery", "Integrate research into nursing practice and improve patient outcomes", "Lead interdisciplinary teams and manage healthcare operations effectively", "Advocate for ethical, legal, and policy-related aspects in nursing"],
    careers: ["Nurse Practitioner / Clinical Nurse Specialist", "Nurse Educator / Lecturer / Professor", "Nurse Researcher / Policy Analyst", "Nursing Superintendent / Clinical Manager", "Public Health Nurse / Community Health Consultant", "Psychiatric or Pediatric Nursing Specialist", "Hospital Quality Manager / Healthcare Administrator"],
    asks: [
      { q: "What is the duration of the M.Sc. Nursing program?", a: "The program is 2 years full-time, divided into four semesters." },
      { q: "What are the eligibility criteria for admission?", a: "Candidates must have completed B.Sc. Nursing or Post Basic B.Sc. Nursing with a minimum of 55% marks and 1 year of clinical experience after registration." },
      { q: "Is there hostel accommodation available?", a: "Yes, fully furnished hostels with modern amenities are available for both male and female students." },
      { q: "Are placements provided after course completion?", a: "Yes, SGT University offers placement assistance with leading hospitals, research institutes, and academic institutions." },
      { q: "Can I pursue a Ph.D. after an M.Sc. in Nursing?", a: "Absolutely. This program lays the foundation for doctoral research and higher academic roles in nursing education and leadership." },
    ],
  },
  phd: {
    full: "Doctor of Philosophy (Nursing)", award: "Ph.D. (Nursing)",
    overview: ["The Ph.D. in Nursing at SGT University is a highly specialised course designed to develop research scholars in the field of nursing.", "This rigorous program prepares students to become independent researchers, scholars, and innovators in nursing science and practice."],
    eligibility: ["Master of Science (Nursing) degree, and any additional requirements set by the university or UGC", "Minimum marks: 55% aggregate", "English as one of the main subjects"],
    scholarship: ["Up to 100% merit-based scholarships"],
    outcomes: ["Conduct original research: design and execute independent, high-impact research in nursing and healthcare", "Advance nursing knowledge: contribute to scientific literature, theoretical frameworks, and nursing models", "Integrate evidence-based practice: apply research findings to improve patient care, policy, and nursing education", "Lead academic and clinical teams in universities, hospitals, and public health organisations"],
    careers: ["Chief Nursing Officer", "Rehabilitation Specialist", "Critical Care Nurse", "Nurse Manager", "Community Health Specialist", "Nursing Faculty and Professor", "Clinical Specialist", "Director of Nursing", "Nurse Practitioner", "Healthcare Administrator", "Nurse Researcher", "Nursing Superintendent of Hospital"],
    asks: [
      { q: "Who should pursue a Ph.D. in Nursing?", a: "Registered nurses, educators, and clinical specialists aiming to engage in scholarly research, academic teaching, or nursing leadership roles." },
      { q: "Is the Ph.D. Nursing program UGC-approved?", a: "Yes, the program complies with all norms and regulations set by the University Grants Commission (UGC)." },
      { q: "Does SGT University provide any research funding or fellowships?", a: "Yes, eligible candidates may apply for university-funded or government-funded fellowships and grants." },
      { q: "Can I pursue a Ph.D. while working as a nursing professional?", a: "Yes, part-time or flexible research schedules are available, subject to university norms and supervisor approval." },
      { q: "Are there interdisciplinary research opportunities?", a: "Absolutely. Ph.D. candidates can collaborate with the faculties of medicine, public health, biomedical sciences, and pharmacy." },
    ],
  },
  gnm: {
    full: "General Nursing and Midwifery (GNM), Dashmesh College of Nursing", award: "Diploma",
    overview: ["GNM is a three-year diploma program designed to train students in the nursing and midwifery professions, with essential knowledge and practical skills.", "Upon successful completion, graduates are recognised as Registered Nurses and Registered Midwives, receiving a registration number from the state and the Indian Nursing Council.", "It blends theory and practice through classroom lectures, laboratory sessions, simulation at the National Reference Simulation Centre, and clinical rotations."],
    strengths: ["A syllabus covering medical-surgical nursing, pediatric nursing, and midwifery care", "Experienced faculty providing expert guidance", "Clinical rotations for hands-on experience at SGT Hospital", "Job opportunities in hospitals, clinics, and community healthcare settings"],
    subjects: ["Anatomy and Physiology", "Microbiology", "Psychology", "Fundamentals of Nursing", "First Aid", "Community Health Nursing", "Medical-Surgical Nursing", "Pediatric Nursing", "Obstetrics and Gynecological Nursing", "Mental Health Nursing", "Nutrition and Dietetics", "Pharmacology", "Nursing Education and Administration"],
    // the official page asks for 60% in one place and 40% in another
    eligibility: ["10+2 or equivalent, with English", "Minimum marks: please confirm with the admissions office", "Centralised counselling conducted by the State Government"],
    counselling: ["Meet the eligibility criteria", "Submit an application", "Take part in the centralised counselling conducted by the State Government"],
    careers: [], asks: [],
    papers: [{ label: "GNM syllabus (PDF)", href: live("/nursing/programmes/SYLLABUS-DIP-GNM-2024%20.pdf") }, { label: "Examination scheme (PDF)", href: live("/nursing/programmes/SOE-DIP-GNM-2024%20.pdf") }],
  },
  anm: {
    full: "Auxiliary Nursing Midwifery (ANM), Dashmesh College of Nursing", award: "Diploma",
    overview: ["ANM is a two-year diploma course that trains healthcare workers to provide essential medical services, particularly in rural and community settings.", "ANMs often serve as the first contact point for healthcare in villages, delivering care to individuals, whether sick or healthy, by utilising nursing processes.", "The program emphasises practical training, allowing students to gain hands-on experience in clinical and community healthcare settings."],
    subjects: ["Anatomy and Physiology", "Pharmacology", "Midwifery", "Maternal and Child Health", "Community Healthcare", "Nursing Foundations", "Health Promotion", "Nutrition", "First Aid", "Mental Health Nursing", "Communicable Diseases", "Environmental Hygiene"],
    eligibility: ["10+2 pass with English", "Centralised counselling conducted by the State Government"],
    counselling: ["Meet the eligibility criteria set by the university and state nursing council", "Register for the centralised counselling process", "Participate in the counselling sessions", "Secure admission based on merit and seat availability"],
    careers: [], asks: [],
    papers: [{ label: "ANM syllabus (PDF)", href: live("/nursing/programmes/SYLLABUS-DIP-ANM-2024%20.pdf") }, { label: "Examination scheme (PDF)", href: live("/nursing/programmes/SOE-DIP-ANM-2024%20.pdf") }],
  },
};
type Base = Omit<Prog, "eligibility" | "careers" | "perYear"> & { perYear?: string };
const diplomas: Base[] = [
  { id: "gnm", after: "10+2 with English", level: "Diploma", name: "GNM", sub: "General Nursing and Midwifery", duration: "3 years", page: "programmes/diploma-in-gnm-general-nursing-and-midwifery.html", photo: gnm, alt: "Nursing students practising resuscitation on a manikin in the simulation centre" },
  { id: "anm", after: "10+2 with English", level: "Diploma", name: "ANM", sub: "Auxiliary Nursing Midwifery", duration: "2 years", page: "programmes/diploma-in-anm-auxiliary-nursing-midwifery.html", photo: anm, alt: "Nursing students around a manikin bed in the lab" },
];
export const programmePages = [...(progs as Base[]), ...diplomas].map((p) => {
  const href = own(`/nursing/${p.page}`);
  return { ...p, ...more[p.id], href, slug: href.split("/").pop()! };
});
export type Programme = (typeof programmePages)[number];

/** By level, in the order a student meets them. */
export const levels = ["Undergraduate", "Postgraduate", "Doctoral", "Diploma"].map((title) => ({ title, items: programmePages.filter((p) => p.level === title) }));

/** sgtuniversity.ac.in/admissions/admission-procedure, the online way. */
export const applySteps = ["Visit the SGT University registration page", "Select your programme, generate your brochure number, and open the application form", "Fill in the details and pay the registration fee of ₹1,500", "Receive the confirmation by SMS or email", "Attend the personal interview, held online", "If eligible, take online provisional admission"];
export const feesPdf = feeStructures.find((f) => f.label === "Nursing")!.href;
export const campusPhoto = photo("students-campus.jpg");
