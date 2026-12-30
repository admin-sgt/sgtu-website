/**
 * What is studied, programme by programme. Sources, read 29 Dec 2026:
 * - B.Ed. and M.Ed.: the school's own syllabus files, 2025-26 (bed-25-26.pdf, med-25-26.pdf).
 * - ITEP: the National Council for Teacher Education's syllabus, Table 1 (ITEP-Middle.pdf, ITEP-Secondary.pdf).
 * - ISITEP and the special education degrees: the Rehabilitation Council of India's syllabi, 2024-25.
 * The credits of every sheet add up to the total each document gives.
 */
export type Term = { name: string; credits?: number; papers: string[]; note?: string };
export type Course = { title: string; intro: string; terms: Term[]; note?: string };

const sem = (n: number, credits: number, papers: string[], note?: string): Term => ({ name: `Semester ${n}`, credits, papers, note });

const chosen = "Generic elective, value-added and ability enhancement courses, chosen from the university’s lists";
const bed: Course = {
  title: "Four semesters, 96 credits",
  intro: "You study education, the teaching of two school subjects and your own practice. The third semester is spent in schools.",
  terms: [
    sem(1, 24, ["Childhood and growing up", "Contemporary India and education", "Language across the curriculum", "Drama and art in education", "Understanding ICT and its application", "Health, yoga and physical education", "School exposure, two weeks", chosen]),
    sem(2, 27, ["Learning and teaching", "Assessment of learning", "Teaching your first school subject: a language, mathematics or biological science", "Teaching your second school subject: economics, physical science, commerce or social science", "Reading and reflecting on texts", "Minor project", chosen]),
    sem(3, 22, ["Pre-internship in your first subject, two weeks", "Pre-internship in your second subject, two weeks", "Internship in your first subject, eight weeks", "Internship in your second subject, eight weeks", "Action research, two weeks"], "Four weeks in the department, then sixteen in schools."),
    sem(4, 23, ["Knowledge and curriculum", "Educational planning, management and leadership, or guidance and counselling", "Understanding discipline and subject", "Gender, school and society", "Creating an inclusive school", "Understanding the self", chosen]),
  ],
};
const med: Course = {
  title: "Four semesters, 80 credits",
  intro: "Research runs through the whole degree: methods in the first year, internships in the third semester and a dissertation in the fourth.",
  terms: [
    sem(1, 20, ["Psychology of learning and development", "Introduction to research methodology", "Educational technology", "Educational studies", "Practicum: self development", "Communication skills and expository writing"]),
    sem(2, 20, ["Philosophical and sociological foundations of education", "Advanced educational research", "Measurement and evaluation", "Teacher education, or historical development of education", "Policy analysis, or assessment expert", "Practical in educational psychology, or development of e-content"]),
    sem(3, 20, ["Pre-internship, four weeks", "Internship in a school, eight weeks", "Internship in a teacher education institution, eight weeks"]),
    sem(4, 20, ["Curriculum studies", "Educational management, administration and leadership", "Guidance and counselling, inclusive education, or professional development of teachers", "Dissertation, 8 credits"]),
  ],
};

