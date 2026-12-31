/**
 * What the Faculty of Dental Sciences says about itself, used by its home page (src/pages/dental.astro) and by the pages below it.
 * All of it is from sgtuniversity.ac.in/dental and the university's pages, read 29 to 31 Dec 2026.
 */
import { impact, live } from "@/data/site";
import { rankings, session } from "@/data/admission-open";
import { own } from "./pages";
import dean from "@/media/dental/people/dean-sumit-singh-phukela.jpg";

export const deanPhoto = dean;

type Img = { default: ImageMetadata };
const glob = (files: Record<string, Img>) => (name: string) => {
  const hit = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!hit) throw new Error(`dental: missing image ${name}`);
  return hit[1].default;
};
export const clinicPhoto = glob(import.meta.glob<Img>("../media/dental/clinic/*", { eager: true }));
export const lifePhoto = glob(import.meta.glob<Img>("../media/dental/life/*", { eager: true }));
export const mark = glob(import.meta.glob<Img>("../media/dental/{marks,partners,recruiters,alumni}/*", { eager: true }));
export const newsPhoto = glob(import.meta.glob<Img>("../media/dental/news/*", { eager: true }));
export const platePhoto = glob(import.meta.glob<Img>("../media/dental/plates/*", { eager: true }));
export const programmePhoto = glob(import.meta.glob<Img>("../media/dental/programme/*", { eager: true }));
/* one clear face for each tooth, cut from the photographs in clinic/ and programme/ */
export const toothPhoto = glob(import.meta.glob<Img>("../media/dental/teeth/*", { eager: true }));
export const facultyPhoto = glob(import.meta.glob<Img>("../media/dental/faculty/*", { eager: true }));

/** A page of sgtuniversity.ac.in/dental: our own page, without ".html"; its PDFs stay there. */
export const dn = (p: string) => (p.endsWith(".html") ? `/dental/${own(p)}` : live(`/dental/${p}`));
export const sessionLabel = session.replace("-", "–");

/* The BDS journey: six stops along the arch, from the programme page (Quick Facts, syllabus, admission) */
export const bdsStops = [
  {
    title: "Admission", tooth: "bds-admission.jpg", photo: "bds-students-prospectus.jpg",
    alt: "Two dental students in white coats reading the university prospectus outside the faculty building",
    points: ["10+2 with Physics, Chemistry and Biology", "A qualifying score in NEET", "Minimum age 17 years by December 31 of the admission year", "Centralised counselling based on NEET scores"],
  },
  {
    title: "Foundations", tooth: "bds-foundations.jpg", photo: "seminar-room.jpg",
    alt: "Students in white coats at a class in the faculty's seminar room",
    points: ["Human Anatomy, Physiology, Biochemistry", "Dental Anatomy, Embryology, Oral Histology", "General Pathology and Microbiology", "Dental Materials"],
  },
  {
    title: "Pre-clinical laboratory", tooth: "bds-preclinical.jpg", photo: "preclinical-bds.jpg",
    alt: "A BDS student in cap, mask and gloves working on a typodont at a pre-clinical lab bench",
    points: ["Specialised Dental Proficiency", "Principles of Medical Genetics"],
  },
  {
    title: "Clinics", tooth: "bds-clinics.jpg", photo: "omr-ug-clinic.jpg",
    alt: "Students treating patients in the undergraduate clinic",
    // the OMR department page: "Third year and final year clinical training programme is carried out in the UG clinic"
    points: ["Clinical and Surgical Expertise", "Third and final year clinical training in the UG clinic", "Case history, diagnosis, pulp vitality testing, radiographs"],
  },
  {
    title: "Internship", tooth: "bds-internship.jpg", photo: "mobile-van-child.jpg",
    alt: "A young dentist examining a boy in the dental chair of the mobile dental van",
    points: ["4 years, then a 1-year mandatory internship", "A rotatory internship, asked for at MDS admission"],
  },
  {
    title: "Practice", tooth: "bds-practice.jpg", photo: "tmj-clinic.jpg",
    alt: "A dentist examining a patient's jaw joint in the TMJ clinic",
    points: ["General Dentist, Orthodontist, Periodontist, Endodontist", "Prosthodontist, Oral Surgeon, Pediatric Dentist", "Public Health Dentist, Dental Researcher, Dental Educator"],
  },
];

/*
 * MDS, nine specialities, from each programme page (Quick Facts, course text and syllabus).
 * Fees are "INR … (Per Annum)" as on the programme pages; the 2024-25 fee PDF shows "-" for MDS, so the pages are used.
 */
