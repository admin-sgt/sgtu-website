/**
 * What /ims shows that a School has no field for: the 14 departments, the BAMS facts and documents, the hospital's
 * documents and the albums. From sgtuniversity.ac.in/ims, 29 Dec 2026; slips of typing put right ("Evan", "Pathalogy",
 * "Opthalmology"). Photographs are files in media/schools/ayurveda.
 */
import { words, wordsOfEach } from "@/lib/cms";
import type { Link } from "./types";
import type { Shot } from "./ayurveda-stories";
import { live } from "@/data/site";

const page = (p: string) => live(`/ims/${p}`);
const dept = (p: string) => page(`departments/${p}.html`);

export const officeEmail = words("ayurveda/home", "Home page: headings and labels", "info@sgtuniversity.org");
export const deanEmail = words("ayurveda/home", "Home page: headings and labels", "dean.fims@sgtuniversity.org");

/** `area` is the department's name in the teachers' directory, which spells some of them in another way. */
export type Department = { id: string; name: string; english?: string; area: string; photo: Shot; vision: string[]; mission: string[]; href: string };
/** In the official order: the first seven are on the left of the plant, the others on the right. */
export const departments: Department[] = wordsOfEach("ayurveda/departments", [
  {
    id: "sharir-rachna", name: "Sharir Rachna", english: "Anatomy", area: "Rachana Sharir", href: dept("sharir-rachna-anatomy"),
    // The photograph was taken at a dissection. Only its upper part is shown: the students and their teachers.
    photo: { file: "ims-img-rachna-1.jpg", alt: "Students gathered round their teachers in an anatomy class", at: "50% 0%" },
    vision: ["To encourage a collaborative, innovative and dynamic learning environment in the department for students (as well as for faculty) and to build a strong foundational concept of sharir with the clinical anatomy and applied aspects of knowledge, by integrating knowledge creation and dissemination and through research activities."],
    mission: ["Achieve academic excellence through outstanding teaching programs and quality research activities related to Sharir.", "Nurture the thought process required to learn Ayurveda and its philosophy.", "Adopt more effective teaching methodology suitable to create interest and awareness in learning this Indian system of medicine.", "Tap expertise outside the department (multidisciplinary)."],
  },
  {
    id: "sharir-kriya", name: "Sharir Kriya", english: "Physiology", area: "Kriya Sharir", href: dept("sharir-kriya-physiotherapy"),
    photo: { file: "Dept-Sharir-Kriya.webp", alt: "Students listening in a lecture hall" },
    vision: ["To be committed to excellence in physiology education as well as outstanding research, and to obtain a sufficient level of knowledge of Shareer Kriya to understand the basic facts, concepts and principles essential for medical practice."],
    mission: ["Educate medical students with evidence-based teaching, expanding on our track record of innovation and excellence in both research and teaching.", "Find solutions in basic concepts of mechanisms, prevention and treatment of disease.", "Exchange ideas through collaboration with different specialties.", "Maximise the impact of our research and teaching through communication."],
  },
  {
    id: "samhita-siddhanta", name: "Samhita Siddhanta", area: "Samhita Siddhanta", href: dept("samhita-siddhanta"),
    photo: { file: "Dept-Samhita-Siddhanta.webp", alt: "Two students comparing specimen jars" },
    vision: ["To empower the students with the basic concepts for approaching the science of Ayurveda in a systematic way, thereby enabling them to understand the Ashtangas of Ayurveda, to adopt it in their clinical practice and to conduct outstanding research to meet international standards."],
    mission: ["Explore the classical texts in a scientific way.", "Prove the applicability of classical texts and basic principles in this modern era.", "Throw light on the preventive and curative aspects of the classical texts to make society healthy and happy.", "Pursue excellence and set the pace in the field of Ayurvedic science."],
  },
  {
    id: "rasashastra", name: "Rasashastra evam Bhaishajya Kalpana", area: "Rasashastra & Bhaisajya Kalpana", href: dept("rasashastra-evam-bhaishajya-kalpana"),
    photo: { file: "Dept-Rasashastra-Evam-Bhaishajya-Kalpana.webp", alt: "A student in front of shelves of labelled raw drugs" },
    vision: ["To get globally recognized in the field of Ayurvedic pharmaceutics, especially about standardization of Ayurvedic formulations to meet world expectations.", "To prepare good quality, standard Ayurvedic medicine.", "To develop good students of the subject, with in-hand practical knowledge about preparing various Ayurvedic medicines."],
    mission: ["Follow standard operative procedures and good manufacturing practices.", "Create knowledgeable students of Rasashastra and Bhaishajya Kalpana.", "A well-equipped laboratory containing various instruments, charts, models and geologically identified specimens."],
  },
  {
    id: "dravya-guna", name: "Dravya Guna Vigyan", area: "Dravya Guna", href: dept("dravya-guna-vigyan"),
    photo: { file: "Dept-Dravya-Guna-Vigyan.webp", alt: "A student holding an opened jar of a dried drug" },
    vision: ["Upholding the principles and values of Ayurveda, the vedic life science, in order to provide comfort, succor and relief to the suffering and expand this noble science worldwide.", "To develop research methodology for understanding the principles of Ayurvedic pharmacology and materia medica, balancing classical and contemporary knowledge."],
    mission: ["Promote innovative research activities and clinical trials in Ayurveda to develop new products.", "Preservation of endangered species of medicinal plants and herbs.", "Achieve academic excellence and promote the development of scientific temper for Ayurvedic herbal research."],
  },
  {
    id: "agad-tantra", name: "Agad Tantra", area: "Agada Tantra", href: dept("agad-tantra"),
    photo: { file: "Dept-Agad-Tantra.webp", alt: "A student reading at a library table" },
    vision: ["To integrate law and medicine together for preparing Ayurvedic doctors for their medical ethics, related legal aspects and duties for serving the society.", "To practically train the medical students for handling cases of poisoning.", "To give sufficient knowledge about fields related to forensic medicine to Ayurvedic graduates."],
    mission: ["Provide quality education to students.", "Produce a physician who is well informed about use of Ayurvedic and modern medicine in case of toxicity.", "Make an expert physician who has knowledge of medical ethics, duties and various acts related to medical practice.", "Create awareness of medico-legal aspects in clinical practice."],
  },
  {
    id: "rog-nidana", name: "Rog Nidana evam Vikriti Vigyan", english: "Pathology", area: "Roga Nidan", href: dept("rog-nidana-evan-vikriti-vigyan-pathology"),
    photo: { file: "Dept-Rog-Nidana-Evan-Vikriti-Vigyan.webp", alt: "A student studying notes at a table" },
    vision: ["To become the state of the art facility for precision health in Ayurveda.", "To be the nerve centre for Ayurvedic education and research in the field of Roganidana.", "To become the nucleus for delivering outstanding clinical diagnostic services in Ayurveda."],
    mission: ["Promote the Ayurvedic and contemporary clinical diagnostic services in a comprehensive and coordinated manner.", "Pursue basic scientific enquiry in various Ayurvedic techniques of diagnostics and mechanism of disease based on Ayurveda literature.", "Scope of implementing modern technology and innovation in diagnostics in Ayurveda."],
  },
  {
    id: "streeroga", name: "Streeroga evam Prasuti Tantra", area: "Prasuti Tantra & Stree Roga", href: dept("streeroga-evam-prasuti-tantra"),
    photo: { file: "Dept-Streeroga-Evam-Prasuti-Tantra.webp", alt: "A student grinding a preparation in a mortar" },
    vision: ["Empowering women to improve the quality of life by providing compassionate high quality patient care through Ayurveda and by advancing knowledge through research, education and advocacy in an environment of collaboration, humility, integrity and respect."],
    mission: ["Striving to be the leaders in obstetric, gynecologic and reproductive health for women of all ages in the local and global communities through excellence in Ayurveda clinical care, education and research.", "Promotion of Ayurveda through personalized clinical care based on the latest research and innovation.", "Providing efficient and cost effective highest quality personalized care by designing new standards of treatments."],
  },
  {
    id: "kaumarbhritya", name: "Kaumarbhritya", english: "Pediatrics", area: "Kaumarbhritya", href: dept("kaumarbhritya-pediatrics"),
    photo: { file: "Dept-Kaumarbhritya.webp", alt: "A student with an open book in the library" },
    vision: ["To be a leading institute providing world-class pediatric care through comprehensive Ayurvedic interventions focused on holistic wellness of infants, children and adolescents."],
    mission: ["Prepare best clinicians, academicians and socially aware persons of Kaumarabhritya.", "Conduct research in providing cure and care for chronic diseases with the help of Ayurveda.", "Globalize the Ayurvedic principles of child health care."],
  },
  {
    id: "swasthavritta", name: "Swasthavritta", area: "Swastha Vritta", href: dept("swasthavritta"),
    photo: { file: "Dept-Swasthavritta.webp", alt: "A student reading a textbook of Swasthavritta in the library" },
    vision: ["Pioneering preventative and lifestyle healthcare based on age-old swasthavritta principles by integrating them with modern community medicine for building healthy societies."],
    mission: ["Establish a wellness centre with inclusion of diet charts and preventive panchakarma so as to prevent many lifestyle disorders.", "Establishment of a yoga and naturopathy centre.", "Well-developed post graduate department for starting PG in coming years."],
  },
  {
    id: "kayachikitsa", name: "Kayachikitsa", english: "Medicine", area: "Kayachikitsa", href: dept("kayachikitsa-medicine"),
    photo: { file: "Dept-Kayachikitsa.webp", alt: "A student reading between library shelves" },
    vision: ["To provide global leadership in Ayurveda, excellence in education and healthcare system. To give high quality patient care by imparting practical knowledge to the future doctors so that they can serve society as good clinicians."],
    mission: ["Train competent, compassionate and caring Ayurveda Acharya through excellence in teaching, patient care and clinical research and innovation.", "Provide safe, evidence based humanistic care to the public.", "Service for mankind.", "Freedom of speech and the right to differ."],
  },
  {
    id: "panchakarma", name: "Panchakarma", area: "Panchakarma", href: dept("panchakarma"),
    photo: { file: "Dept-Panchakarma.webp", alt: "Two students working through their notes together" },
    vision: ["To instigate growth in the field of Panchakarma through quality education, apt propagation and adoption of good standards of clinical practice."],
    mission: ["Impart quality education to the students and make them efficient and confident for clinical practice as well as propagation of the science.", "Reduce the healthcare cost by promoting effective, affordable panchakarma.", "Adopt, practice and promote all eco-friendly principles and technologies.", "Develop standards and processes of Panchakarma for human resource development to the emerging wellness industry."],
  },
  {
    id: "shalya-tantra", name: "Shalya Tantra", english: "Surgery", area: "Shalya Tantra", href: dept("shalya-tantra-surgery"),
    photo: { file: "Dept-Shalya-Tantra.webp", alt: "A student at a microscope in the laboratory" },
    vision: ["To become the hub for performing and promoting surgical techniques in Ayurveda.", "To revalidate and frame novel techniques of surgeries on the basis of Ayurveda literature.", "To propagate the kshara sutra technique globally as a hopeful and ultimate anorectal surgical step.", "To globalize Sushruta's literature on surgery told in Ayurveda and revalidate various techniques employed."],
    mission: ["Provide medical surgical services through customer oriented care.", "Provide students knowledge on basic techniques of surgical and parasurgical methods mentioned in Ayurveda literature.", "Give hands-on training for kshara sutra and various surgical and parasurgical techniques."],
  },
  {
    id: "shalakya-tantra", name: "Shalakya Tantra", english: "Ophthalmology & ENT", area: "Shalakya Tantra", href: dept("shalakya-tantra-opthalmology-and-ent"),
    photo: { file: "Dept-Shalakya-Tantra.webp", alt: "A student at a microscope, looking up from the bench" },
    vision: ["To establish it as the best Shalakya department through proving that Ayurveda can provide best management for all Shalakya diseases (diseases of ear, eye, oral cavity, nose, scalp and others above the supraclavicular region), in both its preventive and its curative aspect."],
    mission: ["Create confidence among scholars that we can deal with every case of Shalakya Tantra by Ayurveda only, through a logical, well explanatory and comparative method of teaching.", "Make awareness among society that through Ayurveda also they can get a quick and effective solution for their problems related to Shalakya.", "Make awareness among society that their sense organs can be prevented from damage through advice of Ayurveda."],
  },
], (d) => d.id, (d) => `Department: ${d.name}`, ["area"]);

