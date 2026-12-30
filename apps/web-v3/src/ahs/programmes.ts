/**
 * The faculty's 45 programmes, in the order and under the names of the home page.
 * Details come from each programme's page on sgtuniversity.ac.in/ahs/programmes/, read 30 Dec 2026,
 * shortened. Six programmes have no page there: `source: "home"` marks them, and they show what the
 * home page states, with eligibility from the university’s 2024–25 list (assets/docs/fees/allied-health-science.pdf). Slugs follow the live site; those six follow its naming.
 */
import type { DeptId } from "./departments";

export type Level = "b" | "m" | "p";
export type Programme = {
  slug: string;
  level: Level;
  name: string;
  dept?: DeptId;
  source: "live" | "home";
  /** One or two plain paragraphs. */
  about: string[];
  /** Subjects, or the subjects by semester. */
  subjects?: string[];
  semesters?: { name: string; subjects: string[] }[];
  outcomes?: string[];
  specialisations?: string;
  duration: string;
  eligibility?: string;
  lateral?: string;
  /** As published on the programme page; a programme page never shows a fee without the note to confirm it. */
  fee?: string;
  intake?: string;
  admission?: string;
  roles?: string[];
  /** Syllabus PDF, a path on sgtuniversity.ac.in. */
  syllabus?: string;
};

export const levels: { id: Level; label: string; one: string }[] = [
  { id: "b", label: "Bachelor’s", one: "Bachelor’s degree" },
  { id: "m", label: "Master’s", one: "Master’s degree" },
  { id: "p", label: "Doctoral", one: "Doctoral degree" },
];

const pcb = "10+2 with 50% marks in Physics, Chemistry and Biology taken together, with English as one of the subjects.";
const pcbm = "10+2 with 50% marks in Physics, Chemistry and Biology or Mathematics taken together, with English as one of the subjects.";
const DOCS = "/assets/docs/faculty/ahs/";
const PAGES = "/ahs/programmes/";
const phdRules = `${PAGES}SYLLABUS-Phd-Regulations-2024.pdf`;
const ugc = "As per UGC norms";

