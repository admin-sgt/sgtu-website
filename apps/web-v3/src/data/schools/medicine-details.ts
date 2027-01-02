/**
 * What a School has no field for: the 21 departments, the hospital, and the documents the National Medical Commission asks for.
 * From sgtuniversity.ac.in/medical (departments, nmc.html) and sgthospital.org, read 29 Dec 2026. The departments' texts are shortened;
 * heads named in them are left out, since the directory names others.
 */
import { words, wordsOfEach } from "@/lib/cms";
import { asset } from "./format";
import { live } from "@/data/site";

export type Department = { id: string; name: string; /** As the directory groups its teachers. */ area: string; text: string; facts?: string[]; photo: { file: string; alt: string; at?: string }; href: string };
const at = (id: string, name: string, area: string, page: string, photo: Department["photo"], text: string, facts?: string[]): Department => ({ id, name, area, text, facts, photo, href: live(`/medical/departments/${page}.html`) });

/**
 * Departments that care for one region or system of the body, from the head down. `at` is where the line meets the figure, and `labels`
 * are the names on the organ's own picture (media/schools/medicine/body and organs, under the department's id), all in parts of the picture.
 */
export type Bodily = Department & { part: string; organ: string; at: [number, number]; labels: [string, number, number][] };
export const bodily: Bodily[] = wordsOfEach("medicine/departments", [
  { ...at("psychiatry", "Psychiatry", "Psychiatry", "psychiatry", { file: "reading-scans", alt: "Two doctors at a computer, with scans of the brain on the screen behind them", at: "70% 40%" }, "Theoretical and clinical training together with patient care. The general outpatient clinic runs six days a week, with special clinics on their own days, and emergency care round the clock.", ["30 beds", "Works with the Department of Clinical Psychology"]), part: "Brain", organ: "The brain, seen from the right", at: [0.4722, 0.0345], labels: [["Frontal lobe", 0.78, 0.226], ["Parietal lobe", 0.2, 0.26], ["Temporal lobe", 0.387, 0.589], ["Occipital lobe", 0.056, 0.565], ["Cerebellum", 0.25, 0.758], ["Brainstem", 0.435, 0.84]] },
  { ...at("ent", "ENT", "ENT", "ent", { file: "ent-examination", alt: "A doctor examines a patient’s ear in the ENT department", at: "50% 40%" }, "Evaluation, diagnosis and treatment of disorders of the ear, nose and throat, with audiometry, impedance audiometry, oto-acoustic emission and BERA within the department.", ["30 beds", "Operating microscope and HD endoscopy"]), part: "Ear, nose and throat", organ: "Ear, nose and throat in a head of glass, seen from the side", at: [0.3914, 0.0794], labels: [["Outer ear", 0.6, 0.42], ["Nasal cartilage", 0.177, 0.5], ["Nasal concha", 0.29, 0.512], ["Tongue", 0.315, 0.63], ["Hyoid bone", 0.365, 0.7], ["Windpipe", 0.413, 0.86]] },
  { ...at("ophthalmology", "Ophthalmology", "Ophthalmology", "ophthalmology", { file: "eye-examination", alt: "An ophthalmologist examines a patient at the slit lamp" }, "Undergraduates and postgraduates learn eye care in the clinic and in the operating theatre.", ["Surgery for cataract, glaucoma, oculoplasty, squint and retina"]), part: "Eyes", organ: "The left eye with the muscles that move it", at: [0.4596, 0.0759], labels: [["Pupil", 0.43, 0.589], ["Iris", 0.516, 0.665], ["Sclera", 0.645, 0.742], ["Superior rectus", 0.6, 0.24], ["Lateral rectus", 0.84, 0.5], ["Superior oblique", 0.339, 0.115]] },
  { ...at("pulmonary-medicine", "Pulmonary Medicine", "Pulmonary Medicine", "pulmonary-medicine", { file: "ward-pair", alt: "Two students with a case file in the teaching ward" }, "Teaching for undergraduates and postgraduates beside a busy clinic: outpatients six days a week, special clinics, and emergency care round the clock.", ["30 beds"]), part: "Lungs and airways", organ: "The windpipe and its branches in lungs of glass, coloured by lobe", at: [0.3608, 0.2232], labels: [["Windpipe", 0.484, 0.097], ["Upper lobe", 0.379, 0.274], ["Middle lobe", 0.258, 0.6], ["Lower lobe", 0.847, 0.774], ["Left main bronchus", 0.613, 0.479]] },
  { ...at("general-medicine", "General Medicine", "General Medicine", "general-medicine", { file: "bedside-care", alt: "A doctor and a nurse attend to a patient at the bedside", at: "50% 35%" }, "Lectures, seminars, tutorials and practical classes for undergraduates; journal clubs, seminars and case presentations for postgraduates.", ["8 MD seats a year"]), part: "Heart, lungs, liver and stomach", organ: "Lungs, heart, liver, stomach and pancreas", at: [0.4861, 0.2388], labels: [["Heart", 0.565, 0.42], ["Lungs", 0.258, 0.242], ["Liver", 0.31, 0.66], ["Gallbladder", 0.358, 0.806], ["Stomach", 0.645, 0.75], ["Pancreas", 0.44, 0.85]] },
  { ...at("general-surgery", "General Surgery", "General Surgery", "general-surgery", { file: "operation", alt: "Surgeons at work in an operating theatre of SGT Hospital" }, "Minimal access, gastrointestinal, hepatobiliary and pancreatic, plastic and reconstructive, vascular, urological and cancer surgery, taught at the operating table and on the ward.", ["8 MS seats a year"]), part: "Abdomen", organ: "Stomach and intestines from the front", at: [0.4026, 0.374], labels: [["Stomach", 0.645, 0.161], ["Transverse colon", 0.5, 0.347], ["Ascending colon", 0.266, 0.5], ["Small intestine", 0.516, 0.56], ["Descending colon", 0.76, 0.52], ["Appendix", 0.325, 0.693], ["Gallbladder", 0.387, 0.242]] },
  { ...at("orthopaedics", "Orthopaedics", "Orthopaedics", "orthopaedics", { file: "resident-trio", alt: "Three young doctors of the faculty in white coats", at: "50% 25%" }, "Trauma and orthopaedic care from the patient’s arrival to full rehabilitation, with a modular operating theatre with laminar airflow.", ["Emergency services 24 hours a day"]), part: "Bones and joints", organ: "The lower spine, the hips and the thigh bones", at: [0.333, 0.7077], labels: [["Lumbar vertebra", 0.51, 0.165], ["Intervertebral disc", 0.5, 0.27], ["Hip bone", 0.306, 0.371], ["Sacrum", 0.52, 0.42], ["Hip joint", 0.29, 0.555], ["Femur", 0.7, 0.742]] },
  { ...at("dermatology", "Dermatology", "Dermatology", "dermatology", { file: "student-doctors", alt: "Three students of the faculty in white coats", at: "50% 25%" }, "The Dermatology and Aesthetic Centre at SGT Hospital offers medical and surgical care of skin and hair, with laser equipment.", ["Medical, surgical and laser treatment"]), part: "Skin", organ: "A block of skin with hair, glands, vessels and fat", at: [0.3538, 0.6272], labels: [["Hair", 0.66, 0.16], ["Epidermis", 0.089, 0.36], ["Dermis", 0.62, 0.62], ["Hair follicle", 0.17, 0.53], ["Sweat gland", 0.306, 0.62], ["Fat layer", 0.58, 0.84], ["Oil gland", 0.35, 0.545]] },
  { ...at("obstetrics-and-gynaecology", "Obstetrics & Gynaecology", "Obstetrics and Gynaecology", "obstetrics-and-gynaecology", { file: "obstetric-ward", alt: "A senior doctor teaches students at a patient’s bed", at: "50% 60%" }, "Emergencies, high-risk pregnancies and gynaecological disorders, with medical backup round the clock, continuous electronic foetal monitoring and a tertiary-care neonatal ICU.", ["Family Welfare Clinic"]), part: "Pelvis", organ: "Womb, tubes and ovaries, opened from the front", at: [0.4694, 0.4626], labels: [["Uterus", 0.395, 0.339], ["Lining of the uterus", 0.52, 0.24], ["Fallopian tube", 0.129, 0.137], ["Ovary", 0.79, 0.33], ["Cervix", 0.45, 0.589]] },
], (d) => d.id, (d) => `Department: ${d.name}`, ["area"]);

