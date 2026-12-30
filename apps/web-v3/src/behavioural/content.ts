/**
 * Faculty of Behavioural Sciences: everything the homepage says, apart from the programmes
 * (programmes.ts) and the staff (people.ts). Facts, quotations and photographs come from
 * sgtuniversity.ac.in/bhs and the pages under it, read 29 Dec 2026. The site calls the same
 * unit both "School" and "Faculty"; this page uses "Faculty", as the site menu does.
 */
import { live } from "@/data/site";

export const name = "Behavioural Sciences";
export const path = "/bhs";
export const seo = {
  title: "Faculty of Behavioural Sciences",
  description:
    "Study psychology, clinical psychology and cognitive science at SGT University, Gurugram. Twelve programmes from bachelor’s to Ph.D., with RCI recognised clinical training, two laboratories and a peer-reviewed journal.",
};

export const contents = [
  { id: "departments", label: "Departments" },
  { id: "study", label: "Programmes" },
  { id: "research", label: "Research" },
  { id: "people", label: "Faculty" },
  { id: "life", label: "Student life" },
  { id: "careers", label: "Careers" },
  { id: "admission", label: "Admission" },
];

export const chronology = [
  { year: "2014", text: "The faculty is established" },
  { year: "2017", text: "M.Phil. in Clinical Psychology begins" },
  { year: "2019", text: "Clinical Psychology diploma begins" },
  { year: "2024", text: "Department of Cognitive Sciences opens" },
];

/** The same situation as each department might take it up. Illustrations of the subjects, not case notes. */
export const cases = [
  {
    say: "A student has hardly slept for weeks.",
    psychology: "What else is happening in this person’s life, and how do stress and habit keep the pattern going?",
    clinical: "Is this insomnia? How should it be assessed, and which therapy is likely to help?",
    cognitive: "What does lost sleep do to attention, memory and judgement the next day?",
  },
  {
    say: "Someone stays silent in every meeting.",
    psychology: "How does a group decide, without saying so, whose voice will be heard?",
    clinical: "Is this a preference, or an anxiety that is making life smaller?",
    cognitive: "What competes for attention in the seconds spent deciding whether to speak?",
  },
  {
    say: "A grandfather loses a familiar name.",
    psychology: "How do memory, identity and family roles change as people grow older?",
    clinical: "Which assessments tell ordinary forgetting apart from a disorder?",
    cognitive: "What is the brain doing when a name is known but will not come?",
  },
] as const;

export const departments = [
  {
    id: "psychology", name: "Psychology",
    text: "The scientific study of mind and behaviour: cognition, emotion, personality, social life and development, taught through theory, laboratory sessions and experimental design.",
    href: live("/bhs/departments/psychology.html"),
  },
  {
    id: "clinical", name: "Clinical Psychology",
    text: "Evaluation, diagnosis and therapy for people of every age. The department trains students in assessment and in cognitive-behavioural, psychoanalytic and family approaches.",
    href: live("/bhs/departments/clinical-psychology.html"),
  },
  {
    id: "cognitive", name: "Cognitive Sciences",
    text: "Established in 2024, where psychology meets neuroscience, computing and artificial intelligence, with its own laboratory for recording the brain and body at work.",
    href: live("/bhs/departments/cognitive-sciences.html"),
  },
] as const;

export const equipment = [
  "Electroencephalography (EEG)", "Biofeedback and psycho-feedback", "Physiological measures", "Audiometry", "Critical flicker fusion", "E-Prime with Chronos",
];

export const journal = {
  name: "Journal of Contemporary Behavioural and Social Research",
  href: "https://journals.lww.com/jcbsr/Pages/default.aspx",
  about: live("/bhs/journal.html"),
};