export type Mds = { id: string; name: string; focus: string; fee: string; seats: string; entry: string; covers: string[]; page: string; photo: string; alt: string };
export const mdsList: Mds[] = [
  {
    id: "endo", name: "Conservative Dentistry and Endodontics", photo: "mds-endo.jpg", alt: "Two postgraduates in scrubs treating a young patient at a dental chair",
    focus: "Prevent and treat diseases and injuries affecting the hard tissues and pulp of the tooth, and restore teeth to their form, function and appearance.",
    fee: "₹13,00,000", seats: "6", entry: "BDS with 50%, 1-year rotatory internship, NEET MDS",
    covers: ["Advanced dental anatomy and histology", "Techniques in Operative Dentistry", "Comprehensive endodontics", "Aesthetic dentistry principles"],
    page: "programmes/mds-in-conservative-dentistry-and-endodontics.html",
  },
  {
    id: "omfs", name: "Oral and Maxillofacial Surgery", photo: "omfs-patient.jpg", alt: "A patient in a scrub cap being examined with a mouth mirror",
    focus: "The diagnosis and surgical treatment of diseases, injuries, and defects affecting the human jaws and associated oral and facial structures.",
    fee: "₹15,00,000", seats: "6", entry: "BDS, NEET, centralised counselling",
    covers: ["Trauma care, tumour excision and reconstructive surgery", "Local and general anaesthesia", "Surgical interventions for jaw alignment", "Congenital and acquired facial deformities"],
    page: "programmes/mds-in-oral-and-maxillofacial-surgery.html",
  },
  {
    id: "omr", name: "Oral Medicine and Radiology", photo: "omr-student.jpg", alt: "A smiling student in a scrub cap beside a dental chair",
    focus: "Diagnostic methods for diseases of the oral tissues, and the science of radiology: using X-rays to diagnose and treat orofacial diseases.",
    fee: "₹3,00,000", seats: "6", entry: "BDS, NEET MDS, centralised counselling",
    covers: ["Oral and maxillofacial radiology", "Oral oncology", "Temporomandibular disorders and orofacial pain", "Ultrasonography, CT, MRI and DEXA with SGT Medical Hospital"],
    page: "programmes/mds-in-oral-medicine-and-radiology.html",
  },
  {
    id: "opath", name: "Oral Pathology and Microbiology", photo: "mds-opath.jpg", alt: "Two students in white coats holding a typodont and a toothbrush",
    focus: "The pathogenesis and diagnosis of oral diseases and the microbiology of oral infections.",
    fee: "₹2,00,000", seats: "2", entry: "BDS, NEET MDS",
    covers: ["Oral Pathology", "Histopathology", "Immunopathology", "Molecular Pathology"],
    page: "programmes/mds-in-oral-pathology-and-microbiology.html",
  },
  {
    id: "ortho", name: "Orthodontics & Dentofacial Orthopedics", photo: "mds-ortho.jpg", alt: "A student showing a patient an X-ray film in the orthodontics clinic",
    focus: "Diagnosing, preventing, and treating malocclusions and dentofacial abnormalities.",
    fee: "₹13,00,000", seats: "6", entry: "BDS, NEET MDS, centralised counselling",
    covers: ["Fixed Orthodontics", "Orthodontic Biomechanics", "Surgical Orthodontics", "Cleft Lip and Palate Management"],
    page: "programmes/mds-in-orthodontics-and-dentofacial-orthopedics.html",
  },
  {
    id: "pedo", name: "Paediatric and Preventive Dentistry", photo: "mds-pedo.jpg", alt: "Rows of students at the benches of a pre-clinical laboratory",
    focus: "Children's dental care and the prevention of dental diseases: child psychology, behaviour management and preventive techniques.",
    fee: "₹8,00,000", seats: "6", entry: "NEET qualified",
    covers: ["Fundamentals of Pediatric Dentistry", "Preventive Dentistry", "Behaviour Management", "Clinical Pediatric Dentistry"],
    page: "programmes/mds-in-paediatric-and-preventive-dentistry.html",
  },
  {
    id: "perio", name: "Periodontology", photo: "mds-perio.jpg", alt: "A clinician treating a patient under a dental operating microscope",
    focus: "The health and diseases of the structures that support and anchor teeth, and of the oral mucosa.",
    fee: "₹7,00,000", seats: "6", entry: "BDS, 1-year rotatory internship, NEET MDS",
    covers: ["Clinical Periodontology", "Surgical Techniques", "Implantology", "Research Methodology"],
    page: "programmes/mds-in-periodontology.html",
  },
  {
    id: "prostho", name: "Prosthodontics and Crown & Bridge", photo: "mds-prostho.jpg", alt: "A postgraduate in blue scrubs treating a patient at the chair",
    focus: "Restoring and replacing missing teeth and associated oral structures: crowns, bridges, dentures and implants.",
    // the page gives no intake, and says "Applicants may be required to take an entrance exam conducted by the university or other relevant auth[orities]" where the other MDS pages say NEET MDS
    fee: "₹12,00,000", seats: "[TO CONFIRM]", entry: "BDS with a one-year internship; entrance exam [TO CONFIRM]",
    covers: ["Crown and Bridge Prosthodontics", "Removable Prosthodontics", "Maxillofacial Prosthetics", "Implant Dentistry"],
    page: "programmes/mds-in-prosthodontics-crown-and-bridge.html",
  },
  {
    id: "phd", name: "Public Health Dentistry", photo: "mds-phd.jpg", alt: "Students in caps and masks working on typodonts at a laboratory bench",
    focus: "The prevention and control of dental diseases across populations, at both community and government levels.",
    fee: "₹3,50,000", seats: "2", entry: "BDS, NEET MDS, centralised counselling",
    covers: ["Dental Epidemiology", "Health Promotion", "Community Dentistry", "Dental Healthcare Policy and Administration"],
    page: "programmes/mds-in-public-health-dentistry.html",
  },
];