const itep = (subjects: string, stage: string): Course => ({
  title: "Eight semesters, 160 credits",
  intro: "Your own subjects and teacher education run side by side from the first semester, 20 credits in each.",
  terms: [
    sem(1, 20, ["Two-week student induction", "Evolution of Indian education", `${subjects}, 8 credits`, "Language I", "Art education, performing and visual", "Understanding India: Indian ethos and knowledge systems"]),
    sem(2, 20, [`${subjects}, 12 credits`, "Language II", "Understanding India, continued", "Teacher and society"]),
    sem(3, 20, ["Child development and educational psychology", `${subjects}, 12 credits`, `Content and pedagogy, ${stage}`]),
    sem(4, 20, ["Philosophical and sociological perspectives of education I", `${subjects}, 12 credits`, `Content and pedagogy, ${stage}`]),
    sem(5, 20, [`${subjects}, 12 credits`, `Content and pedagogy, ${stage}`, "ICT in education", "Pre-internship practice: demonstration lessons and peer teaching"]),
    sem(6, 20, ["Assessment and evaluation", "Inclusive education", `${subjects}, 8 credits`, `Content and pedagogy, ${stage}`, "Mathematical and quantitative reasoning", "School observation"]),
    sem(7, 20, ["Internship in teaching, 10 credits", "School-based research project", "School leadership and management", "Curriculum planning and development", "Art education, continued", "Sports, nutrition and fitness"]),
    sem(8, 20, ["Philosophical and sociological perspectives of education II", "Education policy analysis", "An elective, such as gender education, peace education or guidance and counselling", "Yoga and understanding self", "Citizenship, sustainability and environment education", "Review of your internship", "Creating teaching and learning material", "Community engagement and service"]),
  ],
  note: "This is the syllabus of the National Council for Teacher Education, which the school follows. The papers in your own subjects come from the university’s undergraduate syllabus.",
});
const isitep: Course = {
  title: "Eight semesters, 160 credits",
  intro: "A school subject, the methods of special education and time with children, 20 credits in each semester.",
  terms: [
    sem(1, 20, ["Two-week induction: equitable practice and inclusive education", "Evolution of Indian education and disability discourse", "School subjects, 8 credits", "Language I", "Inclusive art education", "Disability in Indian knowledge systems and ethos"]),
    sem(2, 20, ["School subjects, 12 credits", "Language II: Indian Sign Language, English or another language", "Teacher and society", "Positive behaviour supports"]),
    sem(3, 20, ["Human development, deviations and educational psychology", "School subjects, 12 credits", "Pedagogy for the preparatory stage and your disability specialisation"]),
    sem(4, 20, ["Introduction to disabilities", "School subjects, 12 credits", "Pedagogy for your stage and specialisation"]),
    sem(5, 20, ["School subjects, 12 credits", "Pedagogy for your stage and specialisation", "ICT and assistive technology in special and inclusive education", "School experience"]),
    sem(6, 20, ["Learning, teaching, assessment and evaluation", "Equitable and inclusive education", "School subjects, 8 credits", "Pedagogy for your stage and specialisation", "Educational research and statistics", "School experience"]),
    sem(7, 20, ["School experience and internship, 12 credits", "Philosophical and sociological perspectives of special and inclusive education", "Curriculum development, adaptation and evaluation", "Adapted sports, nutrition, yoga and understanding self", "Guidance and counselling"]),
    sem(8, 20, ["School leadership and management", "Acts, policies and provisions for persons with disabilities", "Two electives", "Life skills across the life span", "Citizenship, sustainability and environmental education", "School experience", "Inclusive community engagement and community-based rehabilitation"]),
  ],
  note: "This is the syllabus of the Rehabilitation Council of India for the preparatory stage, which the school follows.",
};

