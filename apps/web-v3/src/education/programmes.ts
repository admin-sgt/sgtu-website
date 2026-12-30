/**
 * The programme pages. Degree, subject and length come from data/programmes.ts; focus, entry
 * and fee from content.ts; the course itself from curriculum.ts. The rest is here.
 *
 * Sources, read 29 Dec 2026: each programme's own page on sgtuniversity.ac.in (/education/programmes
 * and /itep/programmes); the school's brochure of March 2026, for seats; its fee and eligibility list;
 * Scholarship Policy 2026-27, page 4, which has a table of its own for the Faculty of Education.
 */
import type { ImageMetadata } from "astro";
import { onlineSteps } from "@/data/admissions";
import { programmes } from "@/data/programmes";
import { live } from "@/data/site";
import { curricula as law } from "@/law/curriculum";
import { details, pic, programmeUrl } from "./content";
import { courses, type Course } from "./curriculum";
export type { Term } from "./curriculum";

type Named = { term: string; text: string };
type Qa = { q: string; a: string };
type Page = {
  title: string; sub: string; photo: ImageMetadata; alt: string; focus?: "left" | "right" | "top";
  overview: string;
  /** Seats a year. */
  seats?: string;
  choices?: { title: string; intro?: string; items: Named[] };
  fields?: string[];
  needs: string[];
  outcomes: { term?: string; text: string }[];
  careers: string[];
  faq: Qa[];
  documents?: { label: string; href: string }[];
};

const file = (path: string, label = "Syllabus (PDF)") => ({ label, href: live(path) });
const list = (...texts: string[]) => texts.map((text) => ({ text }));
const years = (...texts: string[]) => texts.map((text, i) => ({ term: `Year ${i + 1}`, text }));
const relaxed = "Relaxation for SC, ST, OBC, PwD and EWS candidates, as government rules allow";
const english = "English as one of your main subjects";

/* ── The four-year ITEP degrees ────────────────────────────────────── */
const middle = [file("/itep/programmes/ITEP-Middle.pdf")];
const secondary = [file("/itep/programmes/ITEP-Secondary.pdf")];
const twelfth = "50% in Class 12 or an equivalent examination of a recognised board";
const itepFaq = (degree: string, short: string, subjects: string, careers: string, entrance: string): Qa[] => [
  { q: `What subjects are taught in the ${degree}?`, a: subjects },
  { q: "Do I need to clear an entrance exam?", a: entrance },
  { q: "Does it include real classroom experience?", a: "Yes. There are two internships, along with school observation, microteaching and workshops." },
  { q: "Is it recognised for government teaching jobs?", a: "Yes. It is approved by the National Council for Teacher Education and follows the National Education Policy 2020." },
  { q: "How is it different from a regular B.Ed.?", a: `It joins the ${short} and the B.Ed. into one four-year degree, so you learn your subject and how to teach it from the first day, and save a year.` },
  { q: "What can I do afterwards?", a: careers },
];
const entrance = "An entrance exam may apply, as the NCTE or the government decides. You need at least 50% in Class 12.";
const scienceEntrance = "A science aptitude test or entrance exam may apply. You need at least 50% in Class 12, with science.";
const scienceNeeds = [twelfth, "Physics, Chemistry, and Biology or Mathematics in Class 12, with 50% in the science subjects", relaxed];
const commerceNeeds = [twelfth, "Commerce, Business Studies, Economics or Mathematics in Class 12", relaxed];
const scienceCareers = ["Science teacher", "academic coordinator", "science education consultant", "research assistant", "quality control analyst", "private science coach", "science centre developer"];
const commerceCareers = ["Commerce teacher", "academic coordinator", "educational consultant", "educational administrator", "education officer", "curriculum developer", "educational researcher", "private commerce coach", "corporate trainer", "financial literacy educator"];

/* ── The Ph.D.s ────────────────────────────────────────────────────── */
const phdSpecial = "An M.Ed. in special education in the same specialisation, with 55%";
const phdTest = "The university’s entrance test, or NET or JRF, which exempts you from it";

