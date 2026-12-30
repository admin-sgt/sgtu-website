/**
 * What the pages of the programmes say, from each one’s own page under sgtuniversity.ac.in/bhs/programmes,
 * read 29 Dec 2026. Two slips there are corrected here: the text on cognitive science repeated on other
 * programmes’ pages is left out, and so is the clinical overview on the page for Applied Psychology.
 *
 * Which department teaches what: the faculty’s brochure for its 2024 conference.
 * Scholarships: Scholarship Policy 2026-27, pages 1, 2 and 6. Its first page leaves out the RCI courses in
 * clinical psychology, although their own pages mention merit scholarships, so they show no table.
 */
import { onlineSteps } from "@/data/admissions";
import { curricula as law } from "@/law/curriculum";
import { programmes, type Programme } from "./programmes";

type Named = { term: string; text: string };
type Page = {
  dept: "psychology" | "clinical" | "cognitive";
  alt: string;
  overview: string[];
  /** Subjects or fields, short enough to paint on a block. */
  subjects: string[]; subjectsNote: string;
  paths?: Named[];
  training: { photo: string; alt: string; title: string; points: string[] };
  needs: string[];
  outcomes: string[];
  careers: string[];
  faq: [string, string][];
  semester?: string;
  seats?: string;
};

const flexible = [
  { term: "Leave after three years", text: "with a bachelor’s degree." },
  { term: "Stay for a fourth", text: "for advanced research work, and a bachelor’s degree (Hons. with Research)." },
];
const licence = "Independent practice as a clinical psychologist needs an RCI recognised qualification and registration with the council.";
const masterNeeds = ["A bachelor’s degree in psychology or clinical psychology with at least 55%", "Or an equivalent degree, B.A., B.Sc., B.Com. or B.Sc. (Home Science), with at least 55% in aggregate"];