/* PhD, nine specialities: each programme page's own opening line. Fee, duration and eligibility are the same on all nine. */
export const phdList = [
  { name: "Oral and Maxillofacial Surgery", note: "Advancing the surgical treatment of diseases, injuries, and defects affecting the oral and facial regions.", page: "programmes/phd-in-oral-and-maxillofacial-surgery.html" },
  { name: "Oral Medicine and Radiology", note: "Diagnosing and managing oral diseases through sophisticated imaging techniques.", page: "programmes/phd-in-oral-medicine-and-radiology.html" },
  { name: "Orthodontics & Dentofacial Orthopedics", note: "Diagnosing and treating dental and facial irregularities.", page: "programmes/phd-in-orthodontics-and-dentofacial-orthopedics.html" },
  { name: "Paediatric and Preventive Dentistry", note: "Research in child psychology, preventive strategies and treatment for pediatric patients.", page: "programmes/phd-in-paediatric-and-preventive-dentistry.html" },
  { name: "Periodontology", note: "Studying and treating periodontal diseases; therapies and preventive strategies.", page: "programmes/phd-in-periodontology.html" },
  { name: "Conservative Dentistry and Endodontics", note: "Pulp pathology, root canal treatment methods and tooth preservation.", page: "programmes/phd-in-conservative-dentistry-and-endodontics.html" },
  { name: "Oral Pathology and Microbiology", note: "Oral cavity diseases and the microbiological factors underlying them.", page: "programmes/phd-in-oral-pathology-and-microbiology.html" },
  { name: "Public Health Dentistry", note: "Public health policies, epidemiology and preventive strategies for community dental health.", page: "programmes/phd-in-public-health-dentistry.html" },
  { name: "Prosthodontics and Crown & Bridge", note: "Tooth restoration and replacement: prosthodontic theory, material science and clinical techniques.", page: "programmes/phd-in-prosthodontics-and-crown-&-bridge.html" },
];
/* from the PhD Thesis register on the PhD Periodontology page (completed theses) */
export const theses = [
  { short: "Periodontitis and blood groups", who: "Dr. Amit Bhardwaj", guide: "Dr. Sujata Massamatti", year: "2014", topic: "To Determine and Correlate the Chronic Periodontitis status and Blood Groups in two major ethnic groups of Indian Populations" },
  { short: "HPV in periodontitis, by real-time PCR", who: "Dr. Vidushi Sheokand", guide: "Dr. Amit Bhardwaj", year: "2017", topic: "Detection of Human Papilloma Virus in Chronic Periodontitis Patients in association with Pre-malignant Disorders and Oral Squamous Cell Carcinoma by using Real-Time Polymerase Chain Reaction" },
  { short: "Root planing with loupes and microscope", who: "Dr. Neha Saksena", guide: "Dr. Amit Bhardwaj", year: "2017", topic: "Comparative Evaluation of root planning Procedure in Periodontitis Patients Using Magnification Loupes, Surgical Operating Microscope and Unaided Vision techniques" },
];

/* ── Faculty: the About page's "Meet Your Professors", in its order ── */
/*
 * Names and designations as on the site, with only spacing and capitals tidied:
 * a stray trailing "S" after three names ("Dr.Babita Rani S", "Dr.Mahima Shokhanda S",
 * "Dr.Farheen Fatima S") is dropped, and "READER" / "Senior Lecture" / "Senior lecturer"
 * are written "Reader" / "Senior Lecturer". Each photo is the one the About page shows
 * against that name (checked one by one against the downloaded files).
 */