const pages: Record<string, Page> = {
  "education-itep-ba-bed-secondary-stage": {
    title: "B.A. B.Ed.", sub: "ITEP, secondary stage: Classes 9 to 12",
    photo: pic("inner/hand-raised"), alt: "A student raising a hand in a full classroom",
    overview: "A four-year degree that prepares you to teach in secondary school. You take your arts degree and your teacher training together.",
    seats: "50",
    choices: { title: "Choose what you will teach", items: [
      { term: "English", text: "Language skills, critical reading and creative expression in secondary classrooms." },
      { term: "Social studies", text: "Teaching through inquiry across history, politics, economics and more." },
      { term: "Hindi", text: "Cultural understanding, literature and proficiency in the language." },
      { term: "Computer science", text: "Digital literacy and the foundations of computing for schools." },
    ] },
    needs: [twelfth, relaxed],
    outcomes: years("Understand educational philosophy, child development and the foundations of your subject.", "Learn pedagogy, inclusive education and ICT, and begin microteaching.", "Plan lessons, take the first part of your internship and study educational research.", "Complete the internship, action research and electives, and prepare for teaching or leadership."),
    careers: ["Secondary school teacher", "subject teacher in English, Hindi, social studies or computer science", "academic coordinator", "educational consultant", "teacher trainer", "education officer", "educational administrator", "curriculum developer", "educational researcher", "private tutor"],
    faq: itepFaq("B.A. B.Ed.", "B.A.", "Pedagogy, child development and teaching methods, with English, Hindi, social studies or computer science.", "Teaching, curriculum design, research, school leadership or work as a government education officer.", entrance),
    documents: secondary,
  },
  "education-itep-bsc-bed-middle-stage": {
    title: "B.Sc. B.Ed.", sub: "ITEP, middle stage: Classes 6 to 8",
    photo: pic("labs/physics"), alt: "Students taking readings from an instrument in the physics laboratory",
    overview: "A four-year degree for future science teachers. It joins a science degree to teacher training, and prepares you to teach Classes 6 to 8.",
    seats: "50",
    choices: { title: "Choose your science", items: [
      { term: "Physical sciences", text: "Physics and chemistry, taught through inquiry and demonstration in the lab." },
      { term: "Biological sciences", text: "Genetics, ecology, botany and zoology." },
      { term: "Mathematical sciences", text: "Algebra, calculus, statistics and logic, tied to real problems." },
      { term: "Environmental sciences", text: "Ecosystems and sustainability." },
      { term: "Interdisciplinary sciences", text: "The links between the sciences, through STEM applications." },
      { term: "Applied sciences", text: "Engineering, technology, and applied physics and chemistry." },
    ] },
    needs: scienceNeeds,
    outcomes: years("Foundations in philosophy, child development, communication and science.", "Science pedagogy, hands-on chemistry and mathematics, and inclusive lesson planning.", "Lesson demonstrations, advanced sciences, research skills and the first part of your internship.", "Leadership, a research dissertation and the second part of your internship."),
    careers: scienceCareers,
    faq: itepFaq("B.Sc. B.Ed.", "B.Sc.", "Physics, chemistry, biology, environmental science and pedagogy, with electives in the sciences.", "Teach science in school, coordinate or advise on science education, or work in research, quality control and science centres.", scienceEntrance),
    documents: middle,
  },
  "education-itep-bsc-bed-secondary-stage": {
    title: "B.Sc. B.Ed.", sub: "ITEP, secondary stage: Classes 9 to 12",
    photo: pic("labs/chemistry"), alt: "A student in a white coat measuring a solution in the chemistry laboratory",
    overview: "A four-year degree that prepares you to teach science to Classes 9 to 12. It joins a science degree to specialised teacher training.",
    seats: "50",
    choices: { title: "Choose your science", items: [
      { term: "Physical sciences", text: "Physics and chemistry for high school classrooms." },
      { term: "Biological sciences", text: "Genetics, ecology, botany and zoology." },
      { term: "Mathematical sciences", text: "Algebra, calculus and applied mathematics." },
      { term: "Environmental sciences", text: "Ecosystems and sustainability." },
      { term: "Interdisciplinary sciences", text: "An integrated STEM approach." },
      { term: "Applied sciences", text: "Technology, engineering and practical science." },
    ] },
    needs: scienceNeeds,
    outcomes: years("Foundations of education, personality development, core science with its pedagogy, and environmental education.", "Educational psychology, inclusive teaching, laboratory skills, earth science and ICT for educators.", "Microteaching, advanced sciences, research methods and the first part of your internship.", "Leadership, a dissertation, electives and a full semester of internship."),
    careers: scienceCareers,
    faq: itepFaq("B.Sc. B.Ed.", "B.Sc.", "Physics, chemistry, biology, environmental science, educational psychology, pedagogy and more.", "Teach science, or work as a researcher, academic coordinator or consultant.", scienceEntrance),
    documents: secondary,
  },
  "education-itep-bcom-bed-middle-stage": {
    title: "B.Com. B.Ed.", sub: "ITEP, middle stage: Classes 6 to 8",
    photo: pic("labs/computer"), alt: "A teacher and two students working at a computer",
    overview: "A four-year degree that prepares commerce teachers for middle school. You study commerce and learn to teach business studies, accounting and economics.",
    seats: "50",
    choices: { title: "Choose your side of commerce", items: [
      { term: "Banking and finance", text: "Banking systems and financial literacy." },
      { term: "Marketing and sales management", text: "Branding and consumer behaviour, in modules made for the classroom." },
      { term: "Human resource management", text: "People, performance and how organisations work." },
      { term: "International business and trade", text: "Trends in global commerce." },
      { term: "Digital commerce and e-business", text: "Digital marketing and e-commerce." },
      { term: "Taxation and auditing", text: "Practical knowledge of tax and compliance." },
    ] },
    needs: commerceNeeds,
    outcomes: years("Foundations of education, personal development, an introduction to business and accounting, and environmental education.", "The psychology of learning, the pedagogy of commerce, ICT, economics and curriculum design.", "Teaching methods, school organisation, business law, applied commerce and the first part of your internship.", "Leadership, action research, advanced electives, a dissertation and a full semester of internship."),
    careers: commerceCareers,
    faq: itepFaq("B.Com. B.Ed.", "B.Com.", "Accounting, economics, business studies and the pedagogy of commerce, with specialisations such as human resources, marketing and digital commerce.", "Teach commerce, or work as an academic coordinator, curriculum developer or corporate trainer.", entrance),
    documents: middle,
  },
  "education-itep-bcom-bed-secondary-stage": {
    title: "B.Com. B.Ed.", sub: "ITEP, secondary stage: Classes 9 to 12",
    photo: pic("inner/blackboard"), alt: "A teacher at the blackboard in front of a class",
    overview: "A four-year degree that prepares you to teach commerce to Classes 9 to 12. It joins a commerce degree to specialised teacher training.",
    seats: "50",
    choices: { title: "Choose your side of commerce", items: [
      { term: "Banking and finance", text: "Financial systems, banking operations and money management." },
      { term: "Marketing and sales management", text: "Consumer behaviour and promotion." },
      { term: "Human resource management", text: "Organisational behaviour and managing people." },
      { term: "International business and trade", text: "How global trade works." },
      { term: "Digital commerce and e-business", text: "Digital platforms and marketing." },
      { term: "Taxation and auditing", text: "Tax systems, compliance and audit practice." },
    ] },
    needs: commerceNeeds,
    outcomes: years("Foundations of education, an introduction to commerce and business, language and environmental education.", "Advanced pedagogy, ICT, micro and macroeconomics, and strategies for inclusive classrooms.", "Lesson planning, business law, entrepreneurship and the first part of your internship.", "Teacher leadership, electives, taxation, a dissertation and the second part of your internship."),
    careers: commerceCareers,
    faq: itepFaq("B.Com. B.Ed.", "B.Com.", "Accounting, business studies, economics, the pedagogy of commerce, educational psychology and more.", "Work as a teacher, consultant, curriculum developer, corporate trainer or financial literacy educator.", entrance),
    documents: secondary,
  },

  /* ── The four-year special education degrees ─────────────────────── */
  "education-ba-b-ed-special-education-hearing-impairment": {
    title: "B.A. B.Ed. Special Education", sub: "Hearing impairment, preparatory stage (ISITEP)",
    photo: pic("corridor/signing"), alt: "A teacher, a child and a student teacher making the same sign",
    overview: "The Integrated Special and Inclusive Teacher Education Programme: four years that prepare you to teach children with hearing impairment, on the norms of the Rehabilitation Council of India.",
    seats: "20",
    needs: [twelfth, "Any stream: arts, science or commerce", english, relaxed],
    outcomes: list("Understand the philosophical, psychological and sociological bases of education, with a focus on inclusive and special education.", "Identify the nature, types and causes of hearing impairment, and what it means for a child’s development.", "Communicate fluently in sign language, and use it in teaching.", "Design inclusive teaching for special and mainstream classrooms.", "Use assistive devices and educational technology."),
    careers: ["Special educator", "resource teacher", "educational consultant", "curriculum developer", "special education professional in rehabilitation centres and NGOs"],
    faq: [
      { q: "Do I need to know sign language before joining?", a: "No. The course teaches Indian Sign Language over several semesters." },
      { q: "Can I apply from a non-science background?", a: "Yes. Students from arts, science and commerce can apply with 50% in Class 12." },
      { q: "What practical work will I do?", a: "Microteaching, internships, field visits, sign language training, classroom management and sessions with assistive devices." },
      { q: "Is the degree recognised by the government?", a: "Yes. It follows the norms of the Rehabilitation Council of India, and is recognised for teaching posts in special and inclusive education." },
      { q: "What can I do afterwards?", a: "Work as a special educator in schools, inclusive settings, rehabilitation centres and NGOs, or as a resource teacher, curriculum developer or education consultant." },
    ],
    documents: [file("/education/programmes/ba-bed-spl-ed-hi-preparatory-stage.pdf")],
  },
  "education-ba-b-ed-special-education-intellectual-disability": {
    title: "B.A. B.Ed. Special Education", sub: "Intellectual disability, preparatory stage (ISITEP)",
    photo: pic("corridor/craft"), alt: "Student teachers and pupils making paper flowers around a table",
    overview: "The Integrated Special and Inclusive Teacher Education Programme: four years that give you the knowledge and skills to teach children with intellectual disability.",
    seats: "20",
    needs: [twelfth, english, relaxed],
    outcomes: years("A foundation in intellectual disability and the principles of special education.", "Practical skills in communication, behaviour management and adapting the curriculum.", "Inclusive teaching, and assessment in real classrooms.", "The professional skill to plan, run and lead programmes for children with intellectual disability."),
    careers: ["Special education teacher in special or inclusive schools", "resource centre coordinator", "professional in an educational NGO", "rehabilitation centre staff", "inclusive education consultant"],
    faq: [
      { q: "How long is the programme?", a: "Four years, in eight semesters." },
      { q: "How many students are admitted each year?", a: "20." },
      { q: "Is it full-time?", a: "Yes, full-time and on campus." },
      { q: "How are students selected?", a: "On merit. You need 50% in Class 12, in arts, science or commerce, with relaxation for reserved categories." },
    ],
    documents: [file("/assets/docs/faculty/Education/syllabus/ISITEP.pdf"), file("/assets/docs/faculty/Education/soe/ISITEP(ID).pdf", "Exam scheme (PDF)")],
  },

  /* ── After a bachelor's degree ───────────────────────────────────── */
  "education-b-ed": {
    title: "B.Ed.", sub: "Bachelor of Education",
    photo: pic("method"), alt: "A teacher and student teachers around a long table of handmade teaching material",
    overview: "A two-year professional degree that prepares teachers for the middle, secondary and senior secondary classes, Classes 6 to 12. It is recognised by the National Council for Teacher Education.",
    seats: "100",
    needs: ["A bachelor’s or master’s degree in science, social sciences or humanities, with 55%", "Or an engineering degree with a specialisation in science and mathematics, with 65%", "5% relaxation for SC, ST, OBC and PwD candidates", english, "You must be 17 or older on 31 December of the year of admission"],
    outcomes: list("Use teaching methods suited to different ages and ways of learning.", "Plan and teach effective lessons with ICT tools.", "Set and evaluate assessments that match what students are meant to learn.", "Manage a classroom well, and teach inclusively."),
    careers: ["School teacher, from primary to senior secondary", "academic coordinator", "curriculum developer", "educational consultant", "teacher trainer", "education officer", "school administrator", "programme facilitator in an education NGO", "EdTech specialist"],
    faq: [
      { q: "How are students admitted?", a: "On merit, by the marks in your qualifying degree." },
      { q: "What are the eligibility criteria?", a: "Graduates in science, social sciences or humanities with 55%, or engineers with a specialisation in science and mathematics with 65%. Reserved categories have a 5% relaxation." },
      { q: "How is the course arranged?", a: "Two years, full-time, in four semesters. The third is spent on internship in schools." },
      { q: "What can I do afterwards?", a: "Teach in secondary and senior secondary schools, work in curriculum or academic coordination, or go on to an M.Ed. or an M.A. in Education." },
    ],
    documents: [file("/education/programmes/bed-25-26.pdf")],
  },
  "education-b-ed-in-intellectual-disability": {
    title: "B.Ed. Special Education", sub: "Intellectual disability",
    photo: pic("corridor/desks"), alt: "Children writing at blue desks while a student teacher helps one of them",
    overview: "Two years of training to teach and support people with intellectual disability. The course follows the norms of the Rehabilitation Council of India, for work in special and inclusive schools.",
    seats: "30",
    needs: ["A bachelor’s degree from a recognised university, with 55%", "5% relaxation for SC, ST, OBC and PwD candidates", english],
    outcomes: list("Design and teach inclusive lessons for people with intellectual disability.", "Assess children and write individualised education programmes.", "Use behaviour management and social development strategies in real classrooms.", "Use assistive technology to improve learning."),
    careers: ["Special educator in government and private schools", "inclusive education coordinator", "rehabilitation counsellor", "curriculum developer in special education", "professional in NGOs and disability rights organisations"],
    faq: [
      { q: "Is the course recognised by the RCI?", a: "Yes. It follows the council’s norms, and graduates receive RCI-recognised certification." },
      { q: "Is the internship compulsory?", a: "Yes. A full internship in the final semester is mandatory and follows RCI standards." },
      { q: "What support is there during the internship?", a: "Mentoring from the faculty, help with placement, and partnerships with special schools and NGOs." },
      { q: "How many students are admitted?", a: "30 a year, on merit." },
    ],
    documents: [file("/education/programmes/bed-spl-ed-id.pdf")],
  },
  "education-integrated-b-ed-m-ed": {
    title: "Integrated B.Ed. M.Ed.", sub: "Special education, intellectual disability",
    photo: pic("udaan/vocational"), alt: "Student teachers and pupils working with their hands around a table at Udaan",
    overview: "Both degrees in three years. The course prepares educators and specialists in intellectual disability, on the norms of the Rehabilitation Council of India, and takes a year less than the two degrees apart.",
    seats: "20",
    needs: ["A bachelor’s or master’s degree in sciences, social sciences or humanities, with 55%", "Or a degree in engineering or technology with a specialisation in science and mathematics, with 55%", english],
    outcomes: list("Design and carry out individualised education plans.", "Conduct behavioural and psychological assessments.", "Use assistive and adaptive technology, and do evidence-based research.", "Lead inclusive classrooms and educational reform."),
    careers: ["Special educator", "inclusive education coordinator", "academic researcher", "curriculum developer", "policy advisor"],
    faq: [
      { q: "How is it different from a regular B.Ed. or M.Ed.?", a: "You earn both degrees in three years, which saves one year, and go deeper into intellectual disability." },
      { q: "Is it recognised?", a: "Yes. It is approved by the Rehabilitation Council of India." },
      { q: "Can I do a Ph.D. afterwards?", a: "Yes. It meets the academic requirement for doctoral study in education or special education." },
      { q: "What support is there for students with disabilities?", a: "Inclusive infrastructure, counselling and assistive technology." },
    ],
    documents: [file("/education/programmes/integrated-bed-med-spl-ed-id.pdf")],
  },

  /* ── After a B.Ed. ───────────────────────────────────────────────── */
  "education-m-ed": {
    title: "M.Ed.", sub: "Master of Education",
    photo: pic("inner/writing"), alt: "Two students writing notes side by side",
    overview: "A two-year master’s degree for teachers who want to lead, research or train other teachers. It combines core courses and electives with practical work and a research project.",
    seats: "50",
    needs: ["A B.Ed., B.A. B.Ed., B.Sc. B.Ed. or B.El.Ed. with 55%", "Or a D.El.Ed. together with an undergraduate degree, with 55%", english],
    outcomes: list("Design, carry out and evaluate educational research.", "Lead and manage in educational organisations.", "Develop inclusive curricula for different learners.", "Understand educational psychology and use it in teaching."),
    careers: ["Teacher educator", "school teacher", "educational administrator", "curriculum developer", "education consultant", "researcher", "policy advisor"],
    faq: [
      { q: "Who should take an M.Ed.?", a: "Anyone who wants to study educational theory further, lead in a school or college, develop curricula or become a teacher educator." },
      { q: "Is there research in the programme?", a: "Yes. You submit a dissertation, based on original research, in the final year." },
      { q: "Can I do a Ph.D. afterwards?", a: "Yes. M.Ed. graduates can apply for a Ph.D. in education or an allied field." },
      { q: "Is there help with placement?", a: "Yes. The university helps students connect with schools, NGOs and research organisations." },
    ],
    documents: [file("/education/programmes/med-25-26.pdf")],
  },
  "education-m-ed-in-hearing-impairment": {
    title: "M.Ed. Special Education", sub: "Hearing impairment",
    photo: pic("centre/hearing"), alt: "Two trainees testing a child’s hearing at a round table", focus: "right",
    overview: "A two-year master’s degree for teaching, research and leadership in the education of people with hearing impairment. It follows the norms of the Rehabilitation Council of India and the National Education Policy 2020.",
    seats: "10, as the RCI’s approval allows",
    needs: ["One of these: a B.Ed. in special education with 50%", "A B.Ed. and a diploma in special education, with 50% in each", "A four-year integrated B.A., B.Sc. or B.Com. B.Ed. in special education", "A postgraduate diploma earned up to the 2014–15 session", "And a valid RCI registration"],
    outcomes: list("Know the pedagogy and methods specific to learners with hearing impairment.", "Apply the principles of audiology, and understand how hearing loss affects learning.", "Bring inclusive practice into different classrooms.", "Use assistive and digital technology.", "Do research in special education.", "Work as a teacher educator, curriculum developer or rehabilitation professional."),
    careers: ["Teacher educator in colleges and universities", "special educator in special and inclusive schools", "inclusive education consultant", "curriculum developer", "research scholar", "academic coordinator or programme head", "educational administrator", "professional in NGOs, rehabilitation centres and government agencies", "resource person for teacher training"],
    faq: [
      { q: "Is it recognised by the RCI?", a: "The programme is designed on the norms and guidelines of the Rehabilitation Council of India." },
      { q: "My B.Ed. is in another disability. Can I apply?", a: "A B.Ed. in one specialisation may be accepted for the cross-disability M.Ed. when it is offered. Ask admissions before you apply." },
      { q: "Do I need teaching experience?", a: "No, but you must meet the eligibility criteria." },
      { q: "Is there practical training?", a: "Yes: practical work, internships and field experience in special and inclusive settings." },
    ],
    documents: [file("/education/programmes/med-spl-ed-hi.pdf")],
  },

  /* ── After a master's degree ─────────────────────────────────────── */
  "education-phd-in-education": {
    title: "Ph.D. in Education", sub: "Doctor of Philosophy",
    photo: pic("research-workshop"), alt: "Researchers and teachers at a workshop on research writing",
    overview: "Original research in education, for the next generation of educational leaders and researchers.",
    fields: ["Educational psychology", "Curriculum development", "Educational technology", "Comparative education", "Educational leadership and management"],
    needs: ["A master’s degree in education, an M.Ed. or its equivalent, with 55%", english, phdTest],
    outcomes: list("Know the theories and frameworks of education in depth.", "Design and carry out original research that adds to the field.", "Think critically about complex educational issues, and recommend policy.", "Lead in academic and institutional settings."),
    careers: ["University professor", "educational researcher", "curriculum developer", "policy analyst", "education consultant", "principal or dean", "director of educational programmes"],
    faq: [
      { q: "How long does it take?", a: "At least three years, and up to six, depending on your research." },
      { q: "Is there an entrance test?", a: "Yes. You clear the university’s entrance exam, or are exempt from it if you have qualified NET or JRF." },
      { q: "What support is there for research and publication?", a: "Mentoring, research funding, help with publication, and access to journals and databases." },
      { q: "What can I do afterwards?", a: "Work in universities, educational research, curriculum design, consultancy, policy, EdTech, or lead an institution." },
    ],
  },
  "education-phd-in-hearing-impairment": {
    title: "Ph.D. in Special Education", sub: "Hearing impairment",
    photo: pic("sparsh/hands"), alt: "Two student teachers practising how to communicate by touch",
    overview: "Research that advances the education and well-being of people with hearing impairment, in communication, language development and inclusive classrooms.",
    fields: ["Theories of hearing impairment", "Audiology and assistive devices", "Speech and language development", "Deaf culture and community", "Inclusive classroom strategies"],
    needs: [phdSpecial, english, phdTest],
    outcomes: list("Do original research in hearing impairment and inclusive education.", "Analyse and apply theories, models and interventions for communication.", "Design inclusive curricula and classroom strategies.", "Use and evaluate assistive technology in audiology and education."),
    careers: ["University professor", "educational researcher", "policy advisor", "clinical or rehabilitation specialist", "curriculum and instructional designer", "leader in special schools", "assistive technology specialist", "advocate and community leader"],
    faq: [
      { q: "How is it different from a Ph.D. in Education?", a: "It is devoted to hearing impairment: language development, audiology, assistive technology and inclusive teaching." },
      { q: "What could I write about?", a: "Among other subjects: cochlear implants in education, language development in deaf and hard of hearing children, parents’ part in early intervention, and digital tools in deaf education." },
      { q: "Is there fieldwork?", a: "Yes: practical assignments, school observation and community-based rehabilitation projects." },
      { q: "What research support is there?", a: "Mentoring from the faculty, access to research labs, and support for publishing and for presenting at conferences." },
    ],
  },
  "education-phd-in-intellectual-disability": {
    title: "Ph.D. in Special Education", sub: "Intellectual disability",
    photo: pic("udaan/abacus"), alt: "Student teachers and children counting on abacuses at Udaan",
    overview: "Research in the theories, interventions and best practices of intellectual disability, to support people with disabilities and inclusive education.",
    fields: ["Theories of intellectual disability", "Assessment and identification", "Instructional strategies", "Assistive technology", "Transition planning"],
    needs: [phdSpecial, english, phdTest],
    outcomes: list("Do original research on intellectual disability and inclusive education.", "Design and use teaching strategies based on evidence.", "Argue for changes in policy and law that support inclusion.", "Evaluate and apply assistive technology in special education."),
    careers: ["University professor", "special education researcher", "policy advisor", "consultant to institutions and NGOs", "director of special education programmes", "instructional designer", "inclusive education specialist", "disability rights leader"],
    faq: [
      { q: "Will I be able to publish?", a: "Yes. Scholars are encouraged to publish in national and international journals, present at conferences and join the university’s research projects." },
      { q: "Is there fieldwork?", a: "Yes, through partnerships with inclusive schools, special education centres and policy organisations." },
      { q: "Is there funding?", a: "You can apply for research fellowships and institutional funding, under the university’s norms." },
      { q: "Does experience help?", a: "Yes. Preference is given to applicants with relevant teaching or research experience." },
    ],
  },
  "education-phd-in-visual-disability": {
    title: "Ph.D. in Special Education", sub: "Visual disability",
    photo: pic("sparsh/mobility"), alt: "A blindfolded student teacher learning orientation and mobility in a corridor, with an instructor beside",
    overview: "Research in the theories, interventions and best practices of visual disability, for the education and social inclusion of people who are blind or have low vision.",
    fields: ["Theories of visual disability", "Assistive technology and devices", "Orientation and mobility", "Braille and tactile communication", "Inclusive curriculum design"],
    needs: [phdSpecial, english, phdTest],
    outcomes: list("Understand visual disability and the theories of inclusive education in depth.", "Design, carry out and evaluate educational interventions.", "Use and develop assistive technology for learning and communication.", "Do research that informs inclusive practice and policy."),
    careers: ["University faculty", "special education researcher", "special education consultant", "research scientist", "policy advisor"],
    faq: [
      { q: "Is the programme recognised?", a: "Yes. It follows the guidelines of the Rehabilitation Council of India and is recognised by the UGC." },
      { q: "What can I research?", a: "Assistive technology, inclusive curricula, policy reform, Braille literacy, community-based rehabilitation and more." },
      { q: "Is there financial support?", a: "The university offers merit-based scholarships and research assistantships to eligible candidates." },
      { q: "What can I do afterwards?", a: "Work in a university, as a consultant, researcher or policy advisor, or lead in an NGO or international organisation for disability rights." },
    ],
  },
  "education-phd-in-learning-disability": {
    title: "Ph.D. in Special Education", sub: "Learning disability",
    photo: pic("centre/special-education"), alt: "A student teacher helping a girl with a workbook and building blocks",
    overview: "Research that advances the education and well-being of people with learning disabilities, in academic and social development and in inclusive classrooms.",
    fields: ["Theories of learning disabilities", "Assessment and identification", "Teaching reading, writing and mathematics", "Social and emotional learning", "Managing an inclusive classroom"],
    needs: [phdSpecial, english, phdTest],
    outcomes: list("Understand the theories and characteristics of learning disabilities in depth.", "Do independent, original research in special education.", "Design, evaluate and use teaching strategies for students with learning disabilities.", "Use assessment tools to find what a student needs and follow their progress."),
    careers: ["University professor", "educational researcher", "policy advisor", "curriculum developer", "clinical or school-based intervention specialist"],
    faq: [
      { q: "Can I work on projects in schools?", a: "Yes. Field research and intervention programmes with local schools and special education centres are encouraged." },
      { q: "Will I be able to publish?", a: "Yes. Scholars are supported to publish in peer-reviewed journals and present at conferences." },
      { q: "Are there scholarships or fellowships?", a: "Merit-based scholarships and research fellowships are open to eligible candidates. Ask admissions for this year’s details." },
      { q: "What can I do afterwards?", a: "Work as a researcher, university teacher, curriculum specialist, consultant or policy advisor, or lead in inclusive education." },
    ],
  },
};

