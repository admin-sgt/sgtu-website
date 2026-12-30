/**
 * The nine departments, in the order of the home page. Text is condensed from each department's page on
 * sgtuniversity.ac.in/ahs/departments/ and from the home page. Radio imaging and anaesthesia have no page
 * on the live site: theirs come from the home page and the departments' own programmes, and their slugs are ours.
 */
export type DeptId = "radio" | "aott" | "nutri" | "life" | "audio" | "opto" | "mlt" | "neuro" | "cardiac";
export type Photo = { src: string; alt: string };
export type Department = {
  id: DeptId;
  slug: string;
  name: string;
  /** For the filter on the team page. */
  short: string;
  established?: string;
  /** One sentence, for lists and the page header. */
  lede: string;
  about: string[];
  focus: string[];
  /** A regulator’s approval, with its document. */
  approval?: { by: string; href: string };
  facilities?: { name: string; text: string }[];
  photo: Photo;
  photos: Photo[];
};

const img = (f: string) => `/ahs/img/${f}`;

export const departments: Department[] = [
  {
    id: "radio", slug: "radio-imaging-technology", name: "Radio Imaging Technology", short: "Radio Imaging",
    lede: "Radio-imaging technologists position the patient, control the exposure and produce the images that a diagnosis is read from.",
    about: [
      "The department teaches human anatomy, radiation physics, advanced diagnostic imaging and patient care. Students train on imaging equipment and learn radiation safety and protection.",
      "Its programmes cover X-ray, computed tomography, magnetic resonance imaging and ultrasound, and at master’s level also mammography, nuclear medicine and PET.",
    ],
    focus: ["Human anatomy", "Radiation physics", "Advanced diagnostic imaging", "Patient care"],
    photo: { src: img("about-3.jpg"), alt: "Students and a technologist beside a patient at the scanner" },
    photos: [{ src: img("lab-radio.jpg"), alt: "Students reading radiographs on screen" }, { src: img("programmes/bsc-radio-imaging.webp"), alt: "Students at the scanner with a patient under a sheet" }],
  },
  {
    id: "aott", slug: "anaesthesia-operation-theatre-technology", name: "Anaesthesia Operation Theatre Technology", short: "Anaesthesia and OT",
    lede: "The department trains technologists to prepare the operation theatre, set up anaesthesia equipment and monitor patients during surgery.",
    about: [
      "Students learn anaesthesia techniques, operation theatre procedures and management, medical equipment and instrumentation, and patient care. Clinical rotations take place at SGT Hospital.",
      "The master’s programme adds clinical pharmacology, applied physics, medical ethics and preparation for surgery.",
    ],
    focus: ["Theatre preparation", "Anaesthesia equipment", "Patient monitoring"],
    photo: { src: img("about-2.jpg"), alt: "Four students in theatre dress under operating lights" },
    photos: [{ src: img("programmes/bsc-anaesthesia.webp"), alt: "Three students in theatre caps and masks at a patient’s bedside" }, { src: img("programmes/msc-anaesthesia.webp"), alt: "Students in white coats taught beside an operating table" }],
  },
  {
    id: "nutri", slug: "nutritions-and-dietetics", name: "Nutrition and Dietetics", short: "Nutrition", established: "2014",
    lede: "The department covers human nutritional needs across the life cycle, with clinical, public health and sports nutrition at master’s level.",
    about: [
      "The department was established in 2014. It prepares professionals in public health, dietetics, nutrition and food science who can contribute to the social, economic and health development of the country.",
      "Dietetics studies how food and nutrition affect human health. The field places a strong emphasis on public health and on educating people about dietary choices.",
    ],
    focus: ["Clinical nutrition", "Public health nutrition", "Sports nutrition"],
    photo: { src: img("lab-nutri.jpg"), alt: "Two students weighing out an ingredient in the food laboratory" },
    photos: [{ src: img("departments/nutrition-1.webp"), alt: "A student loading a sample into laboratory equipment" }, { src: img("departments/nutrition-2.webp"), alt: "A class working along the benches of the nutrition laboratory" }],
  },
  {
    id: "life", slug: "microbiology", name: "Life Sciences", short: "Life Sciences",
    lede: "The department covers microbiology and biotechnology, including the study of bacteria, viruses, fungi, protozoa, cells and genes.",
    about: [
      "The department teaches life sciences, biotechnology and bioinformatics. It prepares students for higher study, or for work as microbiologists, biotechnologists and bioinformaticians in clinical, agricultural, industrial, food and molecular laboratories.",
      "The doctoral programme in biotechnology combines scientific principles with practical application, in basic and applied research.",
    ],
    focus: ["Medical microbiology", "Pharmaceutical microbiology", "Biotechnology"],
    photo: { src: img("departments/life-sciences-3.webp"), alt: "Three students and a teacher examining a culture plate" },
    photos: [{ src: img("lab-life.jpg"), alt: "Three students working at a laminar flow cabinet" }, { src: img("departments/life-sciences-2.webp"), alt: "Two students in gloves at the laboratory bench" }],
  },
  {
    id: "audio", slug: "audiology-and-speech-language-pathology", name: "Audiology and Speech Language Pathology", short: "Audiology and Speech",
    lede: "The department specialises in hearing, balance, speech and language.",
    about: [
      "The department combines professional education, basic and translational research in speech, language and hearing science, and direct clinical services, including community education.",
      "Its work is directed at the quality of life of people with speech, language and hearing disorders across the life span.",
    ],
    focus: ["Audiology", "Speech and language disorders", "Clinical services", "Community education"],
    approval: { by: "Rehabilitation Council of India", href: "https://sgtuniversity.ac.in/ahs/docs/rci-approval.pdf" },
    facilities: [
      { name: "Audiology laboratory", text: "Used to assess and manage hearing and balance disorders. It is built to ANSI standards, for an acoustically controlled environment." },
      { name: "Speech communication laboratory", text: "For the evaluation and training of speech, language and communication, with tools for acoustic and perceptual analysis of speech." },
      { name: "Recording room", text: "Acoustically treated and equipped for audio and speech assessment, recording, analysis and playback." },
      { name: "Case history room", text: "A private, sound-treated room for interviews with patients before diagnosis and treatment planning." },
      { name: "Multipurpose hall", text: "For group therapy sessions, creative tasks and workshops for children with special needs." },
      { name: "Library and learning centre", text: "Textbooks, journals and reference materials in audiology and speech therapy, with a quiet space for study." },
      { name: "Computer centre", text: "Systems and internet access for project work, literature reviews and data analysis." },
      { name: "Accessible premises", text: "Ramps, accessible washrooms and lift access to all floors of the hospital." },
    ],
    photo: { src: img("departments/audiology-4.webp"), alt: "Two students testing a man’s hearing through the window of a sound-treated room" },
    photos: [{ src: img("departments/audiology-5.webp"), alt: "Two students in a speech therapy session with a child" }, { src: img("departments/audiology-7.webp"), alt: "Students making posters around a table in the multipurpose hall" }],
  },
  {
    id: "opto", slug: "optometry", name: "Optometry", short: "Optometry",
    lede: "The department covers eye examination, lens fitting, vision therapy and low vision rehabilitation.",
    about: [
      "Optometrists examine patients’ eyes to find vision problems and eye diseases, provide vision therapy and low vision rehabilitation, and fit and adjust spectacles, contact lenses and other corrective devices.",
      "The department’s stated aim is to be a leading institution in optometric education, research and clinical practice.",
    ],
    focus: ["Paediatric optometry", "Geriatric optometry", "Sports vision", "Low vision", "Contact lenses"],
    photo: { src: img("about-4.jpg"), alt: "Students using an automated instrument to examine a man’s eyes" },
    photos: [{ src: img("lab-opto.jpg"), alt: "A student at a microscope while three others take notes" }, { src: img("programmes/master-optometry.webp"), alt: "A student fitting a trial frame for a patient" }],
  },
  {
    id: "mlt", slug: "medical-laboratory-technology-and-biochemistry", name: "Medical Laboratory Technology and Biochemistry", short: "Medical Laboratory", established: "2013",
    lede: "The department trains students in laboratory diagnosis across haematology, biochemistry, histology, immunology and molecular diagnostics.",
    about: [
      "The department was established in 2013. It trains professionals who perform diagnostic tests, analyse biological samples and contribute to patient care.",
      "The curriculum combines theory with practical training in clinical microbiology, biochemistry, haematology, histology, human anatomy, physiology, hospital management, immunology and molecular diagnostics.",
      "Graduates can work in hospitals and clinics, research laboratories, pharmaceutical and biotechnology companies, public health departments, and veterinary and forensic laboratories. Postgraduates may also teach, train new professionals, or advise on setting up laboratories.",
    ],
    focus: ["Haematology", "Clinical biochemistry", "Histology", "Immunology", "Molecular diagnostics"],
    photo: { src: img("departments/mlt-1.webp"), alt: "A teacher showing two students a sample tube in the laboratory" },
    photos: [{ src: img("dept-mlt.webp"), alt: "A student at a microscope in the medical laboratory" }, { src: img("lab-biochem.jpg"), alt: "Students and a teacher at work in the biochemistry laboratory" }],
  },
  {
    id: "neuro", slug: "neurosciences", name: "Neurosciences", short: "Neurosciences",
    lede: "The department combines the study of the nervous system, from genes to behaviour, with neurotechnology.",
    about: [
      "The department takes a multidisciplinary approach to the nervous system: its structure, function, development, genetics, biochemistry, physiology and pathology. Neurotechnology brings in computer science, to develop tools and techniques for studying and supporting neural function.",
      "The curriculum includes training for paramedical careers in neurological care, and for specialised roles such as intraoperative neuro-monitoring, which protects patients during neurosurgery.",
      "Its programmes prepare students for work in academia, healthcare, biotechnology, artificial intelligence and paramedical sciences.",
    ],
    focus: ["Neurophysiology", "Neurotechnology", "Intraoperative monitoring"],
    photo: { src: img("departments/neurosciences-2.webp"), alt: "Electrodes being placed on a student’s head while others take notes" },
    photos: [{ src: img("lab-neuro.jpg"), alt: "Students around a patient’s bed in the neurophysiology laboratory" }, { src: img("programmes/msc-neurosciences.webp"), alt: "Students and a teacher studying a film of brain scans" }],
  },
  {
    id: "cardiac", slug: "cardiac-perfusion-and-renal", name: "Cardiac, Perfusion and Renal Dialysis Technology", short: "Cardiac, Perfusion, Renal", established: "2019",
    lede: "The department trains technologists for the cardiac catheterisation laboratory, the heart-lung machine and the dialysis unit.",
    about: [
      "The department was established in 2019. Cardiac technologists perform diagnostic tests such as ECG, stress testing, 2D echocardiography, Holter monitoring and ambulatory blood pressure monitoring, and assist the cardiologist during catheterisation.",
      "Perfusionists operate the heart-lung machine during cardiac surgery. Renal dialysis technologists carry out dialysis.",
      "The curriculum combines theory with practical training in clinical cardiology, adult and paediatric cardiac diseases, catheterisation laboratory procedures, cardiac surgery, renal disease and dialysis technique.",
    ],
    focus: ["ECG and stress testing", "2D echocardiography", "Holter monitoring", "Heart-lung machine", "Dialysis"],
    photo: { src: img("lab-cardiac.webp"), alt: "A teacher demonstrating a dialysis machine to four students" },
    photos: [{ src: img("programmes/bsc-cardiac.webp"), alt: "Students in theatre dress around a patient in the catheterisation laboratory" }, { src: img("programmes/bsc-dialysis.webp"), alt: "Students at the bedside of a patient connected to a dialysis machine" }],
  },
];

export const deptUrl = (d: Pick<Department, "slug">) => `/ahs/departments/${d.slug}`;
export const deptById = Object.fromEntries(departments.map((d) => [d.id, d])) as Record<DeptId, Department>;