const pages: Record<string, Page> = {
  "bsc-hons-cognitive-science": {
    dept: "cognitive", semester: "₹87,500",
    alt: "Students in navy uniforms study models of the head and brain",
    overview: ["How do we reason, learn, see, remember and solve problems? This degree puts psychology, neuroscience, computer science and artificial intelligence to work on that one question.", "You study the mind in the laboratory as well as in the lecture room, and examine brain function directly."],
    subjects: ["Cognition and memory", "Learning and language", "Perception and emotion", "Neuroscience", "The nervous system", "Artificial intelligence", "Cognitive modelling", "Computer simulation"],
    subjectsNote: "Four fields meet here: psychology, the biology of the nervous system, artificial intelligence, and models of the mind you build and test on a computer.",
    training: { photo: "practice/computer", alt: "Students watch a recording on a computer in the cognitive laboratory", title: "You learn by running experiments", points: ["Laboratory sessions that examine brain function and cognitive processes", "Research projects through the course", "Data analysis and computational models of thinking and behaviour"] },
    needs: ["10+2 with 60% in aggregate", "Physics and chemistry, with mathematics, biology or psychology", "English as one of the subjects"],
    outcomes: ["Explain the core principles of cognition, perception, memory, language and decision-making", "Bring psychology, neuroscience and artificial intelligence to real problems", "Analyse brain function and cognitive processes with scientific methods", "Design and evaluate computational models of human thinking and behaviour"],
    careers: ["Neuropsychologist", "UX researcher", "Data scientist", "AI specialist", "Human-computer interaction", "Neuromarketing", "Educational psychologist", "Healthcare consultant", "Marketing analyst", "Policy analyst"],
    faq: [
      ["What is cognitive science?", "The study of how the mind works, combining psychology, neuroscience, artificial intelligence and computer science. It suits you if you want to understand people and also build intelligent systems."],
      ["Is there laboratory work?", "Yes. There are laboratory sessions and research projects on brain function and cognitive processes."],
      ["What can I study afterwards?", "An M.Sc. or a Ph.D. in cognitive science, neuroscience, psychology, artificial intelligence or a related field."],
      ["Which skills will I leave with?", "Data analysis, cognitive modelling and the fundamentals of AI, with research, problem solving and critical thinking."],
    ],
  },
  "bsc-in-clinical-psychology": {
    dept: "psychology", semester: "₹85,000", seats: "100 a year",
    alt: "Students in white shirts take notes together in a lecture",
    overview: ["A broad science degree in how people think, feel and behave, with a strong clinical side: assessment, behavioural medicine, and criminal and forensic psychology.", "It runs for three years or four. You choose."],
    subjects: ["Introduction to psychology", "Developmental psychology", "Cognitive psychology", "Social psychology", "Personality psychology", "Disability psychology", "Clinical assessment", "Criminal psychology", "Forensic psychology", "Behavioural medicine", "Geriatric psychology"],
    subjectsNote: "The key topics, from the first course in psychology to the specialist papers.",
    paths: flexible,
    training: { photo: "practice/block", alt: "A student holds a test booklet while working through an assessment with another student", title: "From theory to people", points: ["Psychological assessment and case studies", "Field visits, and training in mental health and research settings", "Data analysis and scientific writing, most of all in the fourth year"] },
    needs: ["10+2 with 50% in aggregate", "English as one of the subjects"],
    outcomes: ["Understand thought, emotion and behaviour through cognitive, social, developmental and personality psychology", "Use clinical assessment, behavioural evaluation and psychological testing", "Analyse data, evaluate case studies and write scientifically", "Apply psychology in clinical, educational, forensic and organisational settings"],
    careers: ["Counselling psychologist", "School psychologist", "Forensic psychologist", "Neuropsychologist", "Rehabilitation counsellor", "Research associate", "Mental health consultant", "Behavioural therapist", "Clinical psychologist"],
    faq: [
      ["What is the difference between three years and four?", "Three years earns a bachelor’s degree. The fourth adds advanced research training and earns a bachelor’s degree (Hons. with Research), a stronger base for further study."],
      ["Can it lead to clinical psychology?", `It is a good starting point, with clinical assessment and behavioural science built in. ${licence}`],
      ["What practical work is there?", "Case studies, psychological assessments, field visits and training in mental health and research settings."],
      ["What can I study afterwards?", "A master’s in psychology, clinical or counselling psychology, and then a doctorate."],
    ],
  },
  "bsc-hons-in-clinical-psychology": {
    dept: "clinical", semester: "₹2,00,000", seats: "20 a year",
    alt: "A student in uniform talks with another across a table during an assessment",
    overview: ["A four-year professional degree, approved by the Rehabilitation Council of India. It is built around assessment, diagnosis and therapeutic intervention in mental health.", "Only twenty students are admitted each year."],
    subjects: ["Psychological theories", "Psychological disorders", "Human behaviour", "Standardised testing", "Diagnosis", "Counselling", "Psychotherapy", "Behavioural intervention", "Professional ethics"],
    subjectsNote: "What the course trains you in, following the council’s guidelines.",
    training: { photo: "practice/models", alt: "Students gather around anatomical models of the head and brain", title: "Clinical work, supervised", points: ["Supervised exposure to clinical, hospital and community settings", "Case studies and psychological assessments", "Therapeutic practice sessions in real settings"] },
    needs: ["10+2 with 50% in aggregate", "The science stream"],
    outcomes: ["Know the theories of clinical psychology, its disorders and human behaviour", "Assess, diagnose and interpret mental health conditions with standardised tools", "Counsel, and use psychotherapy and behavioural techniques, under supervision", "Work ethically in clinical, hospital and community settings, to the council’s guidelines"],
    careers: ["Mental health counsellor", "Rehabilitation specialist", "Psychiatric assistant", "Research assistant", "Community mental health worker", "Clinical psychologist"],
    faq: [
      ["Is it recognised by the RCI?", "Yes. The programme is approved by the Rehabilitation Council of India."],
      ["Can I practise as a clinical psychologist after it?", "You may need further RCI recognised qualifications for independent practice, depending on the council’s rules."],
      ["What practical training is there?", "Supervised clinical exposure, case studies, psychological assessments and therapeutic practice in real settings."],
      ["How is it different from the B.Sc. in Psychology?", "This one is a professional course, approved by the council, for twenty students a year. The B.Sc. is a broader degree, with a three-year option."],
    ],
  },
  "ba-hons-in-psychology": {
    dept: "psychology", semester: "₹75,000",
    alt: "Two students in navy tracksuits work through a performance test at a table",
    overview: ["Human behaviour, thought and emotion, studied with one eye on where they matter: the clinic, the classroom, the workplace and the community.", "Take the three-year degree, or stay for a fourth year of research."],
    subjects: ["Introduction to psychology", "Sensation and attention", "Motivation and emotion", "Learning and memory", "Thinking", "Developmental psychology", "Social psychology", "Abnormal psychology", "Psychological testing"],
    subjectsNote: "The core subjects. Organisational and clinical psychology run through the course as well.",
    paths: flexible,
    training: { photo: "practice/tray", alt: "Two students face each other across a table over a manual performance test", title: "Test, observe, write it up", points: ["Psychological assessment, and experiments you carry out yourself", "Workshops, seminars and fieldwork", "Advanced research work in the fourth year"] },
    needs: ["10+2 with 60% in aggregate", "English as one of the subjects"],
    outcomes: ["Explain behaviour through theories of cognition, emotion and personality", "Use psychological tests to understand individual differences and mental health", "Plan experiments and fieldwork, and interpret the data", "Work ethically in mental health, education, human resources or research"],
    careers: ["Counselling psychologist", "School psychologist", "Organisational psychologist", "Human resources specialist", "Mental health counsellor", "Research assistant", "Social worker", "Psychometrician", "Behavioural analyst"],
    faq: [
      ["Can I take it from any stream?", "The programme asks for 60% in Class 12, with English as one of the subjects. It names no stream."],
      ["Three years or four?", "Three years earns a bachelor’s degree. Four, with a research component, earns a bachelor’s degree (Hons. with Research)."],
      ["Does it include research?", "Yes. There are assessments, workshops, seminars and research activities throughout, and advanced research in the fourth year."],
      ["Where can it lead?", "Mental health and counselling, human resources, education, social work and research, or a master’s degree."],
    ],
  },
  "msc-in-psychology-clinical": {
    dept: "psychology", semester: "₹87,500",
    alt: "A student in glasses takes another through a test at a table",
    overview: ["Advanced training in assessing, understanding and treating mental health conditions, with therapy taught as something you do as well as something you read.", "You finish with a research dissertation on therapeutic method."],
    subjects: ["Psychopathology", "Clinical assessment", "Diagnosis", "Case formulation", "Cognitive behavioural therapy", "Dialectical behaviour therapy", "Psychodynamic therapy", "Testing and reports", "Ethics, law and culture"],
    subjectsNote: "The clinic’s own sequence: assess, understand, treat, and write it down.",
    training: { photo: "practice/cards", alt: "A student sorts test material at a table in the laboratory", title: "Placed where patients are", points: ["Supervised internships in hospitals, rehabilitation centres and private practice", "Hands-on psychological testing and report writing", "A dissertation, with workshops and seminars alongside"] },
    needs: masterNeeds,
    outcomes: ["Understand psychopathology and mental health disorders in depth", "Use assessment tools for diagnosis, case formulation and clinical reports", "Practise CBT, DBT and psychodynamic therapy under supervision", "Work ethically, with research behind you and culture in mind"],
    careers: ["Psychotherapist", "Mental health counsellor", "Counselling psychologist", "Forensic psychologist", "School psychologist", "Neuropsychologist", "Organisational psychologist", "Research analyst", "Human resource manager"],
    faq: [
      ["How long is it?", "One or two years, that is two or four semesters. Ask admissions which one your degree qualifies you for."],
      ["Does it make me a clinical psychologist?", licence],
      ["Is there clinical exposure?", "Yes: clinical internships, hospital exposure, therapy sessions and case handling, under expert supervision."],
      ["Can graduates of other subjects apply?", "Yes. An equivalent degree with at least 55% is accepted, as the university’s guidelines allow."],
    ],
  },
  "msc-in-psychology-counseling": {
    dept: "psychology", semester: "₹87,500",
    alt: "A student listens closely across a table during a practice session",
    overview: ["Learn to listen, and then to help. The course joins the theory of counselling to supervised practice with people of different ages, in families and in couples.", "It takes in crisis, grief and career counselling, and therapy online."],
    subjects: ["Cognitive behavioural therapy", "Person-centred therapy", "Gestalt therapy", "Career counselling", "Marital and family", "Grief counselling", "Crisis intervention", "Multicultural practice", "Online therapy"],
    subjectsNote: "Three schools of therapy, and the situations a counsellor meets most.",
    training: { photo: "practice/listening", alt: "Two students in white shirts listen in class", title: "Practise until it feels natural", points: ["Role play, discussion of real cases and supervised practice", "Internships in schools, mental health clinics and corporate wellness programmes", "A research project on mental health trends or how well therapy works"] },
    needs: masterNeeds,
    outcomes: ["Use CBT, person-centred and Gestalt approaches in real settings", "Listen actively, with empathy and therapeutic skill", "Work with children, adolescents, adults, couples and families", "Bring ethics, culture and evidence into every session"],
    careers: ["Counsellor", "Psychotherapist", "School and college counsellor", "Family and marriage counsellor", "Career counsellor", "Corporate wellness consultant", "Mental health professional", "Research associate"],
    faq: [
      ["How long is it?", "One or two years, that is two or four semesters. Ask admissions which one your degree qualifies you for."],
      ["Which subjects are covered?", "Counselling psychology, psychotherapy techniques, psychological assessment, research methodology and mental health interventions."],
      ["Where do graduates work?", "In hospitals, schools, NGOs and companies, as counsellors, rehabilitation specialists and wellness consultants."],
      ["Can I continue to a doctorate?", "Yes. You can go on to a Ph.D. in psychology or a related field."],
    ],
  },
  "msc-in-cognitive-science": {
    dept: "cognitive", semester: "₹87,500",
    alt: "A student is guided by another at the cognitive laboratory’s test equipment",
    overview: ["Psychology, neuroscience, artificial intelligence, linguistics and philosophy, brought together on the mind and the brain.", "You learn to program, run experiments and read signals, then spend the final semester on an internship and a dissertation."],
    subjects: ["Cognitive neuroscience", "Philosophy of mind", "Social cognition", "Neuro-cognitive disorders", "Emotion and cognition", "Cognition and AI", "Neuro-pharmacology", "Image and signal processing", "Programming", "Ethics and values"],
    subjectsNote: "Core topics, department electives and the practical skills that support them.",
    training: { photo: "practice/bench", alt: "Two students use a depth perception apparatus on a bench", title: "Three practicums and a final semester outside", points: ["Practicums in programming, experimentation, and image and signal processing", "An industry internship in the final semester", "A dissertation of your own"] },
    needs: ["At least 60% in one of these degrees", "B.A. Psychology, or B.Sc. in cognitive science, neuroscience, psychology, zoology, physics, computer science or data science", "Or B.Tech. in cognitive neuroscience, computer science or electrical engineering, or MBBS"],
    outcomes: ["Explain cognition with psychology, neuroscience, AI, linguistics and philosophy together", "Investigate behaviour with experiments, programming and data analysis", "Design cognitive models for healthcare, AI and human-computer interaction", "Carry out independent, ethical research"],
    careers: ["Cognitive science researcher", "UX researcher", "Data scientist", "Neuromarketing", "Neuropsychological assessment", "Educational technologist", "Cognitive training", "Human-computer interaction"],
    faq: [
      ["Do I need to know programming?", "It helps, but it is not required. The course teaches programming and data analysis."],
      ["Can I apply from outside psychology?", "Yes. Computer science, neuroscience, data science, physics and related degrees are accepted, with at least 60%."],
      ["How long is it?", "Two years, in four semesters. The last is an internship and a dissertation."],
      ["What can I do next?", "Research, UX design, data science, neuropsychology, healthcare or educational technology, or a Ph.D."],
    ],
  },
  "ma-in-applied-psychology": {
    dept: "psychology", semester: "₹50,000",
    alt: "A student moves pieces on a wooden test board",
    overview: ["Psychology for organisations and society. You learn to measure how people work, read what the numbers say and improve the places they work in.", "It is open to graduates of any stream."],
    subjects: ["Social behaviour", "Organisational psychology", "Workplace dynamics", "Human resource practice", "Psychometric assessment", "HR analytics", "Employee well-being"],
    subjectsNote: "The applied side of the subject, with a specialisation in social psychology to choose.",
    training: { photo: "practice/board", alt: "Two students work through a board test in the laboratory", title: "Cases from working life", points: ["Case studies and simulations", "Workshops on psychometric assessment, HR analytics and employee well-being", "Internships and work with industry"] },
    needs: ["A bachelor’s degree in any stream, from a recognised university"],
    outcomes: ["Use psychological theory on real social and organisational problems", "Give and interpret psychometric assessments", "Analyse behaviour at work, and improve well-being and organisations", "Show practical skill through research, cases and internships"],
    careers: ["Human resource manager", "Organisational consultant", "Training and development manager", "Social policy analyst", "Corporate wellness consultant", "Research analyst", "Programme evaluator"],
    faq: [
      ["I did not study psychology. Can I apply?", "Yes. A bachelor’s degree in any stream is accepted."],
      ["What does it concentrate on?", "Social behaviour, organisational psychology, workplace dynamics and human resource practice, with psychometric assessment and analytics."],
      ["Is there industry exposure?", "Yes, through case studies, simulations, workshops and internships."],
      ["Where do graduates work?", "In human resources, consulting, training, research, NGOs and policy bodies."],
    ],
  },
  "ma-in-clinical-psychology-rci": {
    dept: "clinical",
    alt: "A student in a dark blazer reads case papers with another student",
    overview: ["The professional master’s in clinical psychology, recognised by the Rehabilitation Council of India and taught to national standards.", "Psychopathology, assessment, psychotherapy and rehabilitation are learned beside patients, on hospital rotations and in the community."],
    subjects: ["Psychopathology", "Psychological assessment", "Psychotherapy", "Rehabilitation", "CBT", "Psychodynamic therapy", "Humanistic therapy", "Neuro-psychological testing", "Ethical decisions"],
    subjectsNote: "The foundations of the course and the therapies you practise.",
    training: { photo: "photos/trauma-workshop", alt: "A visiting therapist talks to a room full of students seated on the floor", title: "On the wards, and in the community", points: ["Rotations through in-patient and out-patient departments", "Case conferences, clinical supervision and community outreach", "Neuropsychological and psychometric testing laboratories"] },
    needs: ["A bachelor’s degree in psychology with 55% in aggregate", "50% for SC and ST candidates", "Under updated norms you may need a four-year degree or its equivalent, so check with admissions"],
    outcomes: ["Assess, diagnose and formulate cases with standardised tools", "Use CBT, psychodynamic and humanistic therapy for treatment and rehabilitation", "Run a supervised practice, with sound records and ethical decisions", "Use research to evaluate disorders and improve care"],
    careers: ["RCI-licensed clinical psychologist", "Consultant psychologist", "Neuropsychologist", "Psychotherapist", "Rehabilitation psychologist", "Academic", "Researcher"],
    faq: [
      ["Is it approved by the RCI?", "Yes. It is recognised by the Rehabilitation Council of India, and graduates can apply for licensure once they meet the council’s requirements."],
      ["What training does it include?", "A supervised practicum, in-patient and out-patient rotations, case discussion, psychological testing, psychotherapy training and community mental health work."],
      ["Do I need a four-year degree?", "Under updated norms you may. Ask admissions about your own degree before you apply."],
      ["Where do graduates work?", "In hospitals, clinics, NGOs and universities, once licensed."],
    ],
  },
  "phd-in-clinical-counseling-psychology": {
    dept: "psychology",
    alt: "A scholar in a blazer reads at a table in the psychology laboratory",
    overview: ["Original research, supervised throughout, in psychology or clinical psychology. The programme follows UGC norms.", "Choose Psychology for theoretical and applied research, or Clinical Psychology for research beside clinical placements."],
    subjects: ["Cognitive psychology", "Developmental psychology", "Social psychology", "Organisational psychology", "Clinical assessment", "Therapeutic technique"],
    subjectsNote: "The fields scholars work in. Methods, quantitative and qualitative, come first.",
    paths: [
      { term: "Psychology", text: "covers cognitive, developmental, social and organisational psychology, in theory and in use." },
      { term: "Clinical Psychology", text: "covers the assessment, diagnosis and treatment of mental health disorders, with clinical placements." },
    ],
    training: { photo: "practice/library", alt: "A student reads between the shelves of the library", title: "What a scholar learns to do", points: ["Coursework in advanced theory and research methodology", "Statistical modelling and interpretive analysis", "Papers, conferences and teaching"] },
    needs: ["A master’s degree in psychology or clinical psychology", "At least 55% in aggregate"],
    outcomes: ["Command the major theories, research paradigms and clinical frameworks", "Design and carry out original, ethical research", "Use advanced quantitative and qualitative methods", "Develop and validate assessment tools and interventions", "Draw on other disciplines", "Publish, and present to other scholars", "Lead in teaching, clinical practice, consultancy and policy"],
    careers: ["Professor", "Researcher", "Clinical psychologist", "Counsellor", "Organisational psychologist", "Forensic psychologist", "Neuropsychologist", "Health psychologist", "School psychologist", "Sports psychologist"],
    faq: [
      ["How long does it take?", "Three to six years under the university’s Ph.D. regulations, beginning with coursework."],
      ["Which specialisations are there?", "Psychology, for theoretical and applied research, and Clinical Psychology, for research with clinical training."],
      ["Is there an entrance test?", "Yes, followed by an interview. NET and JRF holders are exempt from the test."],
      ["Does the clinical specialisation lead to practice?", "It includes clinical exposure and training in therapeutic techniques. Practising still needs the council’s licence."],
    ],
  },
  "diploma-in-clinical-psychology": {
    dept: "clinical",
    alt: "A student in a blazer looks up from papers at a laboratory table",
    overview: ["One intensive year, recognised by the Rehabilitation Council of India, for people who already hold a master’s in psychology.", "Graduates are eligible to register with the council as Clinical Psychologist (Associate)."],
    subjects: ["Foundations of clinical psychology", "Psychopathology", "Psychological assessment", "Therapeutic techniques", "Ethics and practice", "Research methodology", "Practical training"],
    subjectsNote: "Seven subjects in one year.",
    training: { photo: "practice/models", alt: "Students gather around anatomical models of the head and brain", title: "A year with a supervisor", points: ["Standardised assessment tools, used in supervised clinical settings", "Clinical documentation, to the council’s guidelines", "Work in hospitals, clinics and the community"] },
    needs: ["M.A. or M.Sc. in psychology, from a university recognised by the UGC", "55% in aggregate", "50% for SC and ST candidates"],
    outcomes: ["Understand psychopathology, assessment and therapy across different groups of people", "Use standardised tests and evidence-based techniques under supervision", "Decide ethically, and document to the council’s guidelines", "Work as a Clinical Psychologist (Associate) in hospitals, clinics and the community"],
    careers: ["Clinical psychologist (Associate)", "Counselling psychologist", "Behavioural therapist", "School counsellor", "Mental health consultant", "Rehabilitation psychologist", "Psychometrician", "Clinical assistant", "Community mental health worker"],
    faq: [
      ["Is it recognised by the RCI?", "Yes. It is recognised by the Rehabilitation Council of India."],
      ["What can I register as?", "Clinical Psychologist (Associate), with the council."],
      ["How are students selected?", "By the university’s own entrance: written, practical, group discussion and interview rounds, on the council’s syllabus."],
      ["Where can I work afterwards?", "In hospitals, rehabilitation centres, clinics, NGOs and community settings."],
    ],
  },
  "pg-diploma-in-psychotherapy-and-counselling": {
    dept: "clinical", semester: "₹15,000",
    alt: "Students work with apparatus on the psychology laboratory’s bench",
    overview: ["Four schools of therapy in two semesters, for people who already hold a master’s in psychology and want to practise with more skill.", "You learn to work with anxiety, depression, trauma and difficult relationships, in the room and online."],
    subjects: ["CBT", "DBT", "Psychodynamic therapy", "Humanistic therapy", "Work with children", "Work with adolescents", "Work with older people", "Ethics and culture", "Teletherapy"],
    subjectsNote: "Four approaches, and the people you learn to use them with.",
    training: { photo: "photos/family-therapy", alt: "A visiting therapist speaks to participants around tables at the family therapy workshop", title: "Sessions, then supervision", points: ["Supervised practice, case discussion and role play", "Internships in hospitals, private clinics and community counselling centres", "A research project on how well therapy works"] },
    needs: ["M.A. or M.Sc. in psychology, from a recognised university"],
    outcomes: ["Use CBT, DBT, psychodynamic and humanistic therapy", "Counsel people with anxiety, depression, trauma and relationship concerns", "Hold to ethical standards, with respect for culture", "Build competence through supervised cases and teletherapy tools"],
    careers: ["Psychotherapist", "Counsellor", "Wellness coach", "Corporate mental health adviser"],
    faq: [
      ["How long is it?", "One year, full time, in two semesters."],
      ["Which therapies will I learn?", "Cognitive behavioural, dialectical behaviour, psychodynamic and humanistic therapy, and how to use each one."],
      ["Does it cover online therapy?", "Yes. There is training in teletherapy and digital mental health interventions."],
      ["Where do graduates work?", "In clinics, hospitals, NGOs, wellness centres and companies."],
    ],
  },
};