/** Departments that belong to no single organ, as the medical course groups them. */
export const academic: { title: string; note: string; items: Department[] }[] = words("medicine/home", "Home page: headings and labels", [
  { title: "Pre-clinical sciences", note: "How the healthy body is built and works", items: [
    at("anatomy", "Anatomy", "Anatomy", "anatomy", { file: "anatomy-museum", alt: "Labelled specimens on the shelves of the anatomy museum" }, "Clinical and surgical anatomy, neuroanatomy and embryology, taught in the dissection hall, the histology laboratory and the museum.", ["Established in 2010", "Museum, dissection hall, histology and research laboratories"]),
    at("physiology", "Physiology", "Physiology", "physiology", { file: "lecture", alt: "First-year students in a lecture" }, "Clinically oriented teaching and research. The department also teaches the dental, physiotherapy and nursing courses.", ["Established in 2010", "More than 100 research papers published"]),
    at("biochemistry", "Biochemistry", "Biochemistry", "biochemistry", { file: "biochemistry-class", alt: "A teacher asks two students to the front of the lecture theatre" }, "Problem-based learning that trains critical thinking, and research in basic, applied and diagnostic biochemistry.", ["Problem-based learning"]),
  ] },
  { title: "Para-clinical sciences", note: "How disease arises, is recognised and is prevented", items: [
    at("pathology", "Pathology", "Pathology", "pathology", { file: "microscope", alt: "A student at a microscope in the laboratory" }, "The diagnostic basis of patient care, in haematology, cytology, clinical pathology, histopathology and transfusion medicine.", ["Established in 2010"]),
    at("microbiology", "Microbiology", "Microbiology", "microbiology", { file: "safety-cabinet", alt: "A scientist in protective clothing pipettes in a safety cabinet" }, "Theory, practice and research for MBBS, MD, M.Sc. and Ph.D. students in a department of several laboratories.", ["Bacteriology, virology, mycology, immunology and parasitology", "HIV laboratory and hospital infection control"]),
    at("pharmacology", "Pharmacology", "Pharmacology", "pharmacology", { file: "bedside-skills", alt: "Students practise at beds in the skills room" }, "Theoretical and practical training for MBBS, MD, M.Sc. and Ph.D. students, and research in all disciplines of pharmacology.", ["Established in 2010"]),
    at("forensic-medicine", "Forensic Medicine & Toxicology", "Forensic Medicine & Toxicology", "medicine-and-toxicology", { file: "ward-students", alt: "A student with a case file in the teaching ward" }, "Medical knowledge in the service of justice. The department trains undergraduates and postgraduates and carries out medico-legal duties.", ["Post-mortem and medico-legal examinations"]),
    at("community-medicine", "Community Medicine", "Community Medicine", "community-medicine", { file: "health-camp", alt: "Doctors and students examine villagers at a health camp" }, "Prepares students to be primary care physicians who answer to the needs of the community, including rural and underserved people.", ["Health camps and village outreach"]),
  ] },
  { title: "Care of the whole patient", note: "Work with every organ, age and ward", items: [
    at("pediatrics", "Pediatrics", "Pediatrics", "pediatrics", { file: "child-examination", alt: "A paediatrician listens to a child’s chest while the mother holds her" }, "Outpatients six days a week in three units, inpatient, emergency and critical care, newborn care and immunisation.", ["21-bed neonatal intensive care unit", "Clinics from nephrology to neurology"]),
    at("anesthesiology", "Anesthesiology", "Anesthesiology", "anesthesiology", { file: "anaesthesia", alt: "Anaesthetists care for a patient during an operation" }, "Care before, during and after surgery, resuscitation, intensive care and the relief of pain.", ["Round-the-clock anaesthesia service", "Life-support courses"]),
    at("emergency-medicine", "Emergency Medicine", "Emergency Medicine", "emergency-medicine", { file: "critical-care", alt: "Patients in monitored beds of a critical care unit" }, "Triage and acute care for trauma, poisoning and other medical and surgical emergencies, at any hour.", ["Started in 2023", "25 emergency beds"]),
    at("radio-diagnosis", "Radio Diagnosis", "Radio Diagnosis", "radio-diagnosis", { file: "mri", alt: "A patient is prepared for a scan at SGT Hospital" }, "Diagnostic imaging and intervention round the clock, from X-ray and ultrasound to CT, MRI and digital subtraction angiography.", ["Established in 2010", "6 MD seats a year"]),
  ] },
], ["items"]).map((g) => ({ ...g, items: wordsOfEach("medicine/departments", g.items, (d) => d.id, (d) => `Department: ${d.name}`, ["area"]) }));