export const depts = {
  prostho: { name: "Prosthodontics, Crown & Bridge and Implantology", code: "PROS", page: "departments/prosthodontics-crown-&-bridge-and-implantology.html" },
  ortho: { name: "Orthodontics & Dentofacial Orthopedics", code: "ORTH", page: "departments/orthodontics-and-dentofacial-orthopedics.html" },
  omr: { name: "Oral Medicine & Radiology", code: "OMR", page: "departments/oral-medicine-and-radiology.html" },
  perio: { name: "Periodontology", code: "PERI", page: "departments/periodontology-and-oral-implantology.html" },
  endo: { name: "Conservative Dentistry & Endodontics", code: "ENDO", page: "departments/conservative-dentistry-and-endodontics.html" },
  pedo: { name: "Pediatric and Preventive Dentistry", code: "PEDO", page: "departments/pediatric-and-preventive-dentistry.html" },
  phd: { name: "Public Health Dentistry", code: "PHD", page: "departments/public-health-dentistry.html" },
  omfs: { name: "Oral & Maxillofacial Surgery", code: "OMFS", page: "departments/oral-and-maxillofacial-surgery.html" },
  // the Departments index; the About page calls it "Oral Pathology & Microbiology & Forensic Odontology"
  opath: { name: "Oral & Maxillofacial Pathology and Oral Microbiology", code: "OPATH", page: "departments/oral-pathology-microbiology-and-forensic-odontology.html" },
} as const;
export type DeptId = keyof typeof depts;
export const facultyRows: [string, string, DeptId, string][] = [
  ["Dr. Anil Gupta", "HOD & Professor", "pedo", "anil-gupta.jpg"],
  ["Dr. Shalu Verma", "Professor", "pedo", "shalu-verma.jpg"],
  ["Dr. Shalini Garg", "Professor", "pedo", "shalini-garg.jpg"],
  ["Dr. Rini Chacko", "Assistant Professor", "pedo", "rini-chacko.jpg"],
  ["Dr. Vishal Sharma", "Reader", "pedo", "vishal-sharma.jpg"],
  ["Dr. Savreen Kaur", "Senior Lecturer", "pedo", "savreen-kaur.jpg"],
  ["Dr. Vashi Narula", "Assistant Professor", "pedo", "vashi-narula.jpg"],
  ["Dr. Saloni Kanodia", "Assistant Professor", "pedo", "saloni-kanodia.jpg"],
  ["Dr. Babita Rani", "Reader", "pedo", "babita-rani-s.jpg"],
  ["Dr. Mahima Shokhanda", "Assistant Professor", "pedo", "mahima-shokhanda-s.jpg"],
  ["Dr. Sumeet Sharma", "Professor & HOD", "endo", "sumeet-sharma.jpg"],
  ["Dr. Mamta Singla", "Professor", "endo", "mamta-singla.jpg"],
  ["Dr. Ankita Sharma", "Reader", "endo", "ankita-sharma.jpg"],
  ["Dr. Ashtha Arya", "Professor", "endo", "ashtha-arya.jpg"],
  ["Dr. Akanksha Joon", "Reader", "endo", "akanksha-joon.jpg"],
  ["Dr. Drishti Palwankar", "Reader", "endo", "drishti-palwankar.jpg"],
  ["Dr. Unnati Nautiyal", "Senior Lecturer", "endo", "unnati-nautiyal.jpg"],
  ["Dr. Devna Sharma", "Senior Lecturer", "endo", "devna-sharma.jpg"],
  ["Dr. Gunjan Chawla", "Senior Lecturer", "endo", "gunjan-chawla.jpg"],
  ["Dr. Megha Gugnani", "Reader", "endo", "megha-gugnani.jpg"],
  ["Dr. Mayank Sachdeva", "Senior Lecturer", "endo", "mayank-sachdeva.jpg"],
  ["Dr. Farheen Fatima", "Senior Lecturer", "endo", "farheen-fatima-s.jpg"],
  ["Dr. Varun Arya", "Head & Professor", "omfs", "varun-arya.jpg"],
  ["Dr. Jitender Kumar", "Professor", "omfs", "jitender-kumar.jpg"],
  ["Dr. Monika Tanwar", "Associate Professor", "omfs", "monika-tanwar.jpg"],
  ["Dr. Minerva Singh", "Associate Professor", "omfs", "minerva-singh.jpg"],
  ["Dr. Karandeep Singh", "Associate Professor", "omfs", "karandeep-singh.jpg"],
  ["Dr. Apna", "Assistant Professor", "omfs", "apna.jpg"],
  ["Dr. Vijaya Chalikkad Ravi", "Assistant Professor", "omfs", "vijaya-chalikkad-ravi.jpg"],
  ["Dr. Sanindhya Saxena", "Assistant Professor", "omfs", "sanindhya-saxena.jpg"],
  ["Dr. Shradha Somvanshi", "Assistant Professor", "omfs", "shradha-somvanshi.jpg"],
  ["Dr. Rani", "Assistant Professor", "omfs", "rani.jpg"],
  ["Dr. Puneeta Vohra", "Prof and Head", "omr", "puneeta-vohra.jpg"],
  ["Dr. Astha Chaudhry", "Prof and Director CEAPS", "omr", "astha-chaudhry.jpg"],
  ["Dr. Komal Sharma", "Reader", "omr", "komal-sharma.jpg"],
  ["Dr. Sukriti Tripathi", "Reader", "omr", "sukriti-tripathi.jpg"],
  ["Dr. Suman", "Reader", "omr", "suman.jpg"],
  ["Dr. A. Srividya", "Reader", "omr", "a-srividya.jpg"],
  ["Dr. Bhawna Saini", "Senior Lecturer", "omr", "bhawna-saini.jpg"],
  ["Dr. Jyoti Sharma", "Senior Lecturer", "omr", "jyoti-sharma.jpg"],
  ["Dr. Priyanka", "Senior Lecturer", "omr", "priyanka.jpg"],
  ["Dr. Sumridhi Aggarwal", "Senior Lecturer", "omr", "sumridhi-aggarwal.jpg"],
  ["Dr. Aparna Dave", "Professor & HOD", "opath", "aparna-dave.jpg"],
  ["Dr. Mohit Sharma", "Professor", "opath", "mohit-sharma.jpg"],
  ["Dr. Radhika Nagpal", "Professor", "opath", "radhika-nagpal.jpg"],
  ["Dr. Pulin Saluja", "Professor", "opath", "pulin-saluja.jpg"],
  ["Dr. Tarun Kumar", "Professor & HOD", "ortho", "tarun-kumar.jpg"],
  ["Dr. Santosh Kumar", "Professor", "ortho", "santosh-kumar.jpg"],
  ["Dr. Namrata Dogra", "Professor & Associate Dean", "ortho", "namrata-dogra.jpg"],
  ["Dr. Apurva Pathak", "Reader", "ortho", "apurva-pathak.jpg"],
  ["Dr. Deepika", "Assistant Professor", "ortho", "deepika.jpg"],
  ["Dr. Shivani Kumari", "Reader", "ortho", "shivani-kumari.jpg"],
  ["Dr. Anamika", "Assistant Professor", "ortho", "anamika.jpg"],
  ["Dr. Neelima Singh", "Assistant Professor", "ortho", "neelima-singh.jpg"],
  ["Dr. Dolma Ganz", "Assistant Professor", "ortho", "dolma-ganz.jpg"],
  // the photo file is "Dr. Rishab.jpeg": spelling of the name to confirm
  ["Dr. Risheb Nagill", "Assistant Professor", "ortho", "risheb-nagill.jpg"],
  ["Dr. Meenakshi Chopra", "Professor & Head", "phd", "meenakshi-chopra.jpg"],
  ["Dr. Navodita Jamwal", "Assistant Professor", "phd", "navodita-jamwal.jpg"],
  ["Dr. Shourya Tandon", "Professor", "phd", "shourya-tandon.jpg"],
  // the photo file is "Surbhi-goal.jpg": to confirm it is Dr. Shubhi Goel (it is not Dr. Surbhi Priyadarshi's photo)
  ["Dr. Shubhi Goel", "Associate Professor", "phd", "shubhi-goel.jpg"],
  ["Dr. Rangoli Srivastava", "Assistant Professor", "phd", "rangoli-srivastava.jpg"],
  ["Dr. Surbhi Priyadarshi", "Reader", "phd", "surbhi-priyadarshi.jpg"],
  ["Dr. Amit Sharma", "Tutor", "phd", "amit-sharma.jpg"],
  ["Dr. Ankita Thakur", "Tutor", "phd", "ankita-thakur.jpg"],
  ["Dr. Vidushi Sheokand", "Professor & HOD", "perio", "vidushi-sheokand.jpg"],
  ["Dr. Amit Bhardwaj", "Professor & Director PhD Programmes, SGTU", "perio", "amit-bhardwaj.jpg"],
  ["Dr. Shalini Kapoor", "Professor & Director R&D, SGTU", "perio", "shalini-kapoor.jpg"],
  ["Dr. Shilpa Kamra", "Reader", "perio", "shilpa-kamra.jpg"],
  ["Dr. Sunpreet Kaur", "Reader", "perio", "sunpreet-kaur.jpg"],
  ["Dr. Anurag Bhatnagar", "Reader", "perio", "anurag-bhatnagar.jpg"],
  ["Dr. Shagun", "Reader", "perio", "shagun.jpg"],
  ["Dr. Sumit Singh Phukela", "Dean & Professor", "prostho", "sumit-singh-phukela.jpg"],
  ["Dr. Bharti Raina", "Reader", "prostho", "bharti-raina.jpg"],
  ["Dr. Bhupender Yadav", "Professor and Head", "prostho", "bhupender-yadav.jpg"],
  ["Dr. Jaiveer Yadav", "Reader", "prostho", "jaiveer-yadav.jpg"],
  ["Dr. Puja Malhotra", "Professor", "prostho", "puja-malhotra.jpg"],
  ["Dr. Reshu Sanan", "Professor", "prostho", "reshu-sanan.jpg"],
  ["Dr. Pankaj Kumar Ritwal", "Reader", "prostho", "pankaj-kumar-ritwal.jpg"],
  ["Dr. Diksha Singh", "Reader", "prostho", "diksha-singh.jpg"],
  ["Dr. Ananya Kothe", "Assistant Professor", "prostho", "ananya-kothe.jpg"],
  ["Dr. Kunal Nischal", "Assistant Professor", "prostho", "kunal-nischal.jpg"],
  ["Dr. Divya", "Assistant Professor", "prostho", "divya.jpg"],
  ["Dr. Varsha", "Assistant Professor", "prostho", "varsha.jpg"],
  ["Dr. Vishal Singh Bhadouria", "Assistant Professor", "prostho", "vishal-singh-bhadouria.jpg"],
  ["Dr. Udita Choudhry", "Assistant Professor", "prostho", "udita-choudhry.jpg"],
];
export const confirmPhoto = new Set(["Dr. Shubhi Goel", "Dr. Risheb Nagill"]);
export const faculty = facultyRows.map(([name, role, dept, file]) => ({ name, role, dept, photo: facultyPhoto(file), doubt: confirmPhoto.has(name) }));
export const deptCount = (id: DeptId) => faculty.filter((f) => f.dept === id).length;
export const facultyFilters = (["prostho", "endo", "ortho", "omr", "omfs", "pedo", "phd", "perio", "opath"] as DeptId[]).map((id) => ({ id, label: depts[id].name, n: deptCount(id) }));