/** Written by students for the faculty’s blog, and alumni quoted on its homepage. Quoted word for word. */
export const voices = [
  { quote: "I was no longer just exploring. I was beginning to understand myself.", by: "Vrinda Raheja", who: "B.Sc. (Hons.) Clinical Psychology, on the second year", href: live("/bhs/blogs/somewhere-between-growth-uncertainty-vrindas-journey-sgt-university.html") },
  { quote: "I can honestly say that I won’t be the same person I am today without the guidance of my faculty advisors, internship supervisors, and seniors.", by: "Neel Setya", who: "B.Sc. Clinical Psychology, after three years", href: live("/bhs/blogs/psychology-student-journey-neel-setya-sgt-university.html") },
  { quote: "I had a name but not a sense of who I was; SGT helped me develop that sense by defining me as a psychologist.", by: "Richa Dhingra", who: "Alumna, Army Hospital Research and Referral" },
];

export const events = [
  { date: "9 July 2026", title: "School Mental Health Conclave 2026", text: "With Expressions India, at the India Habitat Centre, New Delhi.", href: live("/bhs/events/school-mental-health-conclave-2026.html") },
  { date: "10 September 2025", title: "World Suicide Prevention Day", text: "An awareness rally and street plays across the campus, from E Block to A Block.", href: live("/bhs/events/world-suicide-prevention-day.html") },
  { date: "August 2025", title: "National Debate Competition", text: "“Robotics: Science of Precision vs Human Emotion”, argued over four sessions.", href: live("/bhs/events/national-debate-competition.html") },
  { date: "9 April 2025", title: "Applications of Trauma-Informed Therapy", text: "A workshop with the PSYCA academic club.", href: live("/bhs/events/applications-of-trauma-informed-therapy.html") },
  { date: "16 to 19 September 2024", title: "Holistic Health, international conference", text: "The faculty’s tenth anniversary, with speakers from India and abroad.", href: live("/bhs/events/international-conference-hherw2024.html") },
];
export const lead = {
  date: "December 2025", title: "Five days inside the family system",
  text: "An international workshop on Family Therapy: Systemic and Integrative Approach. Participants worked through genograms, family life cycles and narrative therapy, then practised interviewing in role play.",
  href: live("/bhs/events/family-therapy.html"),
};

/** The placement logos on the faculty’s own page. Two more it lists, CIMBS and PALS, have no working picture there. */
export const recruiters = [
  { name: "Medanta", logo: "medanta" },
  { name: "Max Healthcare", logo: "max-healthcare" },
  { name: "Sir Ganga Ram Hospital", logo: "sgrh" },
  { name: "Army Hospital Research and Referral", logo: "army-hospital" },
  { name: "Columbia Asia", logo: "columbia-asia" },
  { name: "Guru Teg Bahadur Sahib (C) Hospital", logo: "gtb-hospital" },
  { name: "Sambandh Health Foundation", logo: "sambandh" },
  { name: "Modern Delhi Public School, Faridabad", logo: "delhi-public-school" },
  { name: "Mindroot Foundation", logo: "mindroot-foundation" },
  { name: "Muskan Foundation", logo: "muskan-foundation" },
  { name: "Khushboo", logo: "khushboo" },
  { name: "Sahyog", logo: "sahyog-care" },
  { name: "World Brain Center", logo: "world-brain-center" },
  { name: "Universiti Teknologi Malaysia", logo: "utm" },
  { name: "Plymouth Marjon University", logo: "plymouth-marjon-university" },
];

export const links = {
  procedure: live("/admissions/admission-procedure.html"),
  scholarships: live("/about/docs/scholarship-policy-2026-27-I.pdf"),
  cuet: live("/admissions/cuet-counseling-guidelines.html"),
  contact: live("/contact-us.html"),
  dean: live("/bhs/meet-the-dean.html"),
  events: live("/bhs/events/index.html"),
  blogs: live("/bhs/blogs/index.html"),
  phd: live("/bhs/programmes/phd-in-clinical-counseling-psychology.html"),
  directory: live("/bhs/about.html"),
  library: live("/about/library.html"),
};
