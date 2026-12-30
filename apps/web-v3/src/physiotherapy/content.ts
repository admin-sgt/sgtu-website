/**
 * Everything the Physiotherapy page says about the faculty.
 *
 * Source: sgtuniversity.ac.in/physiotherapy and its subpages (home, about, departments,
 * programmes, placements, news, blogs, professor profiles), read 29 Dec 2026. Nothing is invented.
 *
 * To confirm with the faculty before launch:
 *  - its name: the live site says both "School of" and "Faculty of Physiotherapy";
 *  - BPT eligibility: the programme page asks for 50% under Eligibility but 60% in its FAQ. 50% is used here;
 *  - the BPT page's subject list is a nursing careers list by mistake, so the subjects in data/courses.ts come from the official blogs;
 *  - the BPT internship: the programme page says one year, the blogs six months. One year is used here;
 *  - the 2026 brochure (assets/brochures-2026/physio.pdf) is a broken link, so it is left out;
 *  - the graduates' consent to their portraits.
 */
import { live } from "@/data/site";

export const name = "Physiotherapy";
export const path = "/physiotherapy";
export const seo = {
  title: "Faculty of Physiotherapy",
  description:
    "Study physiotherapy at SGT University, Gurugram: BPT, MPT in six specialisations, sports science, strength and conditioning and Ph.D., with clinical training at the 800+ bed SGT Hospital.",
};

/** The faculty menu: the homepage's main sections in order. */
export const contents = [
  { id: "careers", label: "Careers" },
  { id: "study", label: "Programmes" },
  { id: "departments", label: "Departments" },
  { id: "training", label: "Training" },
  { id: "instruments", label: "Labs" },
  { id: "faculty", label: "Faculty" },
  { id: "research", label: "Research" },
  { id: "life", label: "Student life" },
  { id: "admission", label: "Admission" },
];

/* ── Programmes ────────────────────────────────────────────────────── */
const programme = (slug: string) => `${path}/programmes/${slug}`;
export type Programme = { degree: string; subject: string; level: string; time: string; fee: string; entry: string; about: string; learn: string[]; work: string[]; href: string; tracks?: { name: string; fee: string }[]; tracksTitle?: string };
export const programmes: Programme[] = [
  {
    degree: "BPT", subject: "Bachelor of Physiotherapy", level: "Undergraduate", time: "4 years + 1-year internship", fee: "₹2,40,000 a year",
    entry: "10+2 with Physics, Chemistry and Biology, at least 50%. Admission is on merit. Minimum age 17.",
    about: "Human anatomy, physiology, pathology and therapeutic technique, taught alongside hands-on practice, followed by a compulsory year of internship.",
    learn: ["Assess and manage neuromuscular, musculoskeletal and cardiopulmonary conditions", "Use advanced techniques for rehabilitation and pain management", "Work in teams across hospitals, sports facilities and community health centres"],
    work: ["Clinical physiotherapist", "Sports physiotherapist", "Paediatric physiotherapist", "Geriatric care therapist", "Ergonomics specialist"],
    href: programme("bpt-bachelor-of-physiotherapy"),
  },
  {
    degree: "B.Sc.", subject: "Sports and Exercise Sciences", level: "Undergraduate", time: "3 years + 1-year internship", fee: "₹1,20,000 a year",
    entry: "10+2 in Science, Commerce or Arts, at least 50%, with English as a main subject.",
    about: "The science of training, performance and recovery, with internships in fitness centres, sports teams and hospitals.",
    learn: ["Anatomy and exercise physiology", "Biomechanics and kinesiology of sports", "Methods of training and conditioning", "Prevention and rehabilitation of sports injuries", "Sports biochemistry, psychology and nutrition"],
    work: ["Sports scientist", "Exercise physiologist", "Athletic trainer", "Sports biomechanist"],
    href: programme("bsc-sports-science"),
  },
  {
    degree: "MPT", subject: "Master of Physiotherapy", level: "Postgraduate", time: "2 years", fee: "From ₹1,50,000 a year",
    entry: "A regular BPT from a recognised university, the SGT University entrance exam, and registration with the National Commission for Allied and Healthcare Professions.",
    about: "Advanced theory and clinical training in one of six specialisations, with applied biomechanics, biostatistics and a dissertation.",
    learn: ["Clinical expertise in the chosen specialisation", "Advanced techniques of diagnosis, rehabilitation and treatment", "Research, applied to evidence-based practice"],
    work: ["Advanced clinical specialist", "Sports team physiotherapist", "University professor", "Community health rehabilitation expert"],
    href: programme("mpt-master-of-physiotherapy"), tracksTitle: "Six specialisations",
    tracks: [{ name: "Orthopaedics", fee: "₹2,00,000" }, { name: "Sports", fee: "₹2,00,000" }, { name: "Neurology", fee: "₹2,00,000" }, { name: "Cardiopulmonary", fee: "₹1,50,000" }, { name: "Obstetrics and Gynaecology", fee: "₹1,50,000" }, { name: "Community Based Rehabilitation", fee: "₹1,50,000" }],
  },
  {
    degree: "M.Sc.", subject: "Strength and Conditioning", level: "Postgraduate", time: "1 year", fee: "₹1,50,000 a year",
    entry: "At least 50% in a bachelor’s degree in sports science, physiotherapy, physical education or sports coaching, or a three-year degree with a PG Diploma in the field. Admission is on merit.",
    about: "A one-year intensive that joins laboratory teaching to field placements, micro-certifications and a supervised research project.",
    learn: ["Periodised, evidence-based strength programmes", "Athlete testing with force platforms, wearable sensors and video analysis", "Sports nutrition, recovery and injury management"],
    work: ["Strength and conditioning coach", "Performance analyst", "Return-to-play specialist", "Sports scientist"],
    href: programme("msc-in-strength-conditioning"),
  },
  {
    degree: "PG Diploma", subject: "Strength and Conditioning", level: "Postgraduate", time: "1 year", fee: "₹1,20,000 a year",
    entry: "A bachelor’s degree in any discipline, at least 50%. Sporting, coaching, fitness or allied health experience is preferred.",
    about: "A bridge into sports science for graduates of any subject, with practical coaching and performance testing.",
    learn: ["Exercise physiology, biomechanics and sports nutrition", "Fitness assessment and movement screening", "Coaching and athlete monitoring"],
    work: ["Strength and conditioning coach", "Performance coach", "Assistant sports scientist"],
    href: programme("pg-diploma-in-strength-conditioning"),
  },
  {
    degree: "Ph.D.", subject: "Physiotherapy", level: "Doctoral", time: "3 to 5 years", fee: "₹75,000 a semester",
    entry: "Master of Physiotherapy, at least 55%, with English as a main subject.",
    about: "Original research with mentorship, laboratory access and guidance on funding and ethical approval.",
    learn: ["Design and test evidence-based protocols", "Publish in indexed national and international journals"],
    work: ["Research scientist", "Principal investigator", "Clinical director", "Health policy advisor"],
    href: programme("phd-in-physiotherapy"), tracksTitle: "Research areas",
    tracks: [{ name: "Cardiopulmonary", fee: "" }, { name: "Neurology", fee: "" }, { name: "Orthopaedics", fee: "" }, { name: "Sports", fee: "" }],
  },
];