/* ── Departments: the index order, each head from the About page, three points from the department's own page ── */
export const deptChart: { id: DeptId; head: string; role: string; does: string; points: string[]; photo?: string; alt?: string }[] = [
  {
    id: "prostho", photo: "prosthodontics-lab.jpg", alt: "Students at the benches of the prosthodontics laboratory", head: "Dr. Bhupender Yadav", role: "Professor and Head",
    does: "Replacing lost or missing teeth and their surrounding structures: the “Architect of the mouth.”",
    points: ["Implants, full dentures, removable partial dentures", "Crowns, veneers, laminates, bridges", "Splints/stents and obturators"],
  },
  {
    id: "ortho", photo: "mds-ortho.jpg", alt: "A student showing a patient an X-ray film", head: "Dr Tarun Kumar", role: "Professor & HOD",
    does: "‘Orthodontics’ the first specialty of dentistry, treating not just the dentition but the face as a whole.",
    points: ["Clear Aligner treatment, invisible braces, functional appliances", "Orthognathic surgeries, TADs, cleft lip and palate", "Computerized cephalometric software (Nemoceph)"],
  },
  {
    id: "omr", photo: "omr-pg-clinic.jpg", alt: "Postgraduates reading a radiograph on a wall viewer in the PG clinic", head: "Dr. Puneeta Vohra", role: "Prof and Head",
    does: "Diagnosis and nonsurgical management of disorders affecting the oral and maxillofacial region.",
    points: ["Tobacco Cessation Clinic and TMJ Clinic", "Intra oral and extra oral radiology sections", "High Tech CBCT: Planmeca Promax 3D Proface"],
  },
  {
    id: "perio", photo: "periodontology-department.jpg", alt: "Faculty and students of the Department of Periodontology", head: "Dr. Vidushi Sheokand", role: "Professor & HOD",
    does: "Diagnosis and treatment of gum diseases, from basic scaling and polishing to advanced surgery.",
    points: ["Crown lengthening, root coverage, flap surgeries", "Bone grafting and guided tissue regeneration", "Dental implants"],
  },
  {
    id: "endo", photo: "endodontics-teaching.jpg", alt: "A teacher guiding two postgraduates at a treatment bench", head: "Dr Sumeet Sharma", role: "Professor & HOD",
    does: "Conservative and endodontic procedures for UG and PG training, with original research in the dissertations.",
    points: ["Centre for Microscope Enhanced Dentistry, January 2019", "Endovac, EndoActivator and ultrasonic irrigation", "A ceramic and metal casting lab for inlays, onlays and crowns"],
  },
  {
    id: "pedo", photo: "schools-oral-health.jpg", alt: "School children with oral health posters, with faculty dentists of the outreach programme", head: "Dr. Anil Gupta", role: "HOD & Professor",
    does: "The oral health of infants, children, adolescents and people with special health care needs.",
    points: ["Established in 2002", "Play therapy room, isolation clinic and minor O.T.", "Conscious sedation unit; RVG, pulp tester, apex locator"],
  },
  {
    id: "phd", photo: "public-health-outreach.jpg", alt: "Children and faculty dentists at a community oral health camp", head: "Dr. Meenakshi Chopra", role: "Professor & Head",
    does: "Prevention and promotion of oral health through organized community efforts.",
    points: ["Peripheral centres at Basai and in Delhi; Blind School, Delhi", "Mobile Dental Van, portable chair and X-ray", "Outreach camps with the public relations department"],
  },
  {
    id: "omfs", photo: "omfs-patient.jpg", alt: "A patient in a scrub cap being examined with a mouth mirror", head: "Dr. Varun Arya", role: "Head & Professor",
    does: "From exodontia and impactions under local anaesthesia to TMJ ankylosis and cleft lip & palate surgery under GA.",
    points: ["Nav Muskaan: Cleft & Craniomaxillofacial Centre", "Fibreoptic video endoscope and oscillating saw", "Separate UG and PG sections"],
  },
  {
    id: "opath", photo: "oral-pathology-department.jpg", alt: "Two students holding a typodont and a toothbrush", head: "Dr. Aparna Dave", role: "Professor & HOD",
    does: "Cytopathological and histopathological reports for premalignant and malignant lesions, cysts and tumours.",
    points: ["Histopathology lab, research lab, clinical hematology", "Cryostat and automatic tissue processor", "Semi-automatic microtome and stereomicroscope"],
  },
];
export const headPhoto = (name: string) => faculty.find((f) => f.name.replace("Dr ", "Dr. ") === name.replace("Dr ", "Dr. "))!.photo;
/* ── Clinics and centres: the lightbox ── */
export const centres = [
  {
    name: "Centre of Excellence for Promoting Oral Health through Schools",
    depts: "Pediatric and Preventive Dentistry, Public Health Dentistry, Orthodontics & Dentofacial Orthopedics",
    points: ["Oral health examinations and treatments for school children", "Service delivery with the Mobile Dental Van", "Murals, pamphlets and e-content for schools"],
    shots: [{ file: "school-oral-health.jpg", alt: "Faculty dentists screening school children at a school oral health camp" }],
    page: "oral-health-schools-centre.html",
  },
  {
    name: "Centre of Excellence for Oral & Maxillofacial Implantology",
    depts: "Prosthodontics, Oral & Maxillofacial Surgery, Periodontology, Oral Medicine & Radiology",
    points: ["At Dental Xpertz, the Implant OT and the departments", "Digital & guided implant dentistry", "Hands-on workshops & CDE programs"],
    shots: [{ file: "implantology-centre-2.jpg", alt: "A faculty member presenting the implantology programme overview" }],
    page: "oral-maxillofacial-implantology-centre.html",
  },
  {
    name: "Centre of Excellence for Integrated Tobacco Control and Oral Health",
    depts: "Oral Medicine & Radiology, Public Health Dentistry, Oral Pathology, Oral & Maxillofacial Surgery",
    points: ["A Red & White Clinic for OPMD screening", "A Tobacco Cessation Clinic: behavioural and pharmacological help", "VELscope and laser ablation"],
    // the photo is the OMR PG clinic image (pg-clinic.webp); the sign in it reads "Red & White Lesion Clinic"
    shots: [{ file: "red-white-lesion-clinic.jpg", alt: "Postgraduates examining a patient beside the Red & White Lesion Clinic sign" }],
    page: "tobacco-control-and-oral-health.html",
  },
  {
    name: "Centre for Microscope Enhanced Dentistry",
    depts: "Conservative Dentistry & Endodontics, since January 2019",
    points: ["Multiple clinical dental operating microscopes and preclinical DOM", "Postgraduates learn to work under the microscope", "Detecting cracks, hidden canals and MB2 canals"],
    shots: [
      { file: "microscope-centre.jpg", alt: "A postgraduate working at a dental operating microscope" },
      { file: "microscope-centre-2.jpg", alt: "Clinicians treating a patient under the operating microscope" },
    ],
    page: "departments/conservative-dentistry-and-endodontics.html",
  },
];
/* ── The dean, from Meet the Dean and the home page ── */
export const deanAwards = [
  "Iconic Researcher Award, Scientific Laurels, 2 February 2026",
  "Award for Innovative Project, DST, Government of India, 19 February 2025",
  "Most Ambitious Researcher Award, Ministry of Corporate Affairs, March 2025",
  "Mentor Award for Research Project, Association of Indian Universities, November 2025",
  "YUKTI Innovation Award, Ministry of Education, November 2023",
  "Dental Innovation Award, Indian Dental Association, 25 March 2022",
];
export const deanAwardsMore = [
  "Research Excellence Award 2025, SGT University",
  "Award for Meritorious Service for Academic Excellence, SGT University, August 2025",
  "Research Innovation Award, July 2023",
  "Awards for Startup Projects in Panipat and Bhopal, 10 December 2022",
  "Outstanding Scientist Award, VD Good Professional Association, July 2022",
  "Innovation and Technology Award, SGT University, 24 August 2022",
  "Chancellor's Award, SGT University, 2017",
  "Excellence Service Award, SGT University, February 2013",
];