const skillPaper = "A skill paper: guidance and counselling, positive behaviour supports, early childhood care, community-based rehabilitation, ICT in the classroom, or disability and gender";
const crossDisability: Term = { name: "Cross disability and inclusion", credits: 12, papers: ["Introduction to disabilities", "Introduction to education of students with disabilities", "Equitable and inclusive education", "Life skills across the life span", "Supportive skills for the education of children with disabilities", skillPaper] };
const rciNote = "This is the syllabus of the Rehabilitation Council of India, which sets the course out by area. The school divides it into semesters.";
const bedId: Course = {
  title: "Seven areas, 80 credits",
  intro: "2,400 hours in two years, and 60% of them practical: observing, planning, teaching and interning.",
  terms: [
    { name: "Core courses", credits: 10, papers: ["Human growth and development", "Contemporary India and education", "Learning, teaching and assessment", "Teaching science, mathematics or social studies", "Teaching Hindi, a regional language or English"] },
    crossDisability,
    { name: "Intellectual disability", credits: 10, papers: ["Identification of disability and assessment of needs", "Curriculum development, adaptation and evaluation", "Intervention and teaching strategies", "ICT and assistive technology", "Psycho-social and family issues"] },
    { name: "Professional capacities", credits: 6, papers: ["Reading and reflecting on texts", "Drama and art in education", "Basic research and basic statistics"] },
    { name: "Practical work", credits: 16, papers: ["Visits and reports: special schools, therapy centres and inclusive schools", "Classroom observation at different levels", "Lesson planning and teaching material", "Teaching practice"] },
    { name: "Skills and internship", credits: 24, papers: ["Training in assistive technology and functional academic skills", "Internship in your disability specialisation", "Internship at an inclusive school", "Internship in another disability"], note: "Employability skills add 2 credits." },
  ],
  note: rciNote,
};
const medHi: Course = {
  title: "Seven areas, 80 credits",
  intro: "2,400 hours in two years, with a 14-credit dissertation and as much time again in practical work and in the field.",
  terms: [
    { name: "Core courses", credits: 18, papers: ["Developments in education and special education", "Psychology of development and learning", "Research methodology and statistics", "Curriculum development and educational evaluation", "Equitable and inclusive education", "Perspectives in teacher education"] },
    { name: "Hearing impairment", credits: 12, papers: ["Identification, assessment and needs", "Curriculum and teaching strategies", "Adulthood and family issues", "Therapeutics and assistive devices"] },
    { name: "Dissertation and electives", credits: 16, papers: ["Dissertation, 14 credits", "One elective: educational management, educational technology, or guidance and counselling"] },
    { name: "In practice", credits: 34, papers: ["Practical work in your specialisation, 16 credits", "Field engagement and internship, 16 credits", "Employability skills, 2 credits"] },
  ],
  note: rciNote,
};
const bedMed: Course = {
  title: "Nine areas, 120 credits",
  intro: "3,600 hours in three years. 2,160 of them are practical, in special schools, in inclusive schools and as a trainer of teachers.",
  terms: [
    { name: "Core courses", credits: 20, papers: ["Development in education and special education", "Human growth and development", "Learning, teaching and assessment", "Curriculum development and educational evaluation", "Research methodology and statistics", "Perspectives in teacher education", "Teaching science, mathematics or social studies", "Teaching Hindi, a regional language or English"] },
    crossDisability,
    { name: "Intellectual disability", credits: 14, papers: ["Identification, assessment and needs", "Curriculum and teaching strategies", "Intervention and teaching strategies", "Adulthood and family issues", "ICT and assistive technology", "Therapeutics and assistive devices"] },
    { name: "Practical work", credits: 28, papers: ["Visits, reports and classroom observation", "Individualised education plans in special schools", "Lesson planning, teaching material and group teaching", "Teaching practice in regular schools", "Field engagement as a teacher trainer, 12 credits"] },
    { name: "Skills and internship", credits: 24, papers: ["Assistive technology and accessibility", "Internship in your disability specialisation", "Internship at an inclusive school", "Internship in another disability"] },
    { name: "Research and the rest", credits: 22, papers: ["Dissertation, 14 credits", "Reading and reflecting on texts", "Drama and art in education", "One elective: educational management, educational technology, or guidance and counselling", "Employability skills"] },
  ],
  note: rciNote,
};

export const courses: Record<string, Course> = {
  "education-b-ed": bed,
  "education-m-ed": med,
  "education-b-ed-in-intellectual-disability": bedId,
  "education-m-ed-in-hearing-impairment": medHi,
  "education-integrated-b-ed-m-ed": bedMed,
  "education-ba-b-ed-special-education-hearing-impairment": isitep,
  "education-ba-b-ed-special-education-intellectual-disability": isitep,
  "education-itep-ba-bed-secondary-stage": itep("Your arts subjects", "secondary stage"),
  "education-itep-bsc-bed-middle-stage": itep("Your science subjects", "middle stage"),
  "education-itep-bsc-bed-secondary-stage": itep("Your science subjects", "secondary stage"),
  "education-itep-bcom-bed-middle-stage": itep("Your commerce subjects", "middle stage"),
  "education-itep-bcom-bed-secondary-stage": itep("Your commerce subjects", "secondary stage"),
};