export const programmes: Programme[] = [
  {
    slug: "bsc-in-neuro-physiology-technology", level: "b", name: "B.Sc. Neuro-Physiology Technology", dept: "neuro", source: "live",
    about: ["The programme covers the principles of neurophysiology with practical training in neurodiagnostic techniques and clinical exposure.", "Students may take a three-year degree over six semesters, or a four-year honours degree with research over eight."],
    subjects: ["Neuroanatomy", "Neurophysiology", "Neuropharmacology", "Electroencephalography (EEG)", "Nerve conduction studies (NCS)", "Evoked potentials (EP)", "Polysomnography (PSG)", "Neurological imaging techniques"],
    duration: "3 years, or 4 years with honours", eligibility: pcb, lateral: "A two-year diploma in Neuro-Physiology Technology after 12th standard.", fee: "₹1,25,000 a year",
    roles: ["Neurophysiology technologist", "EEG technologist", "Nerve conduction study technician", "Sleep technologist", "Polysomnography technologist", "Researcher", "Neuroscience educator"],
  },
  {
    slug: "bsc-in-medical-laboratory-technology", level: "b", name: "B.Sc. Medical Laboratory Technology", dept: "mlt", source: "live",
    about: ["The programme trains laboratory technologists in laboratory procedures and diagnostics, with practical work in the teaching laboratories and clinical exposure at SGT Hospital."],
    subjects: ["Human anatomy and physiology", "Clinical biochemistry", "Microbiology", "Haematology", "Immunology", "Laboratory management and quality control", "Molecular biology and genetics"],
    duration: "3 years + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in MLT or MLS after 12th standard, or a three-year diploma in MLT after 10th standard, with at least 50% marks.", fee: "₹1,50,000 a year", intake: "40 students a year",
    roles: ["Clinical laboratory technician", "Medical laboratory scientist", "Laboratory manager", "Blood bank technician", "Quality control analyst", "Histotechnologist", "Research scientist"],
    syllabus: `${DOCS}Bachelor of Science Medical Laboratory Technology Bachelor of Science (Honours with Research) Medical Laboratory Technology Bachelor of Science (Honour.pdf`,
  },
  {
    slug: "bsc-in-anaesthesia-and-operation-theater-technology", level: "b", name: "B.Sc. Anaesthesia and Operation Theatre Technology", dept: "aott", source: "live",
    about: ["The programme prepares students to work as anaesthesia and operation theatre technologists. It covers anaesthesia techniques, operation theatre management and patient care, with clinical rotations at SGT Hospital."],
    subjects: ["Anatomy and physiology", "Microbiology and pathology", "Pharmacology and anaesthesia techniques", "Operation theatre procedures", "Patient care and management", "Medical equipment and instrumentation", "Anaesthesia monitoring and safety"],
    duration: "3 years + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in Operation Theatre Technology after 12th standard, or a three-year diploma after 10th standard, with at least 50% marks.", fee: "₹2,00,000 a year", intake: "60 students a year",
    admission: "Selection is through counselling and may include a personal interview.",
    roles: ["Operation theatre technologist", "Anaesthesia technician", "Surgical assistant", "Medical equipment technician", "Patient care coordinator", "Clinical research coordinator"],
    syllabus: `${DOCS}B.Sc. Anaesthesia and Operation Theatre-compressed.pdf`,
  },
  {
    slug: "bsc-in-microbiology", level: "b", name: "B.Sc. Microbiology", dept: "life", source: "live",
    about: ["The programme covers bacteriology, virology, mycology and immunology, with practical training in microbiological techniques.", "Students may take a three-year degree, or a four-year honours degree with research."],
    subjects: ["Microbial diversity", "Microbial physiology", "Microbial genetics", "Immunology", "Virology", "Microbial ecology"],
    duration: "3 years, or 4 years with honours", eligibility: pcbm, fee: "₹1,50,000 a year", admission: "Selection is on 10+2 marks.",
    roles: ["Microbiologist", "Research assistant", "Laboratory technician", "Quality control specialist", "Environmental scientist", "Food technologist", "Dairy technologist"],
    syllabus: `${PAGES}SYLLABUS-BSc-Microbiology-2024.pdf`,
  },
  {
    slug: "bsc-in-nutrition-and-dietetics", level: "b", name: "B.Sc. Nutrition and Dietetics", dept: "nutri", source: "live",
    about: ["The programme prepares students to work as nutritionists and dietitians. It includes practical training in food planning and counselling, and clinical exposure at SGT Hospital and other healthcare centres."],
    subjects: ["Basic nutrition", "Nutritional biochemistry", "Physiology", "Nutrition for the life span", "Basic dietetics", "Community nutrition", "Therapeutic nutrition", "Food science and preservation", "Nutrition counselling", "Food service management", "Food microbiology", "Research and biostatistics"],
    duration: "3.5 years + 6-month internship", eligibility: "10+2 with 50% marks in Physics, Chemistry and Biology, with English as one of the subjects.", fee: "₹1,20,000 a year", admission: "Selection is on merit, followed by counselling.",
    roles: ["Nutritionist", "Dietitian", "Clinical dietitian", "Food service manager", "Public health nutritionist", "Sports nutritionist", "Food technologist", "Wellness consultant"],
    syllabus: `${DOCS}B.Sc. Nutrition & Dietetics.pdf`,
  },
  {
    slug: "bachelor-in-optometry", level: "b", name: "Bachelor of Optometry", dept: "opto", source: "live",
    about: ["The programme covers ocular anatomy, physiology, optics and visual science, with practical work on eye care equipment and clinical rotations at SGT Hospital. Professional conduct, ethics and communication with patients are part of the course."],
    subjects: ["Human anatomy and physiology", "Ocular anatomy and physiology", "Optometric instruments", "Clinical examination of the visual system", "Ocular diseases", "Public health and community optometry", "Contact lens practice", "Low vision and sports vision"],
    duration: "4 years + 1-year internship", eligibility: pcbm, lateral: "A two-year diploma in Optometry or as an Ophthalmic Assistant after 12th standard.", fee: "₹1,40,000 a year", admission: "Selection is on merit, with document verification and counselling.",
    roles: ["Optometrist", "Vision therapist", "Contact lens specialist", "Low vision rehabilitation specialist", "Clinical optometrist", "Optical retail manager", "Researcher"],
    syllabus: `${PAGES}SYLLABUS-B-OPT.pdf`,
  },
  {
    slug: "bsc-in-radio-imaging-technology", level: "b", name: "B.Sc. Radio-Imaging Technology", dept: "radio", source: "live",
    about: ["The programme covers the principles and techniques of radiography, with practical training on imaging equipment and clinical rotations. Elective courses allow further study in areas of interest within radiology."],
    subjects: ["Human anatomy and physiology", "Radiographic techniques", "Radiation physics", "Patient care and communication", "Imaging modalities: X-ray, MRI, CT and ultrasound", "Radiation safety and protection", "Clinical practicum"],
    duration: "3 years + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in Radio-Imaging Technology after 12th standard.", fee: "₹2,00,000 a year", admission: "Final selection is through counselling and a personal interview.",
    roles: ["Radiologic technologist", "CT technologist", "MRI technologist", "Ultrasound technologist", "Interventional radiography technologist", "Medical imaging specialist", "Clinical instructor"],
    syllabus: `${DOCS}B.Sc. Radio-Imaging Technology (RIT).pdf`,
  },
  {
    slug: "bsc-in-cardiac-care-technology", level: "b", name: "B.Sc. Cardiac Care Technology", dept: "cardiac", source: "live",
    about: ["The programme covers the principles and techniques of cardiac care, with practical training in cardiac care facilities and a compulsory internship."],
    subjects: ["Human anatomy", "Human physiology", "Applied biochemistry", "Pathology", "Pharmacology", "Electrocardiography", "Echocardiography", "Cardiac catheterisation", "Research methodology and biostatistics"],
    duration: "3 years + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in Cardiac Care Technology after 12th standard.", fee: "₹1,50,000 a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Cardiac technologist", "Echocardiography technician", "Cardiac catheterisation technologist", "Cardiovascular technician", "Stress testing technician", "Clinical instructor"],
    syllabus: `${PAGES}SYLLABUS-BSc-CCT-2024.pdf`,
  },
  {
    slug: "bsc-in-perfusion-technology", level: "b", name: "B.Sc. Perfusion Technology", dept: "cardiac", source: "live",
    about: ["The programme covers the principles and techniques of perfusion, including the operation of the heart-lung machine and the management of patients during cardiac surgery, with mentorship at SGT Hospital."],
    subjects: ["Human anatomy and physiology", "Pathology and microbiology", "Pharmacology for perfusion technology", "Operation and management of heart-lung machines", "Diagnostic techniques: ECG, echocardiography and coronary angiography", "Clinical practice in managing patients during cardiac surgery"],
    duration: "3 years, or 4 years with honours, + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in Perfusion Technology after 12th standard.", fee: "₹1,50,000 a year", admission: "Selection is on 10+2 marks.",
    roles: ["Perfusion technologist", "Clinical perfusionist", "Cardiac surgery assistant", "Cardiovascular technologist", "Operating room technician", "Research associate"],
    syllabus: `${PAGES}SYLLABUS-BSc-Perfusion-Technology-2024.pdf`,
  },
  {
    slug: "bsc-in-renal-dialysis-technology", level: "b", name: "B.Sc. Renal Dialysis Technology", dept: "cardiac", source: "live",
    about: ["The programme trains dialysis technologists in renal dialysis procedures, with practical training in dialysis centres and clinical exposure at SGT Hospital."],
    subjects: ["Renal anatomy and physiology", "Dialysis techniques", "Patient care and management", "Clinical biochemistry", "Pharmacology", "Ethics and legal aspects in healthcare"],
    duration: "3 years + 1-year internship", eligibility: pcb, lateral: "A two-year diploma in Renal Dialysis Technology after 12th standard.", fee: "₹1,20,000 a year",
    roles: ["Dialysis technologist", "Renal care technician", "Dialysis unit manager", "Patient care assistant", "Clinical research coordinator", "Quality control analyst"],
    syllabus: `${PAGES}SYLLABUS-BSc-Renal-Dialysis-Technology-2024.pdf`,
  },
  {
    slug: "baslp-bachelor-in-audiology-and-speech-language-pathology", level: "b", name: "Bachelor in Audiology and Speech-Language Pathology (BASLP)", dept: "audio", source: "live",
    about: ["The programme trains audiologists and speech-language pathologists to assess and treat communication disorders, with clinical exposure at SGT Hospital and other health centres."],
    subjects: ["Introduction to audiology", "Speech and language development", "Phonetics and speech science", "Anatomy and physiology of speech and hearing", "Clinical audiology", "Speech-language pathology", "Research methodology in communication disorders", "Hearing aids and assistive devices", "Neurology for speech and hearing", "Practical training and clinical internship"],
    duration: "3 years + 1-year internship", eligibility: "10+2 with 50% marks in Physics, Chemistry and one of Mathematics, Biology, Computer Science, Statistics, Electronics or Psychology, with English as one of the subjects.", fee: "₹2,50,000 a year", intake: "40 seats", admission: "Selection is on merit, followed by document verification.",
    roles: ["Audiologist", "Speech-language pathologist", "Rehabilitation specialist", "Speech therapist", "Hearing aid specialist", "Researcher", "Educator"],
    syllabus: `${DOCS}Bachelor in Audiology and Speech–.pdf`,
  },
  {
    slug: "bsc-in-biotechnology", level: "b", name: "B.Sc. Biotechnology", dept: "life", source: "live",
    about: ["The programme gives a foundation in the biological sciences and the applications of biotechnology. Laboratory courses cover techniques such as DNA extraction, PCR, gel electrophoresis and protein purification.", "Students may take a three-year degree, or a four-year honours degree with research."],
    subjects: ["Cell biology", "Molecular biology", "Genetics", "Biochemistry", "Microbiology", "Plant biotechnology", "Animal biotechnology", "Industrial biotechnology"],
    duration: "3 years, or 4 years with honours", eligibility: pcbm, fee: "₹2,00,000 a year", admission: "Selection is on merit.",
    roles: ["Biotechnologist", "Microbiologist", "Biomedical scientist", "Bioinformatician", "Biochemist", "Molecular biologist", "Quality control manager"],
  },
  {
    slug: "bsc-in-respiratory-therapy", level: "b", name: "B.Sc. Respiratory Therapy", source: "live",
    about: ["The programme prepares students for work in respiratory care and life support. Practical training covers pulmonary function testing, ventilators, oxygen therapy and emergency respiratory procedures.", "Students complete clinical rotations and internships at SGT Hospital and affiliated intensive care and emergency units."],
    subjects: ["Human anatomy and physiology", "Basics of respiratory therapy", "Pharmacology for respiratory care", "Pathophysiology", "Pulmonary function testing", "Mechanical ventilation", "Critical care", "Cardiopulmonary diagnostics", "Rehabilitation and home care", "Medical ethics and patient safety", "Research methodology and biostatistics"],
    duration: "3 years + 1-year internship", eligibility: pcb, fee: "₹1,40,000 a year", intake: "50 students a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Respiratory therapist", "Cardiopulmonary rehabilitation therapist", "Respiratory technologist"],
  },
  {
    slug: "bsc-emergency-trauma-care-technology", level: "b", name: "B.Sc. Emergency and Trauma Care Technology", source: "live",
    about: ["The programme trains students to respond to emergencies and trauma cases, with practical experience in the emergency department and ambulatory care units of SGT Hospital."],
    subjects: ["Human anatomy and physiology", "Emergency medical systems", "Pre-hospital trauma life support", "Clinical emergency medicine", "Disaster management", "Critical care technology", "Emergency pharmacology", "Patient monitoring and documentation", "CPR, airway management and haemorrhage control"],
    duration: "3 years + 1-year internship", eligibility: pcb, fee: "₹1,30,000 a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Emergency care technologist", "Trauma responder", "EMS officer", "Critical care transport specialist", "Disaster response coordinator"],
  },
  {
    slug: "bsc-endoscopy-laparoscopy-technology", level: "b", name: "B.Sc. Endoscopy and Laparoscopy Technology", source: "live",
    about: ["The programme trains students to assist in minimally invasive diagnostic and surgical procedures and to handle the equipment they require, with practical experience at SGT Hospital."],
    subjects: ["Human anatomy and physiology", "Fundamentals of endoscopy and laparoscopy", "Instrumentation and equipment handling", "Infection control and sterilisation", "Surgical techniques and assistance", "Patient care and monitoring", "Troubleshooting and equipment maintenance", "Research and quality improvement in endoscopy"],
    duration: "3 years + 1-year internship", eligibility: pcb, fee: "₹1,30,000 a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Endoscopy technician", "GI technician", "Surgical assistant", "Equipment specialist", "Clinical technician"],
  },
  {
    slug: "bsc-health-information-management", level: "b", name: "B.Sc. Health Information Management", source: "live",
    about: ["The programme connects healthcare and data management. Students learn to handle patient information securely and in line with medical, legal and ethical standards, through case studies, data simulations and practice with hospital information systems."],
    subjects: ["Medical record science", "Healthcare systems and administration", "Electronic health records (EHR)", "Health data analysis and interpretation", "Legal and ethical issues in healthcare", "Clinical coding and classification", "Information security and privacy", "Healthcare quality and performance improvement"],
    duration: "3 years + 1-year internship", eligibility: "10+2 with 50% marks in the Science, Commerce or Arts stream, with English as one of the subjects.", lateral: "A two-year diploma in Health Information Management.", fee: "₹1,30,000 a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Health information manager", "Clinical data analyst", "EHR specialist", "Medical records officer", "Compliance officer"],
  },
  {
    slug: "bsc-physician-associate-studies", level: "b", name: "B.Sc. Physician Associate Studies", source: "live",
    about: ["The programme trains students to deliver medical care under the supervision of licensed physicians, contributing to diagnosis, treatment planning and follow-up. Training includes supervised hospital postings and clinical internships."],
    subjects: ["Human anatomy and physiology", "Clinical medicine and therapeutics", "Medical ethics and law", "Diagnostic and therapeutic procedures", "Patient history taking and physical examination", "Surgical assistance techniques", "Pharmacology and prescribing practices", "Clinical rotations in medical and surgical departments"],
    duration: "3 years + 1-year internship", eligibility: pcb, fee: "₹1,30,000 a year", admission: "Selection is on eligibility and a personal interview.",
    roles: ["Physician associate", "Clinical assistant", "Diagnostic coordinator", "Patient care executive"],
  },

  {
    slug: "msc-in-nutrition-and-dietetics", level: "m", name: "M.Sc. Nutrition and Dietetics", dept: "nutri", source: "live",
    about: ["The programme covers human nutritional requirements and the effect of nutrition on health throughout the life cycle, combining theory with practical training over four semesters."],
    specialisations: "Clinical, public health or sports nutrition.",
    subjects: ["Human nutritional requirements and recommendations through the life cycle", "Nutritional significance of macro and micronutrients", "Changing trends in dietary intake", "Role of nutrition in special conditions"],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. (Honours) in Nutrition and Dietetics, B.Sc. in Food and Nutrition, or Bachelor of Nutrition and Dietetics (Honours), in regular mode, with 55% marks.", fee: "₹1,50,000 a year", intake: "25 students a year", admission: "Final selection is through counselling and a personal interview.",
    roles: ["Clinical dietitian", "Nutrition consultant", "Public health nutritionist", "Food scientist", "Research nutritionist", "Wellness consultant", "Food service manager"],
    syllabus: `${DOCS}M.Sc. Nutrition & Dietetics.pdf`,
  },
  {
    slug: "msc-in-medical-laboratory-technology", level: "m", name: "M.Sc. Medical Laboratory Technology", dept: "mlt", source: "live",
    about: ["The programme gives advanced knowledge of laboratory procedures, diagnostic techniques and healthcare research, with practical training and research projects over four semesters."],
    specialisations: "Biochemistry or microbiology.",
    subjects: ["Advanced clinical biochemistry", "Clinical microbiology", "Haematology and blood banking", "Immunology", "Molecular diagnostics", "Laboratory management and quality control", "Research methodology and biostatistics"],
    duration: "2 years (4 semesters)", eligibility: "Bachelor’s degree in Medical Laboratory Technology or Science (BMLT or BMLS) with 50% marks from a recognised university.", fee: "₹1,50,000 a year", admission: "Selection is through counselling and a personal interview.",
    roles: ["Laboratory manager", "Clinical biochemist", "Microbiologist", "Molecular diagnostic technologist", "Quality control analyst", "Research scientist"],
  },
  {
    slug: "msc-in-biochemistry", level: "m", name: "M.Sc. Biochemistry", dept: "mlt", source: "home",
    about: ["The programme is offered by the Department of Medical Laboratory Technology and Biochemistry."],
    duration: "4 semesters", eligibility: "B.Sc. in any area of Life Sciences, or in Chemistry or Biochemistry, with 55% marks, according to the university’s 2024–25 list.",
  },
  {
    slug: "msc-in-radio-imaging-technology", level: "m", name: "M.Sc. Radio-Imaging Technology", dept: "radio", source: "live",
    about: ["The programme covers human anatomy, radiation physics, advanced diagnostic imaging techniques and patient care, with practical training on imaging equipment and a dissertation."],
    semesters: [
      { name: "Semester 1", subjects: ["Human anatomy and physiology", "Pathology and terminology", "Image production and evaluation", "Radiation physics and X-ray properties", "Radiation hazards, prevention and safety"] },
      { name: "Semester 2", subjects: ["Research methodology, biostatistics and hospital management", "Equipment operation and quality control", "Radiation protection and advanced diagnostics", "Radio-diagnosis and radiographic procedures", "Nuclear medicine and PET training"] },
      { name: "Semester 3", subjects: ["Mammography, ultrasound and echocardiography", "Special investigations and technology", "Recent advancements in modern imaging technology", "Patient care and evaluation", "Dissertation (synopsis)"] },
      { name: "Semester 4", subjects: ["Computerised tomography", "Magnetic resonance imaging", "Dissertation"] },
    ],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Radio-Imaging Technology or Medical Imaging Technology, or BMRIT, with 55% marks.", fee: "₹1,75,000 a year", admission: "Selection is on merit.",
    roles: ["Radiologic technologist", "MRI technologist", "CT technologist", "PET technologist", "Mammography technologist", "Nuclear medicine technologist", "Ultrasound technologist"],
    syllabus: `${DOCS}M.Sc. Radio-Imaging Technology.pdf`,
  },
  {
    slug: "msc-in-microbiology", level: "m", name: "M.Sc. Microbiology", dept: "life", source: "live",
    about: ["The programme gives advanced training in the study of bacteria, viruses, fungi and protozoa, with a focus on general, medical and pharmaceutical microbiology and biochemistry techniques. It includes laboratory sessions, fieldwork and an independent research project."],
    semesters: [
      { name: "Semester 1", subjects: ["Biostatistics and computer applications", "Bioenergetics and molecular enzymology", "Microbial physiology", "Microbial diversity and extremophiles"] },
      { name: "Semester 2", subjects: ["Recent trends in virology", "Molecular immunology", "Microbial genetics", "Environmental microbiology"] },
      { name: "Semester 3", subjects: ["Food and dairy microbiology", "Industrial and agricultural microbiology", "Microbial biotechnology", "Elective"] },
      { name: "Semester 4", subjects: ["Dissertation or project work", "Seminar", "Elective"] },
    ],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Microbiology, Biological Sciences, Life Sciences, Biotechnology, MLT or Nursing, B.Tech. in Biotechnology, or another relevant qualification, with 55% marks.", fee: "₹1,25,000 a year", intake: "30 students a year", admission: "Selection is on merit in the qualifying examination and a personal interview.",
    roles: ["Microbiologist", "Clinical research associate", "Research analyst", "Quality control analyst", "Food microbiologist", "Environmental microbiologist", "Educator"],
    syllabus: `${PAGES}SYLLABUS-MSc-Microbiology-2024.pdf`,
  },
  {
    slug: "msc-in-biotechnology-and-bioinformatics", level: "m", name: "M.Sc. Bio-Technology and Bio-Informatics", dept: "life", source: "live",
    about: ["The programme combines the biological sciences with computational techniques. It carries 96 credits over four semesters and ends with a dissertation or research project."],
    semesters: [
      { name: "Semester 1", subjects: ["Cell and molecular biology", "Biochemistry and enzymology", "Microbiology and virology", "Research methodology and biostatistics", "Basic bioinformatics and computer programming"] },
      { name: "Semester 2", subjects: ["Genetics", "Genomics and proteomics", "Plant and animal biotechnology", "Advanced computer programming", "Advanced bioinformatics"] },
      { name: "Semester 3", subjects: ["Immunology", "Nanobiotechnology", "Fermentation and bioprocess technology", "Data analysis in genomics and transcriptomics", "Structural bioinformatics and drug design"] },
      { name: "Semester 4", subjects: ["Dissertation or research project", "Electives"] },
    ],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Microbiology, Biological Sciences, Life Sciences, Bioinformatics, MLT or Nursing, B.Tech. in Bioinformatics or Biotechnology, or another relevant qualification, with 55% marks.", fee: "₹1,25,000 a year", admission: "Selection is on merit and eligibility, with a personal interview.",
    roles: ["Biotechnologist", "Research scientist", "Bioinformatics analyst", "Quality control analyst", "Regulatory affairs specialist", "Clinical research associate", "Data analyst"],
    syllabus: `${PAGES}SYLLABUS-MSc-BioTech-BioInformatics-2024.pdf`,
  },
  {
    slug: "msc-in-neurosciences-and-neurotechnology", level: "m", name: "M.Sc. Neurosciences and Neurotechnology", dept: "neuro", source: "live",
    about: ["The programme covers the physiological and technological aspects of the brain and nervous system. It carries 96 credits over four semesters and develops analytical and laboratory skills and the communication of scientific findings."],
    subjects: ["Neurophysiology", "Neuroanatomy", "Neuropsychology", "Neurotechnology", "Neurological diseases and neuropharmacology", "Neuroendocrinology and biorhythm", "Advanced neurobiochemistry and neuroimmunology", "Research methodology"],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. or B.Tech. in life, biomedical, applied or allied sciences, B.Voc., BPT, B.Pharm. or a related subject, with biology at 10+2 level and 55% marks.", fee: "₹1,25,000 a year", admission: "Selection is on merit. An entrance examination may be held if applicants exceed three times the intake.",
    roles: ["Neuroscientist", "Neurotechnologist", "Research scientist", "Clinical research associate", "Medical science liaison", "Laboratory technician", "Health educator"],
    syllabus: `${PAGES}SYLLABUS-MSc-Neurosciences-Neurotechnology-2024.pdf`,
  },
  {
    slug: "master-of-optometry", level: "m", name: "Master of Optometry", dept: "opto", source: "live",
    about: ["The programme develops advanced knowledge and skills in optometry through theory, clinical training and research projects over four semesters."],
    subjects: ["Epidemiology, public health and community optometry", "Binocular vision and paediatric optometry", "Ocular diseases and diagnostic procedures", "Low vision care", "Research methodology and biostatistics"],
    duration: "2 years (4 semesters)", eligibility: "Bachelor of Optometry with 55% marks.", fee: "₹1,25,000 a year",
    roles: ["Optometrist", "Vision therapist", "Low vision specialist", "Contact lens specialist", "Paediatric optometrist", "Public health optometrist", "Clinical researcher"],
    syllabus: `${PAGES}SYLLABUS-M-OPT.pdf`,
  },
  {
    slug: "msc-in-anaesthesia-and-operation-theater-technology", level: "m", name: "M.Sc. Anaesthesia and Operation Theatre Technology", dept: "aott", source: "live",
    about: ["The programme covers anaesthesia practice and operation theatre management, with practical experience in operation theatres and clinical settings."],
    subjects: ["Anatomy, physiology and biochemistry", "Clinical pharmacology, applied physics and basic computers", "Basic medicine and medical ethics", "Basics of surgery and preparation for surgeries", "Basics of anaesthesia and its techniques", "Clinical pathology and microbiology"],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Operation Theatre Technology or Anaesthesia Technology with 55% marks.", fee: "₹1,50,000 a year", admission: "Selection is on merit.",
    roles: ["Anaesthesia technologist", "Operation theatre manager", "Surgical technologist", "Anaesthesia researcher", "Anaesthesia educator"],
    syllabus: `${DOCS}M.Sc. Anaesthesia & Operation Theatre.pdf`,
  },
  {
    slug: "msc-cardiac-care-technology", level: "m", name: "M.Sc. Cardiac Care Technology", dept: "cardiac", source: "live",
    about: ["The programme trains students to work as cardiac technologists, catheterisation laboratory technologists and cardiac sonographers. It covers the anatomy, physiology and pathology of heart disease, ECG recording and monitoring, ambulatory blood pressure monitoring, echocardiography and interventional procedures.", "Students work in the invasive and non-invasive cardiology departments, are trained in administration and record keeping, and complete a dissertation."],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Cardiac Care or Cardiovascular Technology, or a two-year diploma in Cardiovascular Technology after a regular B.Sc. with at least three years’ experience.", fee: "₹1,60,000 a year",
    roles: ["Cardiac care technologist", "Cardiac sonographer", "Electrophysiology technologist", "Cardiac rehabilitation specialist", "Research coordinator", "Clinical educator"],
    syllabus: `${DOCS}Master_of_Science_(Cardiac_Care_Technology)(CBCS).pdf`,
  },
  {
    slug: "msc-dialysis-therapy", level: "m", name: "M.Sc. Dialysis Therapy", dept: "cardiac", source: "live",
    about: ["The programme is for graduates of a B.Sc. in Dialysis Therapy. It covers haemodialysis procedures, equipment handling, patient monitoring and dialysis unit management, with supervised clinical practice in nephrology departments and dialysis units."],
    subjects: ["Advanced renal physiology and pathophysiology", "Haemodialysis and peritoneal dialysis techniques", "Dialysis equipment operation and maintenance", "Vascular access and catheter care", "Electrolyte and fluid balance management", "Dialysis unit management and quality control", "Infection control and biomedical waste management", "Research methodology and clinical case studies"],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Dialysis Therapy (three years and a one-year internship, regular course only).", fee: "₹1,60,000 a year",
    roles: ["Senior dialysis technologist", "Dialysis unit supervisor", "Transplant technician", "Renal research associate"],
  },
  {
    slug: "msc-in-audiology", level: "m", name: "M.Sc. Audiology", dept: "audio", source: "live",
    about: ["The programme trains audiologists to evaluate, diagnose and rehabilitate hearing, balance and auditory processing disorders. It covers auditory electrophysiology, vestibular science, hearing conservation, and hearing technology such as digital hearing aids and cochlear implants, with clinical exposure across paediatric, adult and geriatric populations."],
    subjects: ["Auditory physiology", "Physiological assessment of hearing", "Research methods, epidemiology and statistics", "Technology in audiology", "Clinicals in audiology", "Hearing sciences", "Auditory disorders", "Advances in the management of auditory disorders", "Advances in paediatric audiology", "Geriatric audiology", "Auditory implants", "Vestibular system and its disorders", "Genetics of hearing", "Speech perception", "Dissertation"],
    outcomes: ["Perform advanced hearing and vestibular assessments.", "Develop individualised audiological rehabilitation plans.", "Gain clinical expertise in paediatric, adult and geriatric audiology.", "Apply research methods and evidence-based practice in audiology."],
    duration: "2 years (4 semesters), full-time with clinical rotations", eligibility: "BASLP or B.Sc. (Speech and Hearing) from an institution recognised by the Rehabilitation Council of India, with 55% marks in aggregate and a completed one-year clinical internship. Candidates should hold, or be eligible for, registration with the RCI.", fee: "₹1,75,000 a semester",
    roles: ["Senior audiologist", "Cochlear implant and electrophysiology specialist", "Vestibular and balance specialist", "Paediatric audiologist", "Clinical supervisor", "Hearing technology consultant"],
    syllabus: `${DOCS}syllabus/Syllabus-M.Sc.Audiology-.pdf`,
  },
  {
    slug: "msc-in-speech-language-pathology", level: "m", name: "M.Sc. Speech-Language Pathology", dept: "audio", source: "live",
    about: ["The programme covers the assessment, diagnosis, prevention and rehabilitation of communication disorders, speech delay, fluency and voice disorders, and swallowing difficulties (dysphagia) across paediatric, adult and geriatric populations, with clinical exposure alongside theory."],
    subjects: ["Language disorders in children: advanced", "Speech sound production and disorders", "Research methods, epidemiology and statistics", "Clinical linguistics", "Clinicals in speech-language pathology", "Voice science and disorders", "Aphasia and cognitive communication disorders", "Dysphagia", "Neurobiology of speech-language and cognition", "Language and literacy disorders", "Disorders of fluency and prosody", "Neurogenic speech disorders", "Genetics of speech-language pathologies", "Augmentative and alternative communication", "Dissertation"],
    outcomes: ["Assess and diagnose speech, language, voice, fluency and swallowing disorders.", "Plan and provide evidence-based intervention for paediatric, adult and geriatric clients.", "Apply advanced clinical and diagnostic skills in practice.", "Conduct clinical research to improve patient care."],
    duration: "2 years (4 semesters), full-time with clinical rotations", eligibility: "BASLP or B.Sc. (Speech and Hearing) from an institution recognised by the Rehabilitation Council of India, with 55% marks in aggregate and a completed one-year clinical internship.", fee: "₹1,75,000 a semester",
    roles: ["Speech-language pathologist", "Paediatric or neuro speech pathologist", "Clinical specialist", "Clinical educator", "Clinical researcher"],
    syllabus: `${DOCS}syllabus/Syllabus-M.Sc. -SLP-.pdf`,
  },
  {
    slug: "msc-emergency-trauma-care-technology", level: "m", name: "M.Sc. Emergency and Trauma Care Technology", source: "live",
    about: ["The programme is for healthcare graduates seeking advanced training in emergency medical services and trauma management, with practical experience in the emergency department of SGT Hospital."],
    subjects: ["Advanced trauma life support (ATLS)", "Critical care and emergency procedures", "Pre-hospital and in-hospital emergency management", "Emergency pharmacology and resuscitation", "Disaster preparedness and mass casualty management", "Advanced airway and ventilator management", "Emergency medical systems and communication", "Research in emergency and trauma care"],
    duration: "2 years (4 semesters)", eligibility: "Bachelor’s degree in a related field, such as emergency medicine, respiratory therapy, physician assistant studies or anaesthesiology technology, or an equivalent qualification, or B.Sc. in Emergency and Trauma Care Technology with at least 50% marks.", fee: "₹1,50,000 a year",
    roles: ["Emergency care specialist", "Trauma response coordinator", "Critical care transport officer", "Emergency services manager"],
  },
  {
    slug: "msc-endoscopy-laparoscopy-technology", level: "m", name: "M.Sc. Endoscopy and Laparoscopy Technology", source: "live",
    about: ["The programme covers the operation, maintenance and clinical application of endoscopic and laparoscopic equipment in minimally invasive diagnostic and surgical procedures, with clinical training in surgical settings."],
    subjects: ["Advanced surgical endoscopy and laparoscopy", "Instrumentation and imaging technology", "Patient positioning and monitoring techniques", "Sterilisation, disinfection and infection control", "Surgical assistance and procedural protocols", "Biomedical engineering in endoscopy", "Quality assurance and safety standards", "Research methodology and case-based learning"],
    duration: "2 years (4 semesters)", eligibility: "A relevant undergraduate degree in a health sciences field, such as medicine, nursing or another allied health profession, or B.Sc. in Endoscopy and Laparoscopy Technology with at least 50% marks.", fee: "₹1,50,000 a year",
    roles: ["Surgical endoscopy technologist", "Laparoscopic procedure assistant", "Equipment specialist", "Clinical trainer"],
  },
  {
    slug: "msc-health-information-management", level: "m", name: "M.Sc. Health Information Management", source: "live",
    about: ["The programme covers the management of patient data, healthcare analytics, electronic health records and regulatory compliance, through simulations, case studies and live projects."],
    subjects: ["Health information systems and architecture", "Electronic health records (EHR) management", "Medical coding and classification systems", "Legal and ethical aspects of health data", "Health data analytics and decision support", "Information security and data privacy", "Research methodology and evidence-based practice", "Healthcare quality and performance metrics"],
    duration: "2 years (4 semesters)", eligibility: "A three-year undergraduate degree or equivalent in a science group, or a health science degree (MBBS, BAMS, BHMS, BDS, Nursing, Allied Health Sciences or equivalent), with at least 50% marks in aggregate.", fee: "₹75,000 a semester",
    roles: ["Health information manager", "Clinical data analyst", "Medical records supervisor", "EHR consultant", "Compliance officer"],
  },
  {
    slug: "msc-physician-associate-studies", level: "m", name: "M.Sc. Physician Associate Studies", source: "live",
    about: ["The programme is for graduates in physician assistant or physician associate studies. It gives advanced training in diagnostics, therapeutics and clinical procedures, with clinical postings under the supervision of physicians."],
    subjects: ["Advanced clinical medicine", "Diagnostic imaging and laboratory investigations", "Pharmacology and prescribing practices", "Medical ethics and health law", "Emergency and critical care management", "Surgical procedures and assistance", "Health system management and research", "Clinical rotations and speciality postings"],
    duration: "2 years (4 semesters)", eligibility: "B.Sc. in Physician Assistant or Physician Associate Studies, or Bachelor of Physician Associate Studies, with at least 50% marks.", fee: "₹75,000 a semester",
    roles: ["Senior physician associate", "Clinical supervisor", "Surgery assistant", "Critical care coordinator"],
  },

  {
    slug: "phd-in-microbiology", level: "p", name: "Ph.D. Microbiology", dept: "life", source: "live",
    about: ["The programme is for research in the microbiological sciences and the roles of microorganisms in health, disease and the environment. Candidates complete coursework and original research, leading to a dissertation. A research proposal is part of admission."],
    subjects: ["Bacteriology", "Virology", "Mycology", "Immunology", "Advanced microbial genetics", "Pathogenic microbiology", "Microbial biotechnology"],
    duration: ugc, eligibility: "M.Sc. in Microbiology, Biotechnology, Botany, Biochemistry, MLT, Zoology or another branch of life sciences, with 55% marks.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-biotechnology", level: "p", name: "Ph.D. Biotechnology", dept: "life", source: "live",
    about: ["The programme sets a foundation for academic and applied research in biotechnology. Candidates carry out original research leading to a dissertation. A research proposal is part of admission."],
    subjects: ["Enzymology", "Metabolic pathways", "Molecular genetics"],
    duration: ugc, eligibility: "Master’s degree in Biotechnology, Biochemistry, Microbiology, Industrial Microbiology, Genetics, Molecular Biology, Bioinformatics, Genetic Engineering, Botany, Zoology, Toxicology or another relevant branch of life sciences. Relaxation for SC, ST, EWS and PwD candidates may apply.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-nutrition-and-dietetics", level: "p", name: "Ph.D. Nutrition and Dietetics", dept: "nutri", source: "live",
    about: ["The programme is for advanced research in human nutrition, dietary interventions and public health nutrition. Candidates carry out original research on the effect of nutrition on health. A research proposal is part of admission."],
    subjects: ["Nutritional biochemistry", "Clinical nutrition", "Community nutrition"],
    duration: ugc, eligibility: "Master’s degree in Nutrition and Dietetics or Food and Nutrition with 55% marks.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-neuro-sciences-and-neurotechnology", level: "p", name: "Ph.D. Neuro-Sciences and Neuro-Technology", dept: "neuro", source: "live",
    about: ["The programme combines neuroscience research with technology, covering the nervous system, brain function and neurotechnology. Candidates carry out original research leading to a dissertation. A research proposal is part of admission."],
    subjects: ["Advanced neurobiology", "Cognitive neuroscience", "Neuroengineering"],
    duration: ugc, eligibility: "M.Sc. in Neurosciences, Physiology or Life Sciences with 55% marks.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-radio-imaging-technology", level: "p", name: "Ph.D. Radio-Imaging Technology", dept: "radio", source: "home",
    about: ["The programme is offered by the Department of Radio Imaging Technology."],
    duration: ugc, eligibility: "M.Sc. Radio-Imaging Technology with 55% marks.",
  },
  {
    slug: "phd-in-biochemistry", level: "p", name: "Ph.D. Biochemistry", dept: "mlt", source: "live",
    about: ["The programme is for the study of the chemical processes within living organisms and the molecular mechanisms behind biological functions. Candidates carry out original research leading to a dissertation. A research proposal is part of admission."],
    subjects: ["Enzymology", "Metabolic pathways", "Molecular genetics"],
    duration: ugc, eligibility: "M.Sc. in Biochemistry, Biotechnology, Biomedical Sciences or Life Sciences with 55% marks.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-medical-laboratory-technology", level: "p", name: "Ph.D. Medical Laboratory Technology", dept: "mlt", source: "live",
    about: ["Candidates carry out original research in medical laboratory technology, leading to a dissertation. A master’s degree in the subject or a related discipline and a research proposal are part of admission."],
    subjects: ["Enzymology", "Metabolic pathways", "Molecular genetics"],
    duration: ugc, eligibility: "M.Sc. in Medical Laboratory Technology with 55% marks.", fee: "₹1,50,000 a year", syllabus: phdRules,
  },
  {
    slug: "phd-in-audiology", level: "p", name: "Ph.D. Audiology", dept: "audio", source: "home",
    about: ["The programme is offered by the Department of Audiology and Speech Language Pathology."],
    duration: ugc, eligibility: "M.Sc. Audiology with 55% marks, according to the university’s 2024–25 list.",
  },
  {
    slug: "phd-in-speech-language-pathology", level: "p", name: "Ph.D. Speech Language Pathology", dept: "audio", source: "home",
    about: ["The programme is offered by the Department of Audiology and Speech Language Pathology."],
    duration: ugc, eligibility: "M.Sc. Speech Language Pathology with 55% marks, according to the university’s 2024–25 list.",
  },
  {
    slug: "phd-in-optometry", level: "p", name: "Ph.D. Optometry", dept: "opto", source: "home",
    about: ["The programme is offered by the Department of Optometry."],
    duration: ugc,
  },
  {
    slug: "phd-in-anaesthesia-and-operation-theater-technology", level: "p", name: "Ph.D. Anaesthesia and Operation Theatre Technology", dept: "aott", source: "home",
    about: ["The programme is offered by the Department of Anaesthesia Operation Theatre Technology."],
    duration: ugc,
  },
];

export const programmeUrl = (p: Pick<Programme, "slug">) => `/ahs/programmes/${p.slug}`;
export const programmesOf = (dept: DeptId) => programmes.filter((p) => p.dept === dept);