/* each award split into its name, who gave it, and the year */
export const award = (a: string) => {
  const year = a.match(/(19|20)\d{2}/g)?.pop() ?? "";
  const [title, ...rest] = a.split(", ");
  const by = rest.join(", ").replace(/,?\s*(\d{1,2}\s)?(January|February|March|April|May|June|July|August|September|October|November|December)?\s*(19|20)\d{2}$/, "").trim();
  return { year, title: title.replace(/\s+(19|20)\d{2}$/, ""), by };
};
export const deanTop = deanAwards.map(award).sort((a, b) => Number(b.year) - Number(a.year)), deanRest = deanAwardsMore.map(award);

/* ── News: from News & Events, in the page's order ── */
export const news = [
  // the story itself says 27 October; the list on the news page says 13 October
  { title: "Deeksharambh 2026: Orientation Programme for Newly Admitted MDS Students", date: "27 October 2026", file: "deeksharambh-2026.jpg", alt: "Guests and faculty on stage at the MDS orientation, Deeksharambh 2026", page: "news-and-events/orientation-programme-for-newly-admitted-mds-students.html" },
  { title: "Industry Advisory Board Meeting", date: "13 October 2026", file: "industry-advisory-board.jpg", alt: "Industry representatives and faculty around a meeting table", page: "news-and-events/industry-advisory-board-meeting.html", text: "Industry representatives and the Faculty members discussed how dental education can stay closer to the needs of the profession." },
  { title: "Special Recognition Award by the National Oral Health Programme (NOHP)", date: "6 August 2025", file: "nohp-recognition.jpg", alt: "Faculty members holding the NOHP special recognition award", page: "news-and-events/special-recognition-award-by-nohp.html" },
  { title: "National Oral Medicine and Radiology Day", date: "2 May 2025", file: "omr-day-2025.jpg", alt: "Students and faculty of Oral Medicine & Radiology at a table during the day's activities", page: "news-and-events/national-oral-medicine-and-radiology-day.html" },
  { title: "27th Indian Prosthodontic Society Postgraduate Convention at SGT University", date: "17 April 2025", file: "ips-pg-convention.jpg", alt: "Delegates on stage at the 27th IPS postgraduate convention", page: "news-and-events/27th-indian-prosthodontic-society-postgraduate-convention.html" },
  { title: "Elective Observership Program for students from Manipal University College, Melaka, Malaysia", date: "29 September 2024", file: "malaysia-elective.jpg", alt: "Visiting students from Malaysia with faculty", page: "news-and-events/Elective%20Observership%20Program%20For%20students%20from%20Manipal%20University%20College.html" },
];
/* ── FAQs: from the department FAQ pages, word for word (shortened only where marked …) ── */
export const faqs = [
  { q: "How many MDS and PhD places are there in Periodontology?", a: "Currently, the university is permitted to enroll six students per year under master’s program (MDS) and eight students per year under PhD program in the subject.", from: "Periodontology" },
  { q: "When does admission start for MDS and PhD?", a: "The Entrance test for admission in MDS is generally held in the month of December-Jan of the year of admission; followed by interview and Counseling. However, the classes start in the month of July in the year of admission. The Entrance test for admission in PhD is held in the month of July of the year of admission; followed by interview and Counselling. The classes start in the month of August every year.", from: "Periodontology" },
  { q: "How many places are there in Public Health Dentistry?", a: "Currently, the university is permitted to enrol two students per year under “Master of Dental Surgery” (MDS) and eight students per year under PhD program in the subject.", from: "Public Health Dentistry" },
  { q: "Is root canal treatment painful?", a: "Root canal treatment is a dental procedure used to treat infection at the centre of a tooth. Root canal treatment is not painful and can save a tooth that might otherwise have to be removed completely.", from: "Conservative Dentistry & Endodontics" },
  { q: "Is the white patch in my mouth a beginning of cancer?", a: "Any white or red patch in mouth should be seen with suspicion. Visit your dentist and get necessary investigations done to rule out any serious disease especially if it starts increasing in size or changes colour.", from: "Oral Medicine & Radiology" },
  { q: "Why do I feel a clicking sound from my jaw joint?", a: "Clicking from jaws is a result of problem in the jaw joint. This condition may arise as a result of overactivity of jaw muscle or some pathology in bones forming the joint. See your dentist at the earliest to avoid any progression of this disorder.", from: "Oral Medicine & Radiology" },
  { q: "What are dental implants?", a: "A dental implant by itself is not a tooth! A dental implant is a prosthesis. Essentially, it is a small titanium post/fixture that is inserted into the jawbone, on top of which, a single crown (cap), a fixed bridge, a partial denture, or full denture can be attached.", from: "Prosthodontics" },
  { q: "What is Orthodontics?", a: "Orthodontics is that branch of dentistry that deals with correction of malaligned teeth and jaws. Orthodontics helps in esthetic correction of face through creation of beautiful smiles.", from: "Orthodontics" },
];

