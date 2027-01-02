/**
 * What the pages of the 34 programmes say beyond the facts in data/schools/medicine-programmes.ts: sgtuniversity.ac.in/medical/programmes,
 * read 29 Dec 2026. The sentences are the official ones, shortened; sentences that only advertise ("top medical college", "best", "prestigious")
 * and lists of recruiters, which are the same names on programmes that have nothing in common, are left out.
 *
 * `careers` are the pages' "Top job profiles". Left out there: professions that need another degree (paediatric nurse, child psychologist,
 * paediatric surgeon under MD Paediatrics; MRI and CT technologist, ultrasound technician under MD Radio-diagnosis; radiologist under
 * MD Anatomy; dental, police and psychology posts under MD Forensic Medicine; audiologist under MS Otorhinolaryngology; neonatologist under
 * MS Obstetrics; respiratory therapist under MD Respiratory Medicine; pharmacologist under MD Physiology), and words that name none ("Expert").
 */
import { wordsOfEach } from "@/lib/cms";
export type Subject = [name: string, what?: string];
export type ProgrammeText = {
  text: string[]; subjects: Subject[]; also?: string; outcomes?: string[]; careers: string[];
  /** The page says "Approved by the National Medical Commission (NMC), Government of India". */
  approved?: true;
  /** Seats that only the running text of the page names. */
  intake?: number;
  /** The department that teaches it, in data/schools/medicine-details.ts. The MBBS is taught by all. */
  department?: string;
};