/** sgthospital.org/about.html */
export const hospital = words("medicine/hospital", "Hospital", {
  site: "https://sgthospital.org/",
  links: [{ label: "About SGT Hospital", href: "https://sgthospital.org/about.html" }, { label: "Its departments", href: "https://sgthospital.org/department.html" }, { label: "Its doctors", href: "https://sgthospital.org/doctors.html" }],
  facts: [
    { title: "810 beds", text: "720 teaching beds, 61 critical care and 29 special beds." },
    { title: "Emergency, 24 hours", text: "25 beds, with specialists on call for every kind of emergency." },
    { title: "Seven kinds of intensive care", text: "Medicine, cardiac, neonatal, paediatric, surgical, burn and respiratory." },
    { title: "Imaging", text: "Digital X-ray, ultrasound, DEXA, mammography, DSA, MRI and CT." },
    { title: "Outpatients", text: "9 am to 4 pm, Monday to Saturday. 0124-2278187." },
    { title: "Blood bank", text: "Licensed, open 24 hours." },
  ],
});

export const dean = words("medicine/meet-the-dean", "Meet the dean", { phone: "0124-2278183", phoneHref: "tel:+911242278183", extensions: "4000 and 4001", email: "dean.fmhs@sgtuniversity.org", credentials: "MBBS, MS. Professor of General Surgery, with 39 years’ experience" });