/* ── The knee ──────────────────────────────────────────────────────── */
/** Knee flexion needed in daily life: Rowe, Myles, Walker, Nutton, Gait & Posture 12 (2000), measured in twenty healthy older adults. */
export const knee = {
  source: "Rowe et al., Gait & Posture, 2000",
  sourceHref: "https://pubmed.ncbi.nlm.nih.gov/10998612/",
  steps: [
    { at: 0, title: "Straight", text: "At 0° the quadriceps holds the leg out. It pulls through the kneecap, which works as a pulley at the front of the joint." },
    { at: 72, title: "Walking", text: "Walking takes less than 90° of bend, even on a slope. The calf and hamstrings shorten as the shin swings back." },
    { at: 108, title: "Stairs and chairs", text: "Climbing a stair or rising from a chair takes 90° to 120°. A bend of 110° is a sensible goal for rehabilitation." },
    { at: 135, title: "Getting out of a bath", text: "This takes about 135°. The thigh meets the calf, and the joint is close to the end of its range." },
  ],
};

/* ── Departments ───────────────────────────────────────────────────── */
const department = (slug: string) => `${path}/departments/${slug}`;
export const departments = [
  { id: "orthopaedics", name: "Orthopaedics", head: "Dr. Priyanka Rishi", about: "The prevention, assessment and rehabilitation of conditions of bone, joint and muscle, taught with manual therapy, joint mobilisation models and motion analysis.", treats: ["Fractures", "Ligament injuries", "Joint replacement recovery", "Spinal dysfunction", "Tendinopathy"], shows: "The shoulder blade from behind, with the rotator cuff that steadies the joint", href: department("orthopaedics") },
  { id: "neurology", name: "Neurology", head: "Dr. Saurabh Kumar", about: "Restoring independence after injury to the brain, spinal cord or nerves, through motor relearning, sensory integration, balance training and task-specific exercise.", treats: ["Stroke", "Spinal cord injury", "Parkinson’s disease", "Multiple sclerosis", "Cerebral palsy"], shows: "The brain and the spinal column, with the near side of the skull removed", href: department("neurology") },
  { id: "cardiopulmonary", name: "Cardiopulmonary", head: "Dr. Saurabh Kumar", about: "Rehabilitation of the heart and lungs, on the ward and in intensive care: airway clearance, breathing exercise, aerobic conditioning and early mobilisation.", treats: ["COPD and asthma", "Heart failure", "Coronary artery disease", "Post-surgical recovery", "ICU support"], shows: "The heart, airways and diaphragm, with the left chest wall removed", href: department("cardio-pulmonary") },
  { id: "sports", name: "Sports", head: "Dr. Jaganjyoti Das", about: "Performance, injury prevention and return to play. Students work at field-side, on internships, at sports camps and at events.", treats: ["Acute injuries", "Overuse injuries", "Movement screening", "Taping and massage", "Return to play"], shows: "The muscles of a body in full running stride", href: department("sports") },
  { id: "obstetrics", name: "Obstetrics and Gynaecology", head: "Dr. Priyanka Rishi", about: "Women’s health across the lifespan, learned on birthing models and pelvic floor simulators, then in antenatal and postnatal wards at SGT Hospital.", treats: ["Pregnancy-related pain", "Postnatal recovery", "Pelvic floor dysfunction", "Urinary incontinence", "Recovery after surgery"], shows: "The female pelvis, with the pelvic floor and the deep muscles of the hip", href: department("obstetrics-and-gynaecology") },
  { id: "community", name: "Community Based Rehabilitation", head: "Dr. Jaganjyoti Das", about: "Inclusive, rights-based rehabilitation in rural, tribal and underserved urban areas, through mobile clinics, school programmes and home care.", treats: ["Cerebral palsy", "Post-polio paralysis", "Amputation", "Stroke", "Developmental delay"], shows: "The whole body, reaching overhead", href: department("community-based-rehabilitation") },
];

