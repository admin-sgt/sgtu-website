/** What each programme page adds to its entry in content.ts, from sgtuniversity.ac.in/physiotherapy/programmes. */
import { departments, path, programmes } from "../content";

/** A name led off to a point on the standing figure: x and y are percentages of the plate. */
export type Mark = { t: string; x: number; y: number; side: "l" | "r"; note?: string; href?: string };
export type Course = {
  slug: string; /** The three-dimensional model that opens the page. */ model: string; shows: string;
  intro: string[]; plateTitle: string; marks: Mark[]; outcomes: string[]; work: string[];
  entry: { k: string; v: string }[]; fees: { k: string; v: string }[]; faq: { q: string; a: string }[];
  photo: { id: string; alt: string; say: string };
};

const at = {
  head: [50, 5], neck: [51, 13.5], shoulderL: [33, 18.5], shoulderR: [68, 18.5], heart: [54, 25], ribs: [40, 27], upperR: [70, 27], spine: [51, 37], elbowL: [22, 33],
  forearmL: [16, 40.5], forearmR: [80, 38], hipL: [38, 47], hipR: [60, 47], thighL: [39, 58], thighR: [61, 58], kneeL: [40, 72], kneeR: [60, 72], calfL: [37, 82], calfR: [61, 84], footL: [36, 97], footR: [64, 97],
} as const;
const mark = (t: string, where: keyof typeof at, side: "l" | "r", note?: string, href?: string): Mark => ({ t, x: at[where][0], y: at[where][1], side, note, href });
const dept = (id: string) => departments.find((d) => d.id === id)!.href;

/** The six departments on one body, for the departments page. */
export const bodyMarks: Mark[] = [
  mark("Neurology", "head", "l", "Brain, spinal cord and nerves", dept("neurology")),
  mark("Cardiopulmonary", "heart", "r", "Heart and lungs", dept("cardiopulmonary")),
  mark("Orthopaedics", "shoulderL", "l", "Bone, joint and muscle", dept("orthopaedics")),
  mark("Obstetrics and Gynaecology", "hipR", "r", "Pelvis and pelvic floor", dept("obstetrics")),
  mark("Sports", "thighL", "l", "Performance and return to play", dept("sports")),
  mark("Community Based Rehabilitation", "calfR", "r", "The whole person, at home and in the village", dept("community")),
];