/* ── What it costs ─────────────────────────────────────────────────── */
const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const number: Record<number, string> = { 2: "two", 3: "three", 4: "four" };
/** Scholarship Policy 2026-27, page 4: the table for the Faculty of Education, among others. */
export const scholarship = {
  slabs: [{ marks: "90% and above", waiver: "100%" }, { marks: "75 to 89.99%", waiver: "50%" }, { marks: "60 to 74.99%", waiver: "25%" }],
  others: [
    { term: "50%", text: "National-level achievement in sport, music, dance, theatre or the arts" },
    { term: "35%", text: "One of two siblings studying at SGT" },
    { term: "25%", text: "State-level achievement in sport or the arts" },
    { term: "25%", text: "In each later year, for 75% marks, every paper passed first time and 80% attendance" },
    { term: "5%", text: "Women, and children of defence and paramilitary personnel" },
    { term: "5%", text: "Every year, for students from north-eastern, southern and specified hill states" },
  ],
  rule: "It applies to tuition only, seats are limited, and it is reviewed every semester.",
};
const spread: Record<number, string> = {
  4: "The waiver is a total for the course: half falls in the first year, 20% in the second, and 15% in each of the last two.",
  3: "The waiver is a total for the course, not repeated every year. Ask admissions how it falls over this one.",
  2: "The waiver is a total for the course, not repeated every year. Ask admissions how it falls over two years.",
};
/** The Ph.D. regulations are the university's, so the stages and concessions are the ones on the Law page. */
const doctorate = law["law-phd-in-law"];
const doctorateSteps: Named[] = [
  { term: "Apply", text: "Applications close on the second Saturday of July for one batch and of December for the other." },
  { term: "Entrance test", text: "70 multiple-choice questions, half on your subject and half on research methodology. You need 50% to be called for interview. NET and JRF holders are exempt." },
  { term: "Interview", text: "Present your research interest to the Research Advisory Committee. The test counts for 70% of the merit list and the interview for 30%." },
  { term: "Counselling", text: "Bring original marksheets, degrees and certificates, and a no-objection certificate if you are employed." },
];