/* ── Classroom to clinic ───────────────────────────────────────────── */
export const training = [
  { id: "foot-model", stage: "Anatomy", text: "Learning the bones of the foot and ankle by hand, on a model.", alt: "A student in a white coat holds a skeletal model of the foot and ankle while classmates watch", w: 34 },
  { id: "vr-balance", stage: "Movement science", text: "Balance on a rocker board, wearing a virtual reality headset.", alt: "A student in a VR headset balances on a blue rocker board beside a supervisor", w: 52 },
  { id: "spine-model", stage: "Clinical assessment", text: "Reading a patient’s back against a model of the spine.", alt: "Students compare a model spine with the back of a volunteer lying on a treatment table", w: 58 },
  { id: "icu", stage: "Rehabilitation", text: "Moving a patient’s leg early, rehearsed on a simulator at the bedside.", alt: "A student mobilises the leg of a patient simulator in a hospital bed while others observe", w: 58 },
  { id: "ringside", stage: "Professional practice", text: "Beside the mat at a WAKO India kickboxing tournament.", alt: "Two physiotherapy students attend to a kickboxer beside a competition mat", w: 50 },
];

/* ── Laboratories and equipment ────────────────────────────────────── */
/** The three models are studio visualisations made for this page. `from` is where the live site mentions the instrument. */
export const instruments = [
  { id: "goniometer", name: "Goniometer", text: "Two arms and a scale of degrees. One arm lies along the still bone, the other follows the moving one, and the angle between them is the joint’s range.", from: "" },
  { id: "blades", name: "Soft-tissue blades", text: "Polished steel edges for instrument-assisted soft-tissue mobilisation, or IASTM: long strokes that find and work on stiff tissue.", from: "Taught in the Department of Sports Physiotherapy" },
  { id: "cups", name: "Therapy cups", text: "A cup lifts skin and the tissue beneath it by suction, where a hand can only press down.", from: "Taught in the Department of Sports Physiotherapy" },
];
export const equipment = [
  { by: "Sports", what: "Motion analysis systems, EMG feedback, GPS tracking, cryotherapy and thermotherapy, proprioceptive and neuromuscular retraining tools" },
  { by: "Orthopaedics", what: "Manual therapy equipment, biomechanics software, strength assessment, virtual anatomy tools, joint mobilisation models" },
  { by: "Obstetrics and Gynaecology", what: "Birthing mannequins, pelvic floor rehabilitation simulators, biofeedback units, postpartum assessment models" },
];
export const labPhotos = [
  { id: "dynamometers", text: "Testing grip strength on dynamometers at Physio Exuberance 2025.", alt: "A visitor squeezes a digital hand dynamometer; more dynamometers lie on the table in front of him" },
  { id: "treadmill", text: "Around the treadmill in the exercise laboratory.", alt: "Students in white coats gather round a treadmill with a supervisor" },
  { id: "elbow", text: "Supporting the arm through its range on a patient simulator.", alt: "Students gather round a patient simulator while one supports its arm on a pillow" },
];