/** sgtuniversity.ac.in/medical/nmc.html. Two entries there have no document behind them: "Status of Recognition of all courses" and "NMC Staff Attendance". */
const A = "/assets/docs/faculty/medical/nmc-information/", M = "/medical/docs/";
export const nmc = words("medicine/nmc", "NMC", {
  page: live("/medical/nmc.html"),
  groups: [
    { title: "College and recognition", items: [
      { label: "Information as per the NMC proforma", href: asset("/assets/docs/faculty/medical/PROFORMA FOR DISPLAY OF INFORMATION ON THE MEDICAL COLLEGE WEBSITE_Montly_Updation.pdf") },
      { label: "Affiliated university, Vice Chancellor and Chancellor", href: live("/medical/nmc-info/details-of-affiliated-university.html") },
      { label: "Dean and Medical Superintendent", href: live("/medical/nmc-info/details-of-dean-principal-and-medical-superintendent.html") },
      { label: "Public advisory", href: asset(`${A}public-advisory/Public Advisory.pdf`) },
    ] },
    { title: "Teachers and staff", items: [
      { label: "Faculty of the last three years", href: asset(`${A}Faculty Data Last Three Years 2023,2024 & 2025.pdf`) },
      { label: "Departments and their faculty", href: asset(`${A}List of Department with available faculty members.pdf`) },
      { label: "Nursing staff", href: asset(`${A}TOTAL 418 NURSING STAFF FOR NMC 30.05.2026.pdf`) },
      { label: "Non-teaching staff", href: asset(`${A}13.06.2026.pdf`) },
    ] },
    { title: "Students and teaching", items: [
      { label: "Students admitted in the last three years", href: live("/medical/nmc-info/list-of-admitted-students-details.html") },
      { label: "Results of examinations", href: live("/medical/nmc-info/results-of-examinations.html") },
      { label: "Curriculum timetable", href: live("/medical/nmc-info/curriculum-timetable.html") },
      { label: "Fees of the courses", href: live("/medical/programmes/") },
    ] },
    { title: "Research and recognition of work", items: [
      { label: "Research publications", href: asset(`${A}research-publications.pdf`) },
      { label: "CME and conferences", href: asset(`${A}cme-workshop.pdf`) },
      { label: "Awards and achievements", href: asset(`${A}List-of-Awards.pdf`) },
    ] },
  ],
  /** Clinical material and investigations of the hospital, month by month. */
  reports: [
    { year: "2026", items: [["October", "2026/Hospital Clinical Material - October 2026.pdf"], ["September", "2026/Hospital Clinical Material - September 2026.pdf"], ["August", "2026/Hospital Clinical Material August - 2026.pdf"], ["July", "2026/Hospital Clinical Material July - 2026.pdf"], ["June", "2026/Clinical Data_0001.pdf"], ["May", "2026/Hospital Clinical Material - May 2026.pdf"], ["April", "2026/Hospital Clinical Material- April 2026_0001.pdf"], ["March", "2026/Hospital Clinical Material for the Month of March 2026_0001.pdf"], ["February", "2026/Hospital Clinical Material- February 2026_0001.pdf"], ["January", "2026/Hospital Clinical Material Month of January-2026.pdf"]] },
    { year: "2025", items: [["December", "Hospital Clinical Material - December 2025_0001.pdf"], ["November", "Hospital Clinical Material (November 2025)_0001.pdf"], ["October", "Hospital Clinical Material - Month of October 2025_0001.pdf"], ["September", "Hospital Clinical Material Month of September-2025.pdf"], ["August", "Hospital Clinical Material (August 2025)_0001.pdf"], ["July", "Hospital Clinical Material July 2025_0001.pdf"]] },
  ].map((y) => ({ year: y.year, items: y.items.map(([label, file]) => ({ label, href: asset(`${M}nmc-data/${file}`) })) })),
  committees: [
    ["Anti-Ragging Committee", `${A}committee/Anti Raagging committee.pdf`], ["Anti-Ragging Monitoring Cell", `${A}committee/Anti Ragging Monitoring Cell.pdf`], ["Anti-Ragging Flying Squad", `${A}committee/Anti Ragging Flying Squard.pdf`],
    ["Internal Complaint Committee", `${A}committee/Internal Complaint Committee - 2026.pdf`], ["Students’ Grievance and Welfare Committee", `${A}committee/Students’ Grievance and Welfare Committee -2026.pdf`], ["Hostel Committee", `${A}committee/Hostel Committee.pdf`],
    ["Nasha Mukt Committee", `${A}committee/Nasha Mukt Committee.pdf`], ["Disciplinary Committee", `${M}disciplinary-committee-2026.pdf`], ["College Council", `${M}College-council.pdf`],
    ["Pharmacovigilance Committee", `${M}Pharamacovigillance-Committee.pdf`], ["Medical Education Unit", `${A}committee/Medical-Education-Unit.pdf`], ["Curriculum Committee", `${A}committee/CURRICULUM COMMITTEE.pdf`],
  ].map(([label, path]) => ({ label, href: asset(path) })),
});