const byId = new Map(programmes.map((p) => [p.id, p]));
export const programmePages = Object.entries(pages).map(([id, page]) => {
  const p = byId.get(id)!;
  const isPhd = p.level === "phd";
  const length = Number(p.duration.match(/^(\d) years/)?.[1] ?? 0);
  const semester = isPhd ? 75_000 : 50_000;
  return {
    ...page, id, isPhd, years: length,
    href: programmeUrl(p.href), slug: programmeUrl(p.href).split("/").pop()!,
    teach: details[id].teach,
    length: isPhd ? "3 to 6 years" : `${length} years, ${length * 2} semesters`,
    course: courses[id] as Course | undefined,
    fee: `${rupees(semester)} a semester`,
    fees: [
      { term: "A semester", text: rupees(semester) },
      { term: "A year", text: rupees(semester * 2) },
      ...(length ? [{ term: `All ${number[length]} years`, text: rupees(semester * 2 * length) }] : []),
    ],
    spread: `${spread[length] ?? ""}${p.level === "pg" ? " The policy also has a general table for master’s degrees, with higher bands, so confirm yours with them." : ""}`,
    steps: isPhd ? doctorateSteps : onlineSteps.map((s) => ({ term: s.title, text: s.text })),
    ...(isPhd && { stages: doctorate.stages, concessions: doctorate.concessions }),
    documents: [...(page.documents ?? []), { label: "School brochure (PDF)", href: live("/itep/assets/docs/brochure-education.pdf") }],
  };
});
export type ProgrammePage = (typeof programmePages)[number];