/* ── BAMS ──────────────────────────────────────────────────────────── */
/** The summary, in the order it is read. From the BAMS page; the seats and who holds the counselling are from the About page. */
export const bams = words("ayurveda/programmes/ims-bams-bachelor-of-ayurvedic-medicine-and-surgery", "BAMS", {
  facts: [
    { label: "Duration", value: "4½ years + 1 year", note: "The last year is a compulsory internship" },
    { label: "Seats", value: "100", note: "Full time, in person" },
    { label: "Eligibility", value: "NEET qualified", note: "The national entrance test for medical degrees" },
    { label: "Admission", value: "Centralised counselling", note: "Conducted by Shri Krishna AYUSH University, Kurukshetra" },
  ],
  outcomes: ["Demonstrate comprehensive knowledge of Ayurvedic principles and integrate them with modern medical science.", "Diagnose and manage health conditions using Ayurvedic and contemporary diagnostic methods.", "Apply Swasthavritta, Panchakarma, and herbal medicine for prevention, treatment, and wellness.", "Conduct research and critically evaluate evidence to improve Ayurvedic practice.", "Uphold ethical, professional, and legal standards while delivering compassionate patient care."],
  careers: ["Ayurvedic Doctor", "Panchakarma Specialist", "Ayurvedic Pharmacist", "Ayurvedic Product Developer", "Wellness Consultant", "Researcher", "Educator", "Government Medical Officer", "Private Practitioner"],
  /** As printed on the BAMS page: see the note in ayurveda.ts. */
  fee: "₹ 6,00,000 LPA",
  counselling: { label: "MBBS, BAMS and BDS counselling", href: live("/admissions/admit-for-mbbs-bams-bds.html") } as Link,
  syllabi: [
    { label: "Syllabus from 2021-22", href: page("docs/BAMS_2021_New_Syllabus.pdf") },
    { label: "1st year", href: page("docs/1st_year_UG_Syllabus.pdf") },
    { label: "2nd year", href: page("docs/2nd_year_UG_Syllabus.pdf") },
    { label: "3rd year", href: page("docs/3rd_year_syllabus.pdf") },
    { label: "4th year", href: page("docs/4th_year_syllabus.pdf") },
  ] as Link[],
  papers: [
    { year: "1st year", items: [
      { label: "October-November 2018", href: page("docs/B.A.M.S-1st-Year-October-November-2018.pdf") },
      { label: "Question paper 1", href: page("docs/bams_1st_yr_quest-1.pdf") },
      { label: "Annual exam, July 2016", href: page("docs/BAMS-1st-Prof-Annual-exam-july-2016.pdf") },
      { label: "Examination, June 2018", href: page("docs/BAMS-1st-Year-Examination-June-2018.pdf") },
      { label: "Examinations, June 2018", href: page("docs/BAMS-1st-Year-Examinations-June-2018.pdf") },
      { label: "Supplementary, Sept-Oct 2017", href: page("docs/BAMS-1st-Year-Supplementary-Examinations-Sept-Oct-2017.pdf") },
    ] },
    { year: "2nd year", items: [
      { label: "May-June 2019", href: page("docs/BAMS-2nd-Year_May-June-2019.pdf") },
      { label: "Annual, June 2018", href: page("docs/BAMS-2nd-Year-Supplemenatary-Examinations-Sept-Oct-2017.pdf") },
      { label: "Supplementary, Sept-Oct 2017", href: page("docs/BAMS-2nd-Year-Supplemenatary-Examinations-Sept-Oct-2017-1.pdf") },
    ] },
    // 3rd year: the only paper listed there, docs/BAMS-3rd-Year-Annual-Examinations-June-2018.pdf, gives a 404 (29 Dec 2026). Put it back when the file is.
    { year: "4th year", items: [
      { label: "Nov-Dec 2019", href: page("docs/END-TERM-THEORY-EXAMINATION-NOV-DEC2019.pdf") },
      { label: "Nov-Dec 2020", href: page("docs/END-TERM-THEORY-EXAMINATION-NOV-DEC2020.pdf") },
      { label: "Nov-Dec 2021", href: page("docs/END-TERM-THEORY-EXAMINATION-NOV-DEC2021-2.pdf") },
    ] },
  ] as { year: string; items: Link[] }[],
});