/* ── Dean ──────────────────────────────────────────────────────────── */
export const dean = {
  name: "Dr. Pooja Anand",
  role: "Professor and Dean",
  quote: "The faculty prides itself on creating an environment of substantial academic freedom, overlaid by rigorous, self-imposed standards of excellence and socially responsive practices.",
  more: "We willingly submit ourselves to a unique, rigorous, open and continuous process of appraisal and feedback from the students. Our faculty plays a hands-on role in the governance of the teaching methodology and assumes total ownership of collective decisions.",
  bio: "Ph.D. in sports physiotherapy, with 21 years’ experience, 40 publications and 11 awards. Took part in a collaborative research programme at the University of Tsukuba on a Japanese Government scholarship.",
  href: `${path}/meet-the-dean`,
};

/* ── Research ──────────────────────────────────────────────────────── */
export const professor = (slug: string) => `${path}/professors/${slug}`;
export const research: { kind: string; title: string; text: string; who: string; href: string }[] = [
  { kind: "Funded study", title: "Sudden cardiac death in Indian athletes", text: "A ₹16 lakh grant from the Ministry of Youth Affairs and Sports for artificial-intelligence-driven risk stratification.", who: "Dr. Pooja Bhati", href: professor("dr-pooja-bhati") },
  { kind: "Patent", title: "A connected device that detects diabetic neuropathy", text: "An IoT-based device. Its inventor also holds an international research grant from the International Headache Society, UK.", who: "Dr. Piyush Singh", href: professor("dr-piyush-singh") },
  { kind: "Doctoral research", title: "What muscles do at the neck and shoulder blade", text: "Electromyographic study of cervical and scapular biomechanics, followed by more than seven prototype diagnostic devices built with students.", who: "Dr. Jaganjyoti Das", href: professor("dr-jaganjyoti-das") },
  { kind: "Copyrighted protocol", title: "Physiotherapy for lumbar spinal stenosis", text: "A treatment protocol for the narrowing of the lower spinal canal.", who: "Dr. Saurabh Kumar", href: professor("dr-saurabh-kumar") },
  { kind: "Doctoral research", title: "A three-dimensional healthcare approach in PCOS", text: "Physiotherapy research in women’s health.", who: "Dr. Renuka Jakhar", href: professor("dr-renuka-jhakar") },
];
export const conference = { title: "14th World Joint Conference 2027", text: "Adaptations in Medicine, Sports, Rehabilitation and Cardiovascular Sciences, by SGT University and ISAM", when: "February 2027", href: live("/conference/amsrc-2027/") };
export const amaze = {
  title: "Amaze the Balance", by: "Annu, Palak, Jaskaran and Akansha, BPT fourth year, with Dr. Anushree Rai, Dr. Aarti Gupta and Dr. Aditi",
  text: "A balance trainer for children with neurological disorders. A picture board, textured surfaces and a base that turns and tilts work on sight, touch and the inner ear together. Final-year students showed it at Synergy 2024.",
  alt: "Students in white coats stand with their balance trainer at the Synergy 2024 exhibition", href: `${path}/blogs/amaze-the-balance-paediatric-balance-training`,
};