/* ── What it costs ─────────────────────────────────────────────────── */
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const words = ["", "", "two", "three", "four"];
/** Every year at the current fee. A course of one or two years is worked out for two. */
const totals = (p: Programme) => {
  const fee = Number(p.fee.replace(/\D/g, "")), lengths = p.level === "phd" ? [] : [...p.duration.matchAll(/\d/g)].map((m) => Number(m[0])).filter((n) => n > 1);
  return lengths.map((n) => ({ term: `All ${words[n]} years`, text: rupees(fee * n) }));
};
const slabs = [{ marks: "90% and above", waiver: "100%" }, { marks: "80 to 89.99%", waiver: "50%" }, { marks: "70 to 79.99%", waiver: "25%" }];
const others = [
  { term: "50%", text: "National-level achievement in sport, music, dance, theatre or the arts" },
  { term: "35%", text: "One of two siblings studying at SGT" },
  { term: "25%", text: "State-level achievement in sport or the arts" },
  { term: "25%", text: "In each later year, for 75% marks, every paper passed first time and 80% attendance" },
  { term: "5%", text: "Women, and children of defence and paramilitary personnel" },
];
const scholarship = (p: Programme) => {
  if (p.rci || p.level === "phd") return undefined;
  if (p.level === "ug") return { by: "Your best four Class 12 subjects, English included, or CUET", slabs, others, note: `The waiver is a total for the course. Over four years, half falls in the first, 20% in the second and 15% in each of the last two${p.duration.includes("3") ? "; over three, half in the first and a quarter in each of the others" : ""}.` };
  return { by: "Your marks in the qualifying degree", slabs, others, note: "The waiver is a total: half in each year of a two-year course, or all of it in a one-year course." };
};