export const texts: Record<string, ProgrammeText> = wordsOfEach("medicine/programmes", {
  "mbbs": {
    text: ["The MBBS course gives the students the necessary academic and psychomotor skills to practice medicine in the twenty-first century.", "Its major modules include theoretical knowledge and practical clinical training. The syllabus differs from year to year, carefully structured to strike a balance between academic medical science and actual clinical skills."],
    subjects: [["Anatomy"], ["Physiology"], ["Biochemistry"], ["Community Medicine"], ["Forensic Medicine"], ["Surgery"], ["Paediatrics"]],
    careers: ["General practitioner", "Specialist doctor", "Medical officer", "Public health services", "Armed Forces Medical Services", "Corporate hospitals", "Healthcare management", "Medical writing and journalism", "Health informatics", "Pharmaceutical industry", "Health insurance", "Own clinic or hospital", "Telemedicine", "Practice abroad", "Medical adviser", "Public health advocacy"],
  },
  "md-anaesthesiology": {
    text: ["This postgraduate programme equips aspiring anaesthesiologists with advanced knowledge and skills in administering anaesthesia, managing pain, and ensuring patient safety during surgical procedures.", "It provides a strong foundation in the principles of anaesthesiology, including pharmacology, physiology, and pain management. Students gain hands-on experience in various anaesthetic techniques and procedures through clinical rotations in different departments."],
    subjects: [["Anatomy and physiology"], ["Pharmacology"], ["Anaesthesia equipment and monitoring"], ["Preoperative assessment and preparation"], ["Intraoperative anaesthesia management"], ["Postoperative care and pain management"], ["Critical care medicine"], ["Regional anaesthesia and pain management"], ["Paediatric anaesthesiology"], ["Obstetric anaesthesiology"]],
    also: "Students must also complete a research project and submit a dissertation as part of their graduation requirements.",
    careers: ["Anaesthesiologist", "Pain management specialist", "Critical care physician", "Obstetric anaesthesiologist", "Paediatric anaesthesiologist", "Regional anaesthesiologist", "Perioperative physician", "Anaesthesia researcher", "Anaesthesia educator", "Anaesthesia consultant"],
    approved: true, department: "anesthesiology",
  },
  "md-anatomy": {
    text: ["The programme is designed for medical graduates to deepen their understanding of human anatomy. It provides advanced theoretical knowledge and practical skills essential for careers in medical education, research, or clinical practice.", "It covers gross anatomy, histology, embryology, and neuroanatomy, with extensive hands-on coursework including cadaveric dissection, microscopic analysis, and radiographic interpretation. It culminates in a dissertation contributing to anatomical science."],
    subjects: [["Gross anatomy", "In-depth study of human body structures through dissection and practical demonstrations."], ["Histology", "Analysis of tissues at the microscopic level, including preparation and staining techniques."], ["Embryology", "Exploration of human development processes and congenital anomalies."], ["Neuroanatomy", "Detailed examination of the nervous system’s structure and clinical implications."], ["Radiological anatomy", "Learning to interpret anatomical structures through various imaging techniques, including X-rays and MRI."], ["Forensic anatomy", "Understanding the applications of anatomical knowledge in legal contexts."]],
    also: "Students also participate in research projects and seminars, enhancing their learning experience and preparing them for future academic and clinical roles.",
    careers: ["Medical educator", "Clinical anatomist", "Research scientist", "Forensic anatomist", "Medical consultant", "Embryologist", "Neuroanatomist", "Anatomy lecturer"],
    approved: true, department: "anatomy",
  },
  "md-biochemistry": {
    text: ["The programme is designed for medical graduates aiming to specialise in the biochemical aspects of health and disease. It equips students with advanced knowledge and practical skills in molecular biology, metabolism, clinical chemistry, and pharmacology.", "It encourages research through faculty-mentored projects, culminating in a dissertation that contributes to the field of biochemical science."],
    subjects: [["Molecular biology", "Understanding the molecular mechanisms of biological processes."], ["Clinical chemistry", "Analysing biochemical parameters for diagnostic purposes."], ["Metabolism", "Studying metabolic pathways and their regulation in health and disease."], ["Pharmacology", "Exploring the biochemical basis of drug action and development."], ["Translational research", "Bridging laboratory research with clinical applications."]],
    also: "Students also engage in electives, alongside rigorous training in laboratory techniques and instrumentation.",
    careers: ["Clinical biochemist", "Biochemistry professor", "Research scientist", "Laboratory manager", "Clinical research associate", "Quality control analyst", "Medical writer", "Forensic scientist", "Biotech consultant"],
    approved: true, department: "biochemistry",
  },
  "md-community-medicine": {
    text: ["The programme equips students with the necessary skills and knowledge to address public health issues effectively. It emphasises a multidisciplinary approach to healthcare, focusing on preventing and controlling diseases, health promotion, and the overall well-being of communities.", "Students engage in community-based projects, clinical rotations, and research initiatives guided by experienced faculty members."],
    subjects: [["Epidemiology of communicable and non-communicable diseases", "Understanding disease patterns, causes, and prevention strategies."], ["Health promotion and disease control", "Strategies for promoting health and preventing diseases within communities."], ["Nutritional assessment and programme implementation", "Assessing nutritional needs and implementing effective health programmes."], ["Research methodology and biostatistics", "Skills in conducting research and analysing health data."], ["Environmental and occupational health", "Addressing health issues related to ecological factors and workplace safety."], ["Health care administration and legislation", "Understanding health care systems’ legal and administrative aspects."]],
    also: "Students also engage in practical training and community outreach programmes, enhancing their skills in real-world settings.",
    careers: ["Public health specialist", "Epidemiologist", "Health policy adviser", "Community health officer", "Research scientist", "Health programme manager", "Consultant in public health", "Medical officer", "Health educator", "Clinical research associate"],
    approved: true, department: "community-medicine",
  },
  "md-dermatology-venereology-leprosy": {
    text: ["The programme equips aspiring dermatologists with advanced knowledge and skills in diagnosing and treating skin diseases, sexually transmitted infections, and leprosy.", "It covers various aspects of dermatology, including dermatopathology, cutaneous surgery, and aesthetic procedures, and allows students to work with patients in clinical settings, enhancing their clinical skills and decision-making abilities."],
    subjects: [["Basic sciences applied to dermatology", "Exploring the fundamental sciences concerning skin health and disease."], ["Dermatopathology", "Study of skin diseases at a microscopic level, focusing on diagnosis and treatment strategies."], ["Cutaneous surgery", "Techniques and practices in surgical interventions for various skin conditions."], ["Aesthetic dermatology", "Understanding cosmetic procedures and their applications in dermatology."], ["Management of skin diseases", "Comprehensive approaches to treating various dermatological conditions, including chronic and acute diseases."]],
    also: "The programme also includes clinical rotations, seminars, and research projects.",
    careers: ["Dermatologist", "Venereologist", "Leprologist", "Aesthetic practitioner", "Clinical researcher", "Medical consultant", "Academic faculty", "Cosmetic dermatologist", "Public health specialist"],
    approved: true, department: "dermatology",
  },
  "md-emergency-medicine": {
    text: ["The programme is designed to train medical graduates in the assessment, diagnosis, stabilisation, and management of critically ill and injured patients. It equips students with the knowledge and clinical expertise required to handle medical, surgical, paediatric, obstetric, and trauma emergencies.", "Students receive hands-on training in a multidisciplinary teaching hospital with exposure to diverse emergency cases. Residents develop competencies in emergency procedures, critical care, trauma management, resuscitation, disaster preparedness, and evidence-based clinical decision-making. The programme emphasises rapid response, teamwork, patient safety, and ethical medical practice."],
    subjects: [],
    also: "Clinical training takes place through emergency department postings, critical care units, trauma care, simulation-based learning, and multidisciplinary case management.",
    outcomes: ["Diagnose and manage medical and surgical emergencies efficiently.", "Perform advanced life support and emergency resuscitation procedures.", "Manage trauma, poisoning, cardiac, neurological, respiratory, and paediatric emergencies.", "Demonstrate leadership and teamwork during emergency response situations.", "Apply evidence-based clinical practices in emergency medicine.", "Conduct clinical research and contribute to advancements in emergency healthcare.", "Communicate effectively with patients, families, and multidisciplinary healthcare teams.", "Deliver ethical, patient-centred emergency care in diverse clinical settings."],
    careers: ["Emergency medicine specialist", "Consultant in emergency departments", "Trauma care specialist", "Critical care physician", "Academician and medical educator", "Research associate in emergency medicine", "Disaster management and emergency response specialist", "Hospital administrator in emergency services", "Critical care and emergency medicine fellow"],
    department: "emergency-medicine",
  },
  "md-forensic-medicine": {
    text: ["The programme focuses on applying medical principles in legal contexts, preparing graduates to become proficient forensic experts.", "Students engage in forensic science, including crime scene investigation, post-mortem examinations, and the analysis of medico-legal cases. The curriculum emphasises practical training alongside theoretical knowledge."],
    subjects: [["Forensic pathology", "Understanding the medical aspects of death and injury."], ["Toxicology", "Analysing the effects of drugs and poisons on the human body."], ["Forensic anthropology", "Identifying human remains and understanding skeletal trauma."], ["Forensic odontology", "Applying dental knowledge to legal cases."], ["Psychiatry and law", "Exploring the intersection of mental health and legal standards."], ["Medico-legal procedures", "Learning the legal implications of medical practice."]],
    also: "The programme also includes practical sessions, case studies, and exposure to real-world forensic investigations.",
    careers: ["Forensic pathologist", "Forensic toxicologist", "Medical examiner", "Forensic scientist", "Forensic anthropologist", "Forensic laboratory analyst"],
    approved: true, department: "forensic-medicine",
  },
  "md-general-medicine": {
    text: ["The programme is designed for aspiring physicians who wish to deepen their knowledge and skills in internal medicine. It emphasises a holistic approach to patient care, integrating clinical practice with medical research and evidence-based medicine.", "Students train across various specialities, including cardiology, pulmonology, gastroenterology, and neurology, and work alongside experienced faculty and healthcare professionals in clinical rotations."],
    subjects: [["Clinical medicine", "Focus on diagnosing and managing common and complex diseases."], ["Cardiology", "Understanding cardiovascular diseases, their pathophysiology, and treatment protocols."], ["Pulmonology", "Study of respiratory disorders and their management strategies."], ["Gastroenterology", "Exploration of gastrointestinal diseases and associated treatments."], ["Neurology", "Insight into neurological disorders and their clinical implications."]],
    also: "The curriculum also includes research methodology, ethics in medicine, and elective courses, and culminates in a mentored research project.",
    careers: ["Internist", "Clinician", "Consultant", "Diagnostician", "Physician-scientist", "Researcher", "Educator"],
    approved: true, department: "general-medicine",
  },
  "md-microbiology": {
    text: ["The programme equips students with advanced knowledge and skills in microbiology. It focuses on various aspects of microbiological sciences, including bacteriology, virology, mycology, parasitology, and immunology.", "Students engage in both theoretical and practical training, through laboratory work and clinical rotations, preparing them for careers in clinical diagnostics, research, and academia."],
    subjects: [["General microbiology", "Introduction to microbial life, classification, and physiology."], ["Medical microbiology", "Study of pathogens and their role in human diseases."], ["Bacteriology", "In-depth exploration of bacteria, their structure, function, and pathogenicity."], ["Virology", "Understanding viruses, their life cycles, and the diseases they cause."], ["Mycology", "Study of fungi and their impact on human health."], ["Immunology", "Examination of the immune system and its response to infections."], ["Parasitology", "Focus on parasites, their life cycles, and the diseases they cause."]],
    also: "The programme also includes elective subjects.",
    careers: ["Medical microbiologist", "Clinical research associate", "Infection control officer", "Public health microbiologist", "Quality control analyst", "Medical consultant", "Research scientist", "Microbiology educator", "Pharmaceutical microbiologist"],
    approved: true, department: "microbiology",
  },
  "md-paediatrics": {
    text: ["The programme equips medical graduates with the essential knowledge and skills in child health.", "It includes clinical rotations, research opportunities, and hands-on training in paediatric care, fostering a deep understanding of children’s physical, emotional, and developmental needs."],
    subjects: [["General paediatrics", "The principles of child health, including growth and development, nutrition, and immunisation."], ["Paediatric emergencies", "Urgent care scenarios, teaching students how to respond effectively in critical situations involving children."], ["Child psychology", "The psychological aspects of child development and behaviour."], ["Neonatology", "Caring for newborns, particularly those who are premature or have health complications."], ["Paediatric infectious diseases", "Common and rare infections in children, prevention, and treatment strategies."], ["Paediatric cardiology", "Congenital and acquired heart diseases in children, including diagnostic and therapeutic approaches."]],
    also: "The programme also includes elective modules, research projects, and opportunities for practical training.",
    careers: ["Paediatrician", "Neonatologist", "Paediatric cardiologist", "Paediatric endocrinologist", "Paediatric oncologist", "Paediatric gastroenterologist", "Researcher in paediatrics"],
    approved: true, department: "pediatrics",
  },
  "md-pathology": {
    text: ["The programme is for medical graduates who wish to specialise in pathology. It equips students with advanced knowledge and skills in diagnosing and managing diseases through laboratory medicine.", "Students learn to interpret laboratory results, conduct research, and apply their findings to clinical practice, making them integral to patient care and treatment planning."],
    subjects: [["General pathology", "Understanding the fundamental principles of disease processes."], ["Systemic pathology", "Study of diseases affecting specific organ systems."], ["Clinical pathology", "Focus on laboratory medicine, including haematology, microbiology, and biochemistry."], ["Histopathology", "Techniques for examining tissue samples to diagnose diseases."], ["Cytopathology", "Study of cells for diagnosis, including fine-needle aspiration cytology."], ["Molecular pathology", "Application of molecular biology techniques in disease diagnosis and research."]],
    also: "The programme also includes hands-on training in laboratory techniques, research methodologies, and clinical rotations.",
    careers: ["Pathologist", "Clinical pathologist", "Molecular pathologist", "Haematopathologist", "Cytopathologist", "Forensic pathologist", "Laboratory director", "Academic", "Researcher"],
    approved: true, department: "pathology",
  },
  "md-pharmacology": {
    text: ["The programme equips students with advanced knowledge and skills in pharmacology, preparing graduates for various roles in pharmaceutical research, clinical trials, and regulatory affairs.", "The curriculum covers pharmacodynamics, pharmacokinetics, pharmacogenomics, and drug development, so that students are well versed in the mechanisms of drug action and their clinical implications."],
    subjects: [["Pharmacodynamics", "Understanding the effects of drugs on biological systems and their mechanisms of action."], ["Pharmacokinetics", "Study of drug absorption, distribution, metabolism, and excretion."], ["Pharmacogenomics", "Exploration of how genetic variations affect individual responses to drugs."], ["Drug development", "Insight into the processes of bringing a new drug to market, including preclinical and clinical trial phases."], ["Translational research", "Bridging the gap between laboratory research and clinical application to enhance patient care."], ["Electives", "Opportunities to specialise in neuropharmacology, cardiovascular pharmacology, and pharmacoeconomics."]],
    also: "The programme culminates in a mentored research project and dissertation.",
    careers: ["Pharmacologist", "Clinical research associate", "Research scientist", "Drug safety associate", "Biomedical scientist", "Quality control analyst", "Regulatory affairs specialist", "Medical writer", "Research manager"],
    approved: true, department: "pharmacology",
  },
  "md-physiology": {
    text: ["The programme provides training in human physiology at the molecular, cellular, organ-system, and whole-body levels.", "Students gain expertise in cell physiology, biochemistry, biophysics, and clinical correlations through lectures, journal clubs, and hands-on laboratory sessions."],
    subjects: [["Advanced human physiology", "In-depth study of physiological functions and mechanisms."], ["Research methodology and biostatistics", "Training in research techniques and statistical analysis."], ["Systemic physiology", "Detailed exploration of the cardiovascular, respiratory, renal, gastrointestinal, endocrine, and reproductive systems."], ["Neurophysiology", "Understanding the physiology of the nervous system."], ["Pathophysiology", "Study of the physiological processes associated with disease."], ["Recent advances in physiology", "Keeping up with the latest developments in the field."], ["Electives", "Neurophysiology, reproductive physiology, cardiovascular physiology, and others."]],
    also: "Students also undertake a research project under the guidance of the faculty.",
    careers: ["Physiologist", "Medical researcher", "Academic faculty", "Clinical trial coordinator", "Healthcare consultant", "Biotech specialist", "Health educator", "Laboratory manager", "Medical writer"],
    approved: true, department: "physiology",
  },
  "md-psychiatry": {
    text: ["The programme is designed for medical graduates who aspire to specialise in mental health. It equips students with the necessary skills to diagnose and treat a wide range of psychiatric disorders.", "Students gain exposure to child and adolescent psychiatry, addiction psychiatry, geriatric psychiatry, forensic psychiatry, and community psychiatry. The programme culminates in a dissertation."],
    subjects: [["Psychopathology", "Understanding mental disorders and their classifications."], ["Psychopharmacology", "Study of medications used to treat psychiatric conditions."], ["Psychotherapy", "Techniques and methodologies for therapeutic interventions."], ["Child psychiatry", "Focused study on mental health issues in children and adolescents."], ["Geriatric psychiatry", "Addressing mental health challenges in the elderly population."], ["Forensic psychiatry", "Intersection of psychiatry and the legal system."]],
    also: "Students also participate in clinical rotations in hospitals and mental health clinics, and in research.",
    careers: ["Clinical psychiatrist", "Child and adolescent psychiatrist", "Forensic psychiatrist", "Neuropsychiatrist", "Staff psychiatrist", "Prison psychiatrist", "Consultant psychiatrist", "Psychiatric researcher"],
    approved: true, department: "psychiatry",
  },
  "md-radio-diagnosis": {
    text: ["The programme equips aspiring radiologists with advanced knowledge and skills in diagnostic imaging.", "It covers various imaging modalities, including X-rays, CT scans, MRI, and ultrasound, and fosters a deep understanding of radiology and patient care principles."],
    subjects: [["Basic sciences", "Anatomy, pathology, basic and radiation physics."], ["Imaging techniques", "Training in various imaging modalities, including X-ray, CT, MRI, and ultrasound."], ["Clinical rotations", "Hands-on experience in hospitals and imaging centres, allowing students to apply their knowledge in real-world settings."], ["Radiological procedures", "Learning about interventional radiology and advanced imaging techniques."]],
    also: "The syllabus is designed to ensure that graduates understand the technical aspects of radio-diagnosis and develop the critical thinking and problem-solving skills essential for effective patient management.",
    careers: ["Radiologist", "Interventional radiologist", "Medical imaging specialist", "Clinical radiologist", "Radiology consultant", "Research associate", "Academic faculty"],
    approved: true, department: "radio-diagnosis",
  },
  "md-respiratory-medicine": {
    text: ["The programme is for aspiring pulmonologists. It equips students with in-depth knowledge and practical skills necessary for diagnosing and managing a wide range of respiratory conditions, including chronic obstructive pulmonary disease (COPD), asthma, and interstitial lung disease.", "Students apply theoretical knowledge in clinical rotations and undertake mentored research projects. The programme culminates in a dissertation."],
    subjects: [["Pulmonary pathology", "Understanding the diseases affecting the lungs and their underlying mechanisms."], ["Critical care medicine", "Training in managing critically ill patients with respiratory failure and other acute conditions."], ["Sleep disorders", "Exploring the relationship between respiratory health and sleep, including conditions like sleep apnoea."], ["Chronic respiratory diseases", "Study of long-term respiratory conditions, their management, and treatment options."]],
    careers: ["Pulmonologist", "Lung disease specialist", "Sleep disorder specialist", "Critical care pulmonologist", "Interventional pulmonologist", "Clinician-scientist", "Academic researcher", "Consultant"],
    approved: true, department: "pulmonary-medicine",
  },
  "ms-general-surgery": {
    text: ["The programme provides extensive training in the examination, diagnosis, and surgical treatment of various conditions, focusing on specialised procedures involving the abdomen, breast, endocrine system, and soft tissues.", "It combines lectures and clinical rotations. Students gain hands-on experience in outpatient clinics and operation theatres at SGT Hospital, and develop diagnostic, clinical, and interpersonal skills."],
    subjects: [["Surgical oncology", "Understanding the surgical treatment of cancers."], ["Gastroenterology", "Surgical procedures related to the digestive system."], ["Vascular surgery", "Surgeries involving blood vessels."], ["Paediatric surgery", "Specialised surgical techniques for treating children."], ["Trauma surgery", "Management of surgical emergencies and trauma cases."]],
    also: "The syllabus combines lectures, clinical rotations, and practical sessions.",
    careers: ["General surgeon", "Surgical oncologist", "Paediatric surgeon", "Trauma surgeon", "Vascular surgeon", "Surgical researcher", "Academic surgeon", "Consultant surgeon", "Hospital administrator"],
    approved: true, department: "general-surgery",
  },
  "ms-obstetrics-gynaecology": {
    text: ["The programme covers the comprehensive management of pregnancy, childbirth, and disorders of the female reproductive system.", "It provides advanced training in antenatal care, high-risk pregnancies, oncology, urogynaecology, and infertility. Students gain hands-on experience through rotations at SGT Hospital’s obstetrics centre."],
    subjects: [["Basic sciences", "The fundamental biological and physiological principles related to obstetrics and gynaecology."], ["Obstetrics", "Prenatal care, labour management, and postpartum care, including complications during pregnancy and childbirth."], ["Gynaecology", "Disorders affecting the female reproductive system, including surgical techniques for treatment."], ["Care of the newborn", "Management of premature infants and common neonatal conditions."], ["Surgical training", "Techniques such as caesarean sections, hysterectomies, and laparoscopic surgeries."]],
    also: "The programme includes practical sessions, case studies, and assessments to ensure competency in obstetrics and gynaecology.",
    careers: ["Obstetrician", "Gynaecologist", "Fertility specialist", "Maternal-fetal medicine specialist", "Urogynaecologist", "Researcher", "Medical educator", "Health policy adviser", "Clinical consultant"],
    approved: true, department: "obstetrics-and-gynaecology",
  },
  "ms-ophthalmology": {
    text: ["The programme is designed to develop expertise in diagnosing, treating, and managing various eye diseases and disorders. The syllabus covers procedures such as cataract surgery, LASIK, and corneal transplants.", "Emphasising community ophthalmology, the programme also focuses on honing surgical skills. At SGT Hospital, students gain hands-on experience in surgeries and patient care under the mentorship of experienced faculty."],
    subjects: [["Basic sciences as applied to ophthalmology"], ["Clinical ophthalmology, including ocular surgery"], ["Optics, refraction, and investigative ophthalmology"], ["Medical and community ophthalmology, including recent advances"]],
    careers: ["Ophthalmologist", "Cataract surgeon", "Cornea specialist", "Glaucoma specialist", "Retina specialist", "Oculoplastic surgeon", "Paediatric ophthalmologist", "Neuro-ophthalmologist", "Ophthalmic researcher", "Ophthalmic educator"],
    approved: true, intake: 2, department: "ophthalmology",
  },
  "ms-orthopaedics": {
    text: ["The programme offers in-depth training in diagnosing, treating, and managing musculoskeletal disorders and injuries, across trauma, joint replacement, sports medicine, and paediatric orthopaedics. Graduates gain expertise in both nonsurgical and surgical approaches to orthopaedic care.", "Students engage in intensive practical training at SGT Hospital, in outpatient, inpatient, and emergency environments, and learn to manage conditions such as fractures, arthritis, and spinal disorders."],
    subjects: [["Basic sciences related to orthopaedics and trauma"], ["Orthopaedic pathology and microbiology"], ["Clinical pharmacology in orthopaedics"], ["Orthopaedic radiology"], ["Biomechanics and kinesiology"], ["Trauma management"], ["Paediatric orthopaedics"], ["Spine surgery"], ["Sports medicine and arthroscopy"], ["Joint replacement surgery"], ["Rehabilitation and prosthetics"]],
    careers: ["Orthopaedic surgeon", "Trauma surgeon", "Sports medicine specialist", "Paediatric orthopaedic surgeon", "Spine surgeon", "Joint replacement surgeon", "Orthopaedic consultant", "Researcher", "Rehabilitation specialist", "Medical educator"],
    approved: true, department: "orthopaedics",
  },
  "ms-oto-rhino-laryngology": {
    text: ["The programme is for those aspiring to specialise in ear, nose, and throat (ENT) disorders. It provides in-depth knowledge of ENT anatomy, diseases, and treatments, blending theoretical learning with extensive practical experience.", "The syllabus covers outpatient care and advanced surgical procedures such as tonsillectomy, mastoidectomy, septoplasty, tracheostomy, and laryngoscopy. Clinical rotations offer hands-on experience in paediatrics, head-neck oncology, vertigo, voice disorders, and other specialised areas."],
    subjects: [["Basic sciences", "Anatomy, physiology, and pathology related to the head and neck."], ["Diagnosis", "Diagnostic techniques, patient assessment, and management strategies."], ["Surgical training", "Open and minimally invasive surgical procedures specific to otolaryngology."], ["Subspecialities", "Paediatric otolaryngology, otology, rhinology, laryngology, and head and neck surgery."], ["Research and ethics", "Evidence-based practice, research methodologies, and ethical considerations in surgical care."]],
    also: "The programme incorporates lectures, hands-on training, and clinical rotations.",
    careers: ["ENT surgeon", "Otologist", "Rhinologist", "Laryngologist", "Head and neck surgeon", "Paediatric ENT specialist", "Voice specialist", "Sleep medicine specialist", "Medical consultant in ENT"],
    approved: true, department: "ent",
  },
  "msc-anatomy": {
    text: ["The programme offers systematic training in gross anatomy, histology, embryology, neuroanatomy, and radiological anatomy. Through extensive laboratory work, students learn specialised dissection techniques, microscopic analysis, and radiographic interpretation.", "It allows for customisation through elective courses and research projects, catering to individual interests and career goals."],
    subjects: [["Gross anatomy", "In-depth study and dissection of human body structures."], ["Histology", "Examination of tissue structures using light microscopy, including preparation and analysis of histological slides."], ["Embryology", "Exploration of human development stages and congenital malformations through models and specimens."], ["Neuroanatomy", "Comprehensive study of the nervous system, including the brain, spinal cord, and cranial nerves."], ["Radiological anatomy", "Understanding imaging techniques such as X-rays, CT scans, and MRI, focusing on their clinical applications."]],
    also: "The programme includes interactive lectures, practical sessions, and laboratory techniques such as preparing museum specimens and embalming. Students also engage in teaching assignments, participate in seminars, and complete a research thesis under faculty supervision.",
    careers: ["Medical educator", "Anatomist", "Research scientist", "Clinical anatomist", "Forensic scientist", "Medical writer", "Healthcare consultant", "Laboratory technician", "Anatomy technician"],
    department: "anatomy",
  },
  "msc-biochemistry": {
    text: ["The programme offers training in molecular biology, clinical chemistry, metabolism, immunology, endocrinology, and advanced laboratory techniques. Students learn to apply biochemistry concepts to medicine through courses in patho-biochemistry, molecular diagnostics, and drug development.", "The syllabus is designed to be flexible, allowing students to tailor their education by choosing electives and engaging in lab-based research under the guidance of the faculty."],
    subjects: [["Molecular biology"], ["Clinical biochemistry"], ["Metabolism and enzymology"], ["Immunology and endocrinology"], ["Advanced laboratory techniques"], ["Patho-biochemistry"], ["Molecular diagnostics"], ["Drug development"]],
    careers: ["Medical researcher", "Clinical biochemist", "Laboratory manager", "Pharmaceutical scientist", "Molecular diagnostics specialist", "Drug development scientist", "Endocrinology researcher", "Immunology researcher", "Metabolism specialist", "Biochemistry educator"],
    intake: 5, department: "biochemistry",
  },
  "msc-microbiology": {
    text: ["The programme equips students with advanced expertise in medical microbiology. It emphasises hands-on experience, allowing students to master specialised laboratory techniques for isolating and identifying microbial pathogens.", "Students can tailor their education by choosing electives such as microbial genomics, quality control, and research projects, all under the mentorship of the faculty."],
    subjects: [["Bacteriology", "Study of bacteria, their physiology, and role in human health and disease."], ["Virology", "Exploration of viruses, their structure, replication, and pathogenicity."], ["Mycology", "Examination of fungi and their impact on human health."], ["Parasitology", "Understanding of parasites, their life cycles, and their effects on hosts."], ["Immunology", "Study of the immune system and its role in defending against infections."], ["Molecular diagnostics", "Techniques for detecting and identifying pathogens at the molecular level."]],
    careers: ["Clinical microbiologist", "Research scientist", "Diagnostic laboratory technician", "Pharmaceutical R&D scientist", "Public health microbiologist", "Food safety microbiologist", "Environmental microbiologist", "Vaccine developer", "Bioinformatician", "Biotechnology specialist"],
    department: "microbiology",
  },
  "msc-pharmacology": {
    text: ["The programme offers an extensive understanding of pharmacological principles and their application in medical science, preparing students for diverse career paths in research, clinical practice, and the pharmaceutical industry.", "Students develop their skills through hands-on laboratory work and specialised drug testing and analysis techniques, and can customise their education with elective courses and research projects."],
    subjects: [["Pharmacodynamics", "The study of drug interactions with the body, including efficacy and toxicity."], ["Pharmacokinetics", "The study of drug absorption, distribution, metabolism, and elimination."], ["Therapeutics", "The application of pharmacological principles to patient care and treatment."], ["Pharmacogenomics", "Understanding genetic factors influencing drug response."], ["Drug development", "Insights into the processes of drug discovery and development."]],
    also: "The programme also includes practical laboratory sessions, workshops, and research projects.",
    careers: ["Pharmacologist", "Clinical research associate", "Research scientist", "Drug safety associate", "Biomedical scientist", "Quality control analyst", "Regulatory affairs specialist", "Medical writer", "Research manager"],
    department: "pharmacology",
  },
  "msc-physiology": {
    text: ["The programme offers an education in human physiology from molecular to whole-body perspectives, with a syllabus focused on hands-on laboratory work and advanced physiological techniques.", "Students can tailor their education by selecting electives in neurophysiology and cardiopulmonary physiology or engaging in research projects with the faculty."],
    subjects: [["Human physiology", "Exploration of physiological processes at the molecular and cellular levels."], ["Neurophysiology", "Study of the nervous system and its functions."], ["Cardiopulmonary physiology", "Examination of heart and lung physiology and their interactions."], ["Research methodology", "Training in research techniques and methodologies pertinent to medical physiology."], ["Elective courses", "Opportunities to specialise in specific areas of interest."]],
    also: "Students also engage in practical laboratory sessions, reinforcing theoretical knowledge and enhancing their research capabilities.",
    careers: ["Medical researcher", "Physiologist", "Clinical research associate", "Academic researcher", "Biotech specialist", "Health consultant", "Laboratory technician", "Medical writer", "Rehabilitation specialist"],
    department: "physiology",
  },
  "mph": {
    text: ["The programme aims to train students comprehensively in various aspects of public health, including biostatistics, epidemiology, health policy and management, environmental health, socio-behavioural sciences, and field-based research.", "It emphasises applied learning through projects focused on local public health issues. Students gain practical experience in designing, implementing, and evaluating public health programmes and policies."],
    subjects: [["Introduction to public health"], ["Epidemiology"], ["Biostatistics"], ["Health policy and economics"], ["Environmental health"], ["Occupational and industrial health"], ["Health systems management"], ["Research methods in public health"]],
    also: "Electives: communicable and non-communicable diseases, health of vulnerable populations, public health nutrition, and international health. The programme also includes extensive field training, research projects, and internships.",
    careers: ["Public health consultant", "Epidemiologist", "Biostatistician", "Health policy analyst", "Programme manager", "Research scientist", "Health educator", "Community health worker", "Public health administrator", "Environmental health specialist"],
    department: "community-medicine",
  },
  "phd-anatomy": {
    text: ["An advanced research programme for individuals passionate about exploring the intricacies of human structure and function. It provides a comprehensive understanding of anatomical sciences and equips students with the skills to conduct innovative research in various sub-disciplines of anatomy.", "Under the guidance of the faculty, students engage in research that bridges basic anatomical sciences with clinical applications, preparing them for leadership roles in academia, research institutions, and the biomedical industry."],
    subjects: [], careers: [], department: "anatomy",
  },
  "phd-biochemistry": {
    text: ["An advanced research programme for individuals passionate about unravelling the molecular basis of life and disease. It provides a comprehensive understanding of biochemical processes and equips students with the skills to conduct research in various areas of medical biochemistry.", "Under the guidance of the faculty, students engage in research that bridges basic biochemical sciences with clinical applications, preparing them for leadership roles in academia, research institutions, and the biotechnology and pharmaceutical industries."],
    subjects: [], careers: [], department: "biochemistry",
  },
  "phd-community-medicine": {
    text: ["An advanced research programme designed for medical professionals and public health experts seeking to make significant contributions to population health. It equips students with the skills to conduct high-quality research, develop innovative health interventions, and address complex public health challenges.", "Students engage in research under the guidance of experienced faculty, preparing them for leadership roles in academia, government agencies, and international health organisations."],
    subjects: [], careers: [], department: "community-medicine",
  },
  "phd-microbiology": {
    text: ["An advanced research programme for individuals passionate about exploring the world of microorganisms and their impact on human health. It provides a comprehensive understanding of microbial pathogens and equips students with the skills to conduct innovative research in various areas of medical microbiology.", "Under the guidance of the faculty, students engage in research that addresses critical challenges in infectious diseases, preparing them for leadership roles in academia, research institutions, and the healthcare industry."],
    subjects: [], careers: [], department: "microbiology",
  },
  "phd-pharmacology": {
    text: ["An advanced research programme for individuals passionate about drug discovery, development, and therapeutics. It provides a comprehensive understanding of pharmacological principles and equips students with the skills to conduct innovative research in various areas of medical pharmacology.", "Under the guidance of the faculty, students engage in research that addresses critical challenges in drug discovery and development, preparing them for leadership roles in academia, research institutions, and the pharmaceutical industry."],
    subjects: [], careers: [], department: "pharmacology",
  },
  "phd-physiology": {
    text: ["An advanced research programme for individuals passionate about understanding the complex functions of living organisms. It provides a comprehensive understanding of physiological processes and equips students with the skills to conduct innovative research in various areas of medical physiology.", "Under the guidance of the faculty, students engage in research that bridges basic physiological sciences with clinical applications, preparing them for leadership roles in academia, research institutions, and the healthcare industry."],
    subjects: [], careers: [], department: "physiology",
  },
}, (_, id) => id, (_, id) => id, ["department"]);