/* ── The faculty at a glance ───────────────────────────────────────── */
export const strengths = words("ayurveda/home", "Home page: headings and labels", [
  { title: "Highly qualified teachers", text: "Highly qualified, competent and experienced faculty." },
  { title: "Job oriented curriculum", text: "Innovative, job oriented and benchmarked course curriculum." },
  { title: "Well equipped laboratories", text: "Research, Panchakarma therapy, Kshar Sutra, Agnikarm and Jalokavacharan." },
  { title: "Smart classes", text: "Well-equipped classrooms imparting knowledge through smart classes." },
  { title: "Advanced treatment skills", text: "Workshops in the departments, to learn advanced treatment skills." },
]);
export const committees: Link = words("ayurveda/home", "Home page: headings and labels", { label: "Committees of the faculty (PDF)", href: page("docs/Reconstituted%20Committees%20FIMS_July%202025.pdf") });

/** The hospital's own documents, shown with the hospital in the learning journey. */
export const hospitalDocuments: Link[] = words("ayurveda/hospital", "Hospital", [
  { label: "Outpatient services", href: page("docs/IMS-opd.pdf") },
  { label: "Inpatient services", href: page("docs/IMS-IPD.pdf") },
  { label: "Laboratory and investigations", href: page("docs/Laboratory-Investigations.pdf") },
  { label: "Procedures", href: page("docs/Procedures.pdf") },
]);

