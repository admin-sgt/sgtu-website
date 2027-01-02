/**
 * The departments in their own words: sgtuniversity.ac.in/medical/departments, read 29 Dec 2026, shortened and with slips of typing put right.
 * Left out: heads whom the directory no longer lists as such (Pathology, Pharmacology, Pediatrics, Radio Diagnosis, Psychiatry, Ophthalmology,
 * Pulmonary Medicine, General Surgery), praise of the hospital's own equipment as the city's or the world's best, and ages counted "in its 10th year".
 */
import { wordsOfEach } from "@/lib/cms";
export type DepartmentText = { text: string[]; lists?: { title: string; items: string[] }[] };

export const departmentTexts: Record<string, DepartmentText> = wordsOfEach("medicine/departments", {
  "psychiatry": {
    text: ["The department is actively involved in imparting theoretical as well as clinical knowledge to both undergraduate and postgraduate students.", "It runs a General Psychiatry OPD six days a week and special clinics on designated days, with a 30-bed indoor facility for admission. It also renders emergency care round the clock, along with consultation liaison with other departments, and collaborates with the Department of Clinical Psychology."],
  },
  "ent": {
    text: ["The department consists of one unit with 30 beds. Its team of ENT surgeons is specialised in the evaluation, diagnosis and treatment of a full spectrum of ear, nose and throat disorders, and also assists in the care of injured and critically ill patients in the casualty and the intensive care unit.", "The department is equipped with a Leica microscope and Karl Storz endoscopes with an HD monitor."],
    lists: [{ title: "Investigations within the department", items: ["Pure tone audiogram", "Oto-acoustic emission", "Impedance audiometry", "BERA"] }],
  },
  "ophthalmology": {
    text: ["The department teaches the principles and art of ophthalmology to undergraduate and postgraduate students. Its aim is to provide quality eye care."],
    lists: [{ title: "Regular surgery", items: ["Cataract", "Glaucoma", "Oculoplasty", "Squint", "Retina"] }],
  },
  "pulmonary-medicine": {
    text: ["The department is actively involved in imparting theoretical as well as clinical knowledge to both undergraduate and postgraduate students.", "It runs an OPD six days a week and special clinics on designated days, with 30 indoor beds for admission. The average daily OPD is 65. The department also renders emergency care round the clock, along with consultation liaison with other departments."],
  },
  "general-medicine": {
    text: ["The department has experienced faculty and support services. There are regular lectures, seminars, tutorials and practical classes for undergraduate students.", "The postgraduate programme has eight seats in each batch, with regular journal clubs, seminars and case presentations with interactive sessions, and thesis supervision and guidance with regular review."],
  },
  "general-surgery": {
    text: ["The department teaches the principles and art of surgery to undergraduate and postgraduate students, and provides regular surgical interventions in multiple fields."],
    lists: [{ title: "Fields of surgery", items: ["Minimal access surgery", "Gastrointestinal surgery", "Hepatobiliary and pancreatic surgery", "Plastic and reconstructive surgery", "Vascular surgery", "Urology", "Cancer surgery"] }],
  },
  "orthopaedics": {
    text: ["The department is one of the major clinical service departments, offering trauma and orthopaedic care. It provides accident and orthopaedic emergency services 24 hours a day, from the reception of the patients until they are fully rehabilitated.", "It has a modular operation theatre with laminar airflow."],
    lists: [{ title: "Supported by", items: ["Neurosurgery", "General Surgery", "Faciomaxillary Reconstructive Surgery", "Physiotherapy", "Artificial Limb Centre"] }],
  },
  "dermatology": {
    text: ["The Dermatology and Aesthetic Centre at SGT Hospital, Gurugram, is designed to provide a comprehensive range of medical and surgical skin and hair care.", "It is equipped with lasers, among them a diode laser for treating unwanted facial and body hair."],
  },
  "obstetrics-and-gynaecology": {
    text: ["The department’s gynaecologists provide compassionate care for a wide range of emergencies, high-risk pregnancies and gynaecological disorders, with round-the-clock medical and paramedical backup. All varieties of surgical and non-surgical gynaecological issues, including emergencies, are treated.", "With continuous electronic foetal monitors and a tertiary-care neonatal ICU, mother and child are cared for under one roof."],
    lists: [{ title: "Also in the department", items: ["Labour suites", "Cancer Detection Clinic", "Infertility Clinic", "Family Welfare Clinic, offering birth control and family planning services"] }],
  },
  "anatomy": {
    text: ["Anatomy is the backbone of medical teaching, and fundamental for understanding the other disciplines of medicine. Knowledge of clinical and surgical anatomy, neuroanatomy and embryology is essential for understanding the various diseases, to diagnose and manage them, and for operative procedures.", "The department was established in 2010. Its library holds the standard books in their latest editions and national and international journals, and all its laboratories and demonstration rooms have audiovisual aids."],
    lists: [{ title: "Where students learn", items: ["Departmental library", "Histology laboratory", "Museum", "Dissection hall", "Research laboratory"] }],
  },
  "physiology": {
    text: ["The department was established in 2010 as one of the pre-clinical departments of the faculty, and has pursued clinically oriented research since its inception. Its teachers have published more than 100 research papers, mostly in national and international journals.", "Two PhD research projects are under way in the department, and a few more projects have been submitted for funding."],
    lists: [{ title: "It teaches in", items: ["MBBS", "MD", "M.Sc. (Medical)", "Ph.D.", "BDS", "BPT", "B.Sc. Nursing", "BNPT"] }],
  },
  "biochemistry": {
    text: ["The department offers teaching and research in basic as well as applied sciences. Its prime objective is to form medical professionals who can enrich the health systems of the country by their knowledge and by thought-provoking research on unsolved areas in the field of health.", "It integrates innovative teaching methods and motivates the students through Problem Based Learning, which helps them to develop critical thinking and problem-solving skills. It is determined to be a centre of excellence in teaching and in basic, applied and diagnostic biomedical research."],
  },
  "pathology": {
    text: ["Pathology is the medical discipline that provides diagnostic information to patients and clinicians. It impacts nearly all aspects of patient care, from diagnosing cancer to managing chronic diseases through accurate laboratory testing.", "The department was established in 2010 and teaches the principles and art of pathology to undergraduates and postgraduates."],
    lists: [{ title: "Subspecialities", items: ["Haematology", "Cytology", "Clinical pathology", "Histopathology", "Transfusion medicine"] }],
  },
  "microbiology": {
    text: ["The department was established in 2010 along with the beginning of SGT Medical College. Its vision is to provide up-to-date and holistic theoretical and practical training for MBBS, MD, M.Sc. and Ph.D. students, to carry out front-line research in all disciplines of microbiology, to provide committed diagnostic care to the patients of SGT Hospital, and to train the students, academicians and teachers in the discipline."],
    lists: [{ title: "Laboratories", items: ["Bacteriology", "Anaerobic bacteriology", "Virology", "Mycology", "Immunology", "Parasitology", "HIV laboratory (FICTC)", "Mycobacteriology", "Hospital infection control laboratory"] }],
  },
  "pharmacology": {
    text: ["The department was established in 2010 along with the beginning of SGT Medical College, and teaches the principles and art of medical pharmacology to undergraduate and postgraduate students.", "Its vision is to provide up-to-date and holistic theoretical and practical training for MBBS, MD, M.Sc. and Ph.D. students, to carry out front-line research in all disciplines of pharmacology, and to train the students, academicians and teachers in the discipline."],
  },
  "forensic-medicine": {
    text: ["Forensic medicine is the medical speciality which deals with the application of medical knowledge in the administration of justice. A forensic expert deals with crime scene investigation, post-mortem work and medico-legal cases, and is involved in expert opinions and court evidence.", "The department provides training to postgraduates and to undergraduate students of the third, fourth and fifth semesters of the MBBS. It is also engaged in medico-legal duties."],
    lists: [{ title: "Medico-legal duties", items: ["Post-mortem examinations", "Medico-legal examinations"] }],
  },
  "community-medicine": {
    text: ["The department is committed to providing the environment and resources to support excellence in community orientation, and to educating medical students to be community-responsive primary care physicians who meet the health care needs of the society and the country, including rural and medically underserved populations.", "Its teachers participate in conferences and seminars at national and international level. By the department’s own account, they have published 102 research papers in national and international journals in three years."],
  },
  "pediatrics": {
    text: ["The department teaches the principles and art of paediatrics to undergraduate and postgraduate students. It provides regular OPD and IPD services, emergency and critical care, newborn care and immunization services.", "The OPD runs six days a week, divided between three units."],
    lists: [{ title: "Speciality clinics", items: ["Paediatric nephrology", "Paediatric asthma and chest", "Paediatric neurology and rehabilitation", "Thalassemia", "Paediatric haematology and oncology", "Paediatric gastroenterology and diarrhoea", "Neonatology, with high-risk newborn and well-baby clinics", "Paediatric cardiology", "Paediatric endocrinology", "Child guidance clinic", "Immunization"] }],
  },
  "anesthesiology": {
    text: ["Anaesthesiology is the practice of medicine devoted to the care of the patient before, during and after surgery. Anaesthesiologists are also engaged in resuscitation and the immediate care of trauma victims, the care of critically ill patients in the intensive care unit, and the management of acute and chronic pain.", "The department provides a round-the-clock anaesthesia service for emergency surgery, apart from routine surgery in the different surgical specialities. It strives for continuous quality improvement, research, teaching, and training for resuscitation and airway management."],
    lists: [{ title: "Courses for medical and nursing staff", items: ["Basic Life Support", "Advanced Cardiac Life Support"] }],
  },
  "emergency-medicine": {
    text: ["The department was started in 2023 to deliver high-quality and patient-centric emergency care. Its mission is to triage the patients, based on their need and the services provided.", "It is available for patient care 24 hours a day, seven days a week, for people who have suffered trauma, poisoning, and other acute medical and surgical emergencies. Once the patient stabilizes, he or she is shifted to the appropriate ward of the hospital. Experts in anaesthesia, medicine and trauma care have acted as mentors in creating a new generation of emergency physicians."],
    lists: [
      { title: "Emergencies attended to", items: ["Injuries", "Cardiac problems", "Respiratory problems", "Stroke", "Diabetes", "Maternal and neonatal", "Epilepsy", "Unconsciousness", "Animal bite", "Fever"] },
      { title: "Vision and mission", items: ["To run a robust training programme and create a new generation of leaders in the field of Emergency Medicine.", "To provide swift and versatile emergency care to the patients, in line with the international standards.", "To publish meaningful research that advances the cause of evidence-based medicine.", "To become an integral part of the network of academic emergency programmes spread across India.", "To create opportunities to plug into the global grid of emergency medicine.", "To lay the foundation for a level 1 trauma centre."] },
    ],
  },
  "radio-diagnosis": {
    text: ["The Department of Radio-diagnosis and Imaging, established in 2010, is a multimodality department providing round-the-clock diagnostic imaging and intervention services.", "It has an annual intake capacity of six MD Radio-diagnosis students, and also runs courses under its allied wing."],
    lists: [{ title: "Courses of the allied wing", items: ["Ph.D.", "Master in Radio-imaging Technology (MRIT)", "Bachelor in Radio-imaging Technology (BRIT)", "Diploma in Radio-imaging Technology (DRIT)"] }],
  },
}, (_, id) => id, (_, id) => `Department: ${id}`);