/* ── Admissions, from the programme pages ── */
export const routes = [
  { level: "BDS", what: "4 years + 1 year internship", steps: ["10+2 with Physics, Chemistry and Biology", "NEET qualifying score", "Centralised counselling"] },
  { level: "MDS", what: "3 years, nine specialities", steps: ["BDS and the one-year rotatory internship", "NEET MDS", "Centralised counselling"] },
  { level: "PhD", what: "As per UGC norms", steps: ["MDS in the specialty with 55% marks", "Entrance test in July", "Interview and counselling"] },
];

/* ── Recognition. India Today's is the faculty's own; the other three are the university's ── */
export const indiaToday = rankings.find((r) => r.label === "National" && r.body.includes("dental"))!;
export const goodHealth = impact.sdgs.find((g) => g.sdg === 3)!;
export const honours = [
  { value: indiaToday.value, what: "Top dental colleges in India", by: "India Today, 2026", whose: "Faculty of Dental Sciences" },
  { value: "A+", what: "Accreditation grade", by: "NAAC", whose: "SGT University" },
  { value: goodHealth.rank, what: `In the world for ${goodHealth.name}`, by: "THE Impact Rankings 2026", whose: "SGT University" },
  { value: "Diamond", what: "Indian University Rating", by: "QS I-GAUGE", whose: "SGT University" },
];
export const figures = [
  { n: "2002", t: "Founded" }, { n: "100", t: "BDS seats a year" }, { n: "9", t: "MDS specialities" }, { n: "9", t: "Departments" }, { n: String(faculty.length), t: "Teachers" }, { n: "3", t: "Centres of Excellence" },
];
/* the hospitals under "Top Job Recruiters" on the MDS programme pages, where a logo is on hand */
// the best known first
export const recruiters = [["aiims.png", "AIIMS"], ["apollo.png", "Apollo Hospitals"], ["fortis.svg", "Fortis Healthcare"], ["max.png", "Max Healthcare"], ["medanta.png", "Medanta"], ["manipal-hospital.png", "Manipal Hospitals"]];
/* MoUs on the faculty's home page; Abbott is named as an industry partner in the faculty's blog */
export const partners = [["saveetha.png", "Saveetha Institute of Medical and Technical Sciences"], ["mgr.png", "Dr. M.G.R. Educational and Research Institute, Chennai"], ["yenepoya.png", "Yenepoya (Deemed-to-be) University"]];