const doctorate = law["law-phd-in-law"];
const doctorateSteps: Named[] = [
  { term: "Apply", text: "Applications close on the second Saturday of July for one batch and of December for the other." },
  { term: "Entrance test", text: "70 multiple-choice questions, half on your subject and half on research methodology. You need 50% to be called for interview. NET and JRF holders are exempt." },
  { term: "Interview", text: "Present your research interest to the Research Advisory Committee. The test counts for 70% of the merit list and the interview for 30%." },
  { term: "Counselling", text: "Bring original marksheets, degrees and certificates, and a no-objection certificate if you are employed." },
];

export const programmePages = programmes.map((p) => {
  const page = pages[p.id];
  if (!page) throw new Error(`Behavioural Sciences: no page for the programme "${p.id}"`);
  const isPhd = p.level === "phd";
  return {
    ...p, ...page, isPhd,
    title: p.degree === "BA" ? "B.A." : p.degree === "MA" ? "M.A." : p.level === "short" ? `${p.degree} in` : p.degree,
    length: isPhd ? "3 to 6 years" : p.duration,
    fees: [...(page.semester ? [{ term: "A semester", text: page.semester }] : []), { term: "A year", text: p.fee }, ...totals(p)],
    scholarship: scholarship(p),
    steps: isPhd ? doctorateSteps : onlineSteps.map((s) => ({ term: s.title, text: s.text })),
    stages: isPhd ? doctorate.stages : undefined,
    concessions: isPhd ? doctorate.concessions : undefined,
  };
});
export type ProgrammePage = (typeof programmePages)[number];
export const inDepartment = (id: string) => programmePages.filter((p) => p.dept === id);