/* ── Careers ───────────────────────────────────────────────────────── */
export const graduates = [
  { id: "sweety", name: "Sweety Gupta", at: "Abhinav Futuristics", batch: "2023–25" }, { id: "astha-mahajan", name: "Astha Mahajan", at: "Painflame", batch: "2023–25" },
  { id: "mohit", name: "Mohit Kumar", at: "Ahamyo Clinic", batch: "2023–25" }, { id: "pooja", name: "Pooja Maharana", at: "Prokinesia", batch: "2023–25" },
  { id: "rashi", name: "Rashi Singhal", at: "IBS Hospital", batch: "2023–25" }, { id: "kajal", name: "Kajal Jain", at: "Aktivhealth Clinic", batch: "2023–25" },
  { id: "ayesha", name: "Ayesha", at: "DNPR", batch: "2020–24" }, { id: "avrajit", name: "Avrajit Sarkar", at: "Painflame", batch: "2023–25" },
  { id: "vandana", name: "Vandna Sharma", at: "Qi Spine Clinic", batch: "2023–25" }, { id: "ritik", name: "Ritik Gupta", at: "IBS Hospital", batch: "2023–25" },
  { id: "mahima", name: "Mahima", at: "Prokinesia", batch: "2023–25" }, { id: "yashita", name: "Yashita", at: "Qi Spine Clinic", batch: "2023–25" },
  { id: "aditi-thakur", name: "Aditi Thakur", at: "Painflame", batch: "2023–25" }, { id: "pooja-rana", name: "Pooja Rana", at: "Active Health Clinic", batch: "2023–25" },
];
/** The logos on the live placements page, each once. That page does not say which of them recruit and which train or partner. */
export const organisations = [
  { id: "medanta", name: "Medanta" }, { id: "max-healthcare", name: "Max Healthcare" }, { id: "blk", name: "BLK Super Speciality Hospital" }, { id: "sir-ganga-ram", name: "Sir Ganga Ram Hospital" },
  { id: "spinal-injuries", name: "Indian Spinal Injuries Centre" }, { id: "manipal", name: "Manipal Hospitals" }, { id: "rml-hospital", name: "Dr. Ram Manohar Lohia Hospital, New Delhi" }, { id: "batra", name: "Batra Hospital" },
  { id: "park", name: "Park Hospital" }, { id: "esic", name: "ESIC" }, { id: "rml-institute", name: "Dr. Ram Manohar Lohia Institute, Lucknow" }, { id: "podiatry", name: "Indian Podiatry Association" },
  { id: "special-olympics", name: "Special Olympics Bharat" }, { id: "spastic-society", name: "Spastic Society of Gurgaon" }, { id: "nus", name: "National University of Singapore" }, { id: "binawan", name: "Universitas Binawan" },
];
export const placementsHref = `${path}/placements`;

/* ── Student life ──────────────────────────────────────────────────── */
export const voices = [
  { quote: "Physiotherapy combines my loves: science, people, and physical activity. I’ve always been fascinated by the human body.", who: "Hemant Kumar", of: "BPT, batch of 2019" },
  { quote: "Teachers focus not just on academic but personality growth too.", who: "Annu", of: "BPT, batch of 2021" },
  { quote: "I came from Assam and my first campus visit left me awestruck.", who: "Epsitha Kakoti", of: "MPT, batch of 2022" },
];
const news = (slug: string) => `${path}/news-and-events/${slug}`;
export const events = [
  { id: "antenatal-camp", when: "December 2025", title: "Antenatal physiotherapy camp", text: "MPT and BPT students guided around 20 expectant mothers through posture, Swiss ball and TheraBand exercise.", alt: "Students and faculty outside the health centre where the antenatal camp was held", href: news("antenatal-physiotherapy-health-camp") },
  { id: "exuberance", when: "September 2025", title: "Physio Exuberance 2025", text: "Twelve days for World Physiotherapy Day: over 400 employees screened and more than 750 students taking part.", alt: "Students and village elders gathered for a group photograph at Physio Exuberance", href: news("physio-exuberance-2025") },
  { id: "kho-kho", when: "June 2025", title: "International Kho Kho Course", text: "Level III-A coaching with the Kho Kho Federation of India, with participants from 10 countries.", alt: "Participants of the international Kho Kho course fill a stage", href: news("international-kho-kho-course-level-III-a-2025") },
  { id: "psychology", when: "March 2025", title: "Sports psychology for athletes", text: "Dr. Garry Kuan of Universiti Sains Malaysia on how athletes and their muscles respond to pressure.", alt: "Dr. Garry Kuan and faculty members light a lamp before his talk", href: news("expert-talk-on-sports-psychology-organized-at-sgt-university") },
];
export const newsHref = `${path}/news-and-events`;

/** The faculty's other pages, listed at the foot of each one. */
export const pages = [
  { label: "About the faculty", href: `${path}/about` }, { label: "Meet the Dean", href: `${path}/meet-the-dean` }, { label: "Our team", href: `${path}/our-team` },
  { label: "All programmes", href: `${path}/programmes` }, { label: "Departments", href: `${path}/departments` }, { label: "Placements", href: placementsHref },
  { label: "News and events", href: newsHref }, { label: "Articles", href: `${path}/blogs` }, { label: "Scholarships", href: `${path}/scholarships` },
];

/* ── Admission ─────────────────────────────────────────────────────── */
export const admission = [
  { text: "How to apply", href: live("/admissions/admission-procedure.html") },
  { text: "Scholarships", href: `${path}/scholarships` },
  { text: "Questions and answers", href: live("/faq.html") },
];