/* ── Albums ────────────────────────────────────────────────────────── */
/** The official photographs that belong to no news entry. Each album opens below the row of news. Files are in media/schools/ayurveda/photos. */
export const albums: { title: string; text?: string; link?: Link; photos: Shot[] }[] = words("ayurveda/home", "Home page: headings and labels", [
  {
    title: "In class and in the laboratory",
    photos: [
      { file: "ims-events2.webp", alt: "Three students studying a model of the heart" }, { file: "ims-heroImg.webp", alt: "A student at a mortar and pestle" },
      { file: "ims-events1.webp", alt: "Students along a bench of anatomical models" }, { file: "ims-events3.webp", alt: "Two students examining a dried drug" },
      { file: "PHD-Ayurveda-Dravya-Guna.webp", alt: "Students at a row of microscopes" }, { file: "PHD-Ayurveda-Kayachikitsa.webp", alt: "Students grinding ingredients in mortars" },
      { file: "about-img2.webp", alt: "Students at a microscope and with a specimen jar" }, { file: "about-banner2.webp", alt: "A student looking through a microscope" },
      { file: "ims-events4.webp", alt: "A teacher explaining in front of a screen" }, { file: "ims-events5.webp", alt: "A speaker addressing a full auditorium" },
      { file: "ims-events7.webp", alt: "A guest speaking at a lectern" }, { file: "ims-events8.webp", alt: "Students at the National Zoological Park" },
    ],
  },
  {
    title: "Gold medallist students",
    photos: [1, 2, 3, 4].map((n) => ({ file: `gms-${n}.webp`, alt: "A student receiving a gold medal at the convocation" })),
  },
  {
    title: "Awards and achievements",
    text: "FIMS students have received a total of 38 awards in research and extracurricular events. Faculty members have also been awarded at national and international levels for their work in the field of Ayurveda.",
    link: { label: "NCISM credentials and awards", href: page("ncism_credentials.html") },
    photos: [1, 2, 3, 4, 5, 7, 8].map((n) => ({ file: `award-${n}.webp`, alt: "Students and teachers of the faculty at an award ceremony" })),
  },
  {
    title: "Medical camps",
    text: "Farrukhnagar, 25 April 2025. Harsaru, 1 April 2025. Dhankot, 6 December 2024. Iqbalpur, 4 December 2024. Kapashera, 11 September 2024.",
    link: { label: "Reports of the camps", href: page("outreach-campus/index.html") },
    photos: [
      { file: "ims-outreach-5.jpg", alt: "The medical camp in Farrukhnagar, Gurugram" }, { file: "ims-outreach-4.jpg", alt: "Doctors at the medical camp in Harsaru, Gurugram" }, { file: "ims-outreach-2.jpg", alt: "The team of the medical camp in Dhankot" },
      { file: "ims-outreach-1.jpg", alt: "Patients being registered at the medical camp in Iqbalpur" }, { file: "ims-outreach-3.jpg", alt: "Doctors seeing patients at the medical camp in Kapashera" },
    ],
  },
]);