export const mdsOf = (id: string) => mdsList.find((m) => m.id === id)!;

/* what the faculty's home page shows under Events, without dates there, then the dated news */
export type Shot = { src: ImageMetadata; title: string; alt: string; date?: string; text?: string; page?: string };
export const gallery: Shot[] = [
  { src: clinicPhoto("schools-oral-health.jpg"), title: "With school children and their oral health posters", alt: "School children in a corridor holding up oral health posters, with women of the outreach team" },
  ...news.slice(0, 1).map((n) => ({ src: newsPhoto(n.file), ...n })),
  { src: lifePhoto("dance.webp"), title: "On stage at the Department of Periodontology's evening", alt: "Students dancing in a line on a stage" },
  ...news.slice(3, 4).map((n) => ({ src: newsPhoto(n.file), ...n })),
  { src: lifePhoto("athletics.webp"), title: "Athletics on the university ground", alt: "Students running a race on a marked field on a misty morning" },
  ...news.slice(1, 3).map((n) => ({ src: newsPhoto(n.file), ...n })),
  { src: lifePhoto("stage.webp"), title: "Costume performance on the faculty's stage", alt: "Four students in costume posing on a stage" },
  ...news.slice(4).map((n) => ({ src: newsPhoto(n.file), ...n })),
  { src: lifePhoto("sashes.webp"), title: "Titles at the Department of Periodontology's evening", alt: "Six students in formal dress, some wearing sashes, holding folders on a stage" },
];

/* The learning journey, from the BDS syllabus, the department pages and the centres' pages */
export const stop = (t: string) => bdsStops.find((s) => s.title === t)!;
export const journey: { title: string; photo: string; alt: string; points: string[]; page?: string }[] = [
  { title: "Foundations", photo: "seminar-room.jpg", alt: stop("Foundations").alt!, points: ["Human Anatomy, Physiology, Biochemistry", "Dental Anatomy, Embryology, Oral Histology", "General Pathology, Microbiology, Dental Materials"] },
  { title: "Pre-clinical laboratory", photo: "preclinical-lab.jpg", alt: "Rows of students in caps and masks at pre-clinical lab benches", points: stop("Pre-clinical laboratory").points },
  { title: "Clinics", photo: "omr-ug-clinic.jpg", alt: "Students treating patients in the undergraduate clinic", points: stop("Clinics").points },
  { title: "Radiology", photo: "omr-pg-clinic.jpg", alt: "Postgraduates reading a radiograph on a wall viewer", points: deptChart.find((d) => d.id === "omr")!.points, page: depts.omr.page },
  { title: "Under the microscope", photo: "microscope-centre.jpg", alt: "A student at a dental operating microscope", points: centres[3].points, page: centres[3].page },
  { title: "Out to schools", photo: "mobile-van-child.jpg", alt: "A dentist showing a boy a model of teeth inside the mobile dental van", points: centres[0].points, page: centres[0].page },
  { title: "Implantology", photo: "periodontology-surgery.jpg", alt: "Dentists in masks and gloves operating on a patient", points: centres[1].points, page: centres[1].page },
  { title: "Tobacco cessation", photo: "tobacco-cessation-clinic.jpg", alt: "A dentist counselling a patient under a Tobacco and Oral Health poster", points: centres[2].points, page: centres[2].page },
  { title: "Research", photo: "workshop-bench.jpg", alt: "Faculty and students around a bench of dental materials", points: theses.map((t) => `${t.short} (PhD thesis, ${t.year})`), page: "programmes/phd-in-periodontology.html" },
  { title: "Internship", photo: "mobile-van-treatment.jpg", alt: "A dentist treating a patient inside the mobile dental van", points: stop("Internship").points },
];

/* Alumni, from the faculty's home page. It shows the mark of where each works, not a portrait */
export const alumni = [
  { name: "Dr. Agam Bhatnagar", at: "CEO, Etica Hospital and Research, Gurgaon", logo: "etica.webp", say: "I'm pleased to see how far the organization has come in terms of clinical exposure and research opportunities it offers the next generation of dental professionals. I commend the faculty and administration for developing such a top-notch institution." },
  { name: "Dr. Isha Duggal", at: "Centre for Dental Education and Research, AIIMS, New Delhi", logo: "alumni/aiims.webp", say: "My career has been greatly influenced by my undergraduate and graduate studies at SGT University's Faculty of Dental Sciences. The campus promoted holistic personality development in addition to academic success." },
  { name: "Dr. Ravinder Singh", at: "Deputy Superintendent of Police (DSP), Kurukshetra, Haryana", logo: "haryana-police.webp", say: "I am pleased to say that I attended SGT Dental College (Batch 2005) as a student. Academics and athletics, which are essential for students' physical and mental development, can be done in a great environment at this college." },
];

/* "Accreditations for Dental Sciences" on the faculty's home page, with the certificate and disclosures that are online */
export const approvals: [string, string, string?][] = [
  ["dental-council-of-india.webp", "Dental Council of India"], ["naac.webp", "NAAC A+", live("/about/docs/NAAC-certificate.pdf")], ["ugc.svg", "University Grants Commission"], ["government-of-haryana.webp", "Government of Haryana"],
  ["aiu.webp", "Association of Indian Universities"], ["qs-i-gauge.webp", "QS I-GAUGE Diamond"], ["iirf.webp", "IIRF"], ["iso.webp", "ISO certification"],
];

/* the enquiry: what a visitor may have finished, and wants to join */
export const finished = ["10+2 with PCB", "BDS", "MDS"], joins = ["BDS", ...mdsList.map((m) => `MDS in ${m.name}`), "PhD"];

/* the photograph for each PhD speciality is that of the same MDS speciality */
export const phdIds = ["omfs", "omr", "ortho", "pedo", "perio", "endo", "opath", "phd", "prostho"];