const courses: Course[] = [
  {
    slug: "bpt-bachelor-of-physiotherapy", model: "community", shows: "The muscles of the whole body, reaching overhead",
    intro: ["The Bachelor of Physiotherapy teaches you how the body moves, what stops it moving, and how to bring movement back. Anatomy, physiology and pathology run beside therapeutic technique, so theory is always tried by hand.", "Four years of study are followed by a compulsory year of internship."],
    plateTitle: "What you study",
    marks: [
      mark("Neurology and Neurosurgery", "head", "l"), mark("Cardiopulmonary Physiotherapy", "heart", "r"), mark("Orthopaedics and Sports Physiotherapy", "shoulderL", "l"), mark("Electrotherapy", "forearmR", "r"),
      mark("Human Anatomy and Physiology", "hipL", "l"), mark("Exercise Therapy", "thighR", "r"), mark("Biomechanics and Kinesiology", "kneeL", "l"),
    ],
    outcomes: ["Understand human anatomy, physiology and movement science in depth", "Assess and manage neuromuscular, musculoskeletal and cardiopulmonary conditions", "Use advanced techniques for rehabilitation and pain management", "Work in multidisciplinary teams in hospitals, sports facilities and community health centres"],
    work: ["Clinical Physiotherapist", "Sports Physiotherapist", "Rehabilitation Specialist", "Paediatric Physiotherapist", "Geriatric Care Therapist", "Neurological Rehabilitation Expert", "Cardiopulmonary Physiotherapist", "Occupational Health Consultant", "Research Physiotherapist", "Academic Lecturer", "Private Practice Owner", "Healthcare Manager", "Ergonomics Specialist"],
    entry: [{ k: "Qualification", v: "10+2 or equivalent from a recognised board, with at least 50% in Physics, Chemistry and Biology" }, { k: "Selection", v: "On merit, by 10+2 marks in Physics, Chemistry and Biology" }, { k: "Age", v: "At least 17 at the time of admission, under NCAHP norms" }, { k: "Fitness", v: "A physical fitness certificate from an authorised medical practitioner" }, { k: "Disability quota", v: "Candidates with disabilities can apply under the quota, as per norms" }],
    fees: [{ k: "Tuition, a semester", v: "₹1,20,000" }, { k: "Tuition, a year", v: "₹2,40,000" }],
    faq: [{ q: "Is the internship compulsory?", a: "Yes. One year of internship follows the four academic years and gives hands-on clinical exposure." }, { q: "How should I plan the BPT fee?", a: "Tuition is ₹2,40,000 a year, paid by semester. The university’s scholarship waivers are currently for its other programmes, including the B.Sc. in Sports and Exercise Sciences and, after your BPT, the MPT." }, { q: "What can I do after BPT?", a: "Graduates work in hospitals, sports clinics, rehabilitation centres and old-age homes, or go on to MPT, Ph.D. and research." }, { q: "Does the university help with placement?", a: "Yes. A placement cell helps students find internships and posts in hospitals and clinics." }, { q: "Can I specialise after BPT?", a: "Yes. SGT University offers MPT in six specialisations, including orthopaedics, neurology, sports and cardiopulmonary physiotherapy." }],
    photo: { id: "spine-model", alt: "Four students in white coats compare a model of the spine with the back of a volunteer lying face down", say: "Reading a back against a model of the spine" },
  },
  {
    slug: "bsc-sports-science", model: "sports", shows: "The muscles of a body in full running stride",
    intro: ["B.Sc. Sports and Exercise Sciences takes performance apart and explains it: how muscle makes force, how training changes it, how the body recovers and why it breaks down.", "Three years of classes and practicals lead to a compulsory year of internship. It suits athletes and non-athletes alike."],
    plateTitle: "Nine areas of study",
    marks: [
      mark("Sports Biochemistry, Psychology and Nutrition", "head", "l"), mark("Exercise Physiology", "heart", "r"), mark("Anatomy", "shoulderL", "l"), mark("E-Sports", "forearmR", "r"), mark("Methods of Training and Conditioning", "ribs", "l"),
      mark("Sports Medicine", "hipR", "r"), mark("Recovery and Regeneration in Sports", "hipL", "l"), mark("Prevention and Rehabilitation of Sports Injuries", "kneeR", "r"), mark("Biomechanics and Kinesiology of Sports", "kneeL", "l"),
    ],
    outcomes: ["Apply scientific principles to improve athletic performance", "Design and evaluate training from assessment data", "Understand sports injuries and the principles of rehabilitation", "Work clearly with athletes, coaches and health professionals", "Keep learning as the field changes"],
    work: ["Sports Scientist", "Exercise Physiologist", "Strength and Conditioning Coach", "Athletic Trainer", "Rehabilitation Specialist", "Sports Biomechanist", "Health and Wellness Coach", "Fitness Centre Manager", "Personal Trainer", "Clinical Exercise Specialist"],
    entry: [{ k: "Qualification", v: "10+2 in Science, Commerce or Arts" }, { k: "Marks", v: "At least 50% in aggregate" }, { k: "Subject", v: "English as one of the main subjects" }],
    fees: [{ k: "Tuition, a semester", v: "₹60,000" }, { k: "Tuition, a year", v: "₹1,20,000" }],
    faq: [{ q: "Who is this programme for?", a: "Anyone drawn to fitness, athletic performance, health science or coaching who wants to work in sport or healthcare." }, { q: "Do I need to be an athlete?", a: "No. It suits anyone interested in the science of fitness, training and rehabilitation." }, { q: "Are there practicals and internships?", a: "Yes. The curriculum includes practical sessions and internships with fitness centres, sports teams and hospitals." }, { q: "What comes after graduation?", a: "Coaching, fitness training, rehabilitation or research, or further study in fields such as sports medicine and sports management." }, { q: "Is there placement support?", a: "Yes, for both internships and final placements." }],
    photo: { id: "tournament", alt: "Students in the faculty's sports kit stand on a stage at an international kickboxing tournament", say: "Students on duty at a WAKO India kickboxing tournament" },
  },
  {
    slug: "mpt-master-of-physiotherapy", model: "orthopaedics", shows: "The shoulder blade from behind, with the rotator cuff that steadies the joint",
    intro: ["The Master of Physiotherapy turns a physiotherapist into a specialist. Over four semesters you go deep into one of six fields, with clinical training, applied biomechanics and research.", "Every student completes a dissertation."],
    plateTitle: "What you study",
    marks: [
      mark("Biostatistics and Research Methodology", "head", "l"), mark("Physiotherapy for Cardiopulmonary Conditions", "heart", "r"), mark("Human Sciences: Anatomy and Physiology", "shoulderL", "l"),
      mark("Basic Sciences: Pathology and Pharmacology", "hipR", "r"), mark("Applied Physiotherapy", "hipL", "l"), mark("Applied Biomechanics and Ergonomics", "kneeR", "r"),
    ],
    outcomes: ["Show clinical expertise in your chosen specialisation", "Apply advanced techniques of diagnosis, rehabilitation and treatment", "Conduct research and use its findings in practice", "Contribute to multidisciplinary healthcare teams", "Teach patients and communities to prevent injury and illness"],
    work: ["Advanced Clinical Specialist", "Research Scientist", "University Professor", "Sports Team Physiotherapist", "Private Practice Owner", "Healthcare Department Manager", "Corporate Wellness Consultant", "Geriatric Care Specialist", "Paediatric Physiotherapist", "Community Health Rehabilitation Expert"],
    entry: [{ k: "Qualification", v: "BPT, studied in regular mode at a recognised university" }, { k: "Selection", v: "Entrance examination conducted by SGT University" }, { k: "Registration", v: "Mandatory with the National Commission for Allied and Healthcare Professions" }],
    fees: [{ k: "Orthopaedics, Sports, Neurology, a year", v: "₹2,00,000" }, { k: "Cardiopulmonary, Obstetrics and Gynaecology, Community Based Rehabilitation, a year", v: "₹1,50,000" }],
    faq: [{ q: "Is clinical training part of MPT?", a: "Yes. Training takes place through hospital tie-ups and the university’s own healthcare facilities." }, { q: "Will I do research?", a: "Yes. A dissertation is required, and students are encouraged to join the faculty’s research projects." }, { q: "Can I specialise in sports?", a: "Yes. MPT in Sports Physiotherapy is one of the six specialisations." }, { q: "What facilities will I use?", a: "Physiotherapy laboratories, smart classrooms, simulation-based training and hospital internships." }],
    photo: { id: "elbow", alt: "Students gather round a patient simulator while one supports its arm on a pillow", say: "Specialist training at the bedside" },
  },
  {
    slug: "msc-in-strength-conditioning", model: "jerk", shows: "The split jerk: a loaded bar held overhead with the legs split",
    intro: ["A one-year intensive for people who want to design, deliver and lead strength and conditioning for athletes, teams and clinics.", "It joins exercise physiology, biomechanics and performance analysis to field placements, micro-certifications and a supervised research project."],
    plateTitle: "What the year covers",
    marks: [
      mark("Performance Analysis and Research Methods", "head", "l"), mark("Advanced Exercise Physiology", "heart", "r"), mark("Applied Coaching Practice", "shoulderL", "l"), mark("Sports Nutrition and Recovery", "spine", "r"),
      mark("Neuromuscular Function", "hipL", "l"), mark("Athlete Testing and Monitoring", "thighR", "r"), mark("Biomechanics", "kneeL", "l"), mark("Injury Management", "calfR", "r"),
    ],
    outcomes: ["Design periodised, evidence-based programmes across sports and levels", "Use neuromuscular function, biomechanics and physiology to raise performance and lower injury risk", "Test and monitor athletes with force platforms, wearable sensors, video analysis and physiological testing", "Judge whether training works, using quantitative research and performance analysis", "Build nutrition, recovery and injury management into athletes’ programmes", "Lead multidisciplinary teams of coaches, medical staff and athletes", "Plan and carry out an independent applied research project"],
    work: ["Strength and Conditioning Coach", "Sports Performance Specialist", "Fitness and Performance Consultant", "Rehabilitation and Return-to-Play Specialist", "Performance Analyst", "Sports Scientist", "Academic and Researcher"],
    entry: [{ k: "Qualification", v: "A bachelor’s degree in sports science, physiotherapy, physical education or sports coaching, or a three-year degree with a PG Diploma in Sports and Exercise Science" }, { k: "Marks", v: "At least 50%" }, { k: "Selection", v: "On merit. There is no entrance examination" }],
    fees: [{ k: "Tuition, a semester", v: "₹75,000" }, { k: "Tuition, the full year", v: "₹1,50,000" }],
    faq: [{ q: "How long is the programme?", a: "One year, full time, in two semesters." }, { q: "Is there an entrance examination?", a: "No. Admission is on merit and eligibility." }, { q: "Is there practical training?", a: "Yes: laboratory learning, field placements, micro-certifications and a supervised research project." }, { q: "Where can it lead?", a: "To work as a strength and conditioning coach, sports scientist, performance analyst or rehabilitation specialist, or into research and teaching." }],
    photo: { id: "dynamometers", alt: "A visitor squeezes a digital hand dynamometer; more dynamometers lie on the table", say: "Measuring grip strength on a digital dynamometer" },
  },
  {
    slug: "pg-diploma-in-strength-conditioning", model: "squat", shows: "The overhead squat: a loaded bar held above a full squat",
    intro: ["A bridge into sports science for graduates of any subject. In one year you learn how the body produces performance and how to coach it.", "Classroom learning, laboratory sessions, practical coaching and performance testing run together, with internships at high-performance centres."],
    plateTitle: "What the year covers",
    marks: [
      mark("Athlete Monitoring", "head", "l"), mark("Exercise Physiology", "heart", "r"), mark("Strength and Conditioning", "shoulderL", "l"), mark("Sports Nutrition", "spine", "r"),
      mark("Performance Assessment", "hipL", "l"), mark("Recovery", "thighR", "r"), mark("Biomechanics", "kneeL", "l"),
    ],
    outcomes: ["Understand exercise physiology, biomechanics, sports nutrition and strength and conditioning", "Design safe, evidence-based training for different ages and levels", "Carry out fitness assessment, movement screening and performance testing", "Apply science to performance, injury prevention, recovery and long-term development", "Use performance technology and athlete data to support coaching decisions", "Coach, communicate and work professionally, ready for higher study in sports science"],
    work: ["Strength and Conditioning Coach", "Assistant Sports Scientist", "Performance Coach", "Fitness Coach", "Athlete Development Coach", "Strength and Conditioning Intern"],
    entry: [{ k: "Qualification", v: "A bachelor’s degree in any discipline from a recognised university" }, { k: "Marks", v: "At least 50% in aggregate, or an equivalent CGPA" }, { k: "Preference", v: "Experience in sport, coaching, fitness or allied health" }],
    fees: [{ k: "Tuition, the full year", v: "₹1,20,000" }],
    faq: [{ q: "Can I apply without a sports degree?", a: "Yes. The programme is designed for graduates of any discipline." }, { q: "How practical is it?", a: "Very. You train in exercise technique, movement analysis, performance testing, conditioning and athlete monitoring, with internships at high-performance centres." }, { q: "Where do graduates work?", a: "In schools, sports academies, gyms, rehabilitation settings, high-performance centres and professional sport." }, { q: "Can I study further?", a: "Yes. The diploma prepares you for programmes such as the M.Sc. in Strength and Conditioning." }],
    photo: { id: "treadmill", alt: "Students in white coats gather round a treadmill with a supervisor", say: "Around the treadmill in the exercise laboratory" },
  },
  {
    slug: "phd-in-physiotherapy", model: "neurology", shows: "The brain and the spinal column, with the near side of the skull removed",
    intro: ["The Ph.D. is for physiotherapists who want to add to what the profession knows. You choose a question in one of four fields and answer it through original research.", "It follows University Grants Commission norms and usually takes three to five years."],
    plateTitle: "Four fields of research",
    marks: [mark("Neurology", "head", "l", "Brain, spinal cord and nerves", dept("neurology")), mark("Cardiopulmonary", "heart", "r", "Heart and lungs", dept("cardiopulmonary")), mark("Orthopaedics", "hipL", "l", "Bone, joint and muscle", dept("orthopaedics")), mark("Sports", "thighR", "r", "Performance and injury", dept("sports"))],
    outcomes: ["Carry out original research in your specialisation", "Design and apply evidence-based physiotherapy protocols", "Evaluate the literature critically and contribute to it", "Influence healthcare policy and rehabilitation practice"],
    work: ["University Professor", "Research Scientist", "Clinical Director", "Health Policy Advisor", "Industry Consultant", "Advanced Clinical Specialist", "Academic Department Head", "Principal Investigator", "Healthcare Administrator", "International Health Organisation Consultant"],
    entry: [{ k: "Qualification", v: "Master of Physiotherapy" }, { k: "Marks", v: "At least 55% in aggregate" }, { k: "Subject", v: "English as one of the main subjects" }],
    fees: [{ k: "Tuition, a semester", v: "₹75,000" }],
    faq: [{ q: "Does the Ph.D. follow UGC norms?", a: "Yes. The programme follows University Grants Commission norms and guidelines." }, { q: "How long does it take?", a: "Usually between three and five years." }, { q: "Will I be able to publish?", a: "Yes. Scholars are encouraged and guided to publish in indexed national and international journals." }, { q: "What support is there?", a: "Laboratories, research mentorship and guidance on funding and ethical approval." }, { q: "Can I live on campus?", a: "Yes. The university has hostels for men and women." }],
    photo: { id: "vr-balance", alt: "A student in a VR headset balances on a blue rocker board beside a supervisor", say: "Balance studied on a rocker board, in virtual reality" },
  },
];

const base = `${path}/programmes/`;
export const all = programmes.map((p) => { const slug = p.href.slice(base.length), more = courses.find((c) => c.slug === slug); if (!more) throw new Error(`Physiotherapy: nothing written for ${slug}`); return { ...p, ...more, entry: more.entry, entryShort: p.entry }; });
export type Full = (typeof all)[number];
