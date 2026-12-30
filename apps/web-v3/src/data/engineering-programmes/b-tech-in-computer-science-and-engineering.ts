import type { ProgrammeDetail } from "./types";
import heroPhoto from "@/media/computer-lab-wide.jpg";

/** Source: sgtuniversity.ac.in/engineering/programmes/b-tech-in-computer-science-and-engineering (read 29 Dec 2026). */
export const programme: ProgrammeDetail = {
  slug: "b-tech-in-computer-science-and-engineering",
  degree: "B.Tech.",
  subject: "Computer Science & Engineering",
  name: "Bachelor of Technology (Computer Science & Engineering)",
  level: "Undergraduate",
  hue: "cyan",

  duration: "4 years · 8 semesters",
  mode: "Full time, on campus",
  intake: "Open for 2026-27",
  fees: "₹2,50,000 / year",

  photo: heroPhoto,
  photoAlt: "Students working in a computer science laboratory at SGT University",
  photoFocus: "centre",

  tagline:
    "A four year degree that pairs strong computer science fundamentals with industry focused, practical learning across AI/ML, cyber security and data science.",
  overview: [
    "The B.Tech in Computer Science & Engineering builds deep expertise in software engineering, programming, databases and emerging technologies such as artificial intelligence, machine learning, cyber security and data science.",
    "The programme combines rigorous computer science fundamentals with industry focused practical learning delivered through laboratories, live projects and internships, so graduates are ready for both industry and research.",
  ],

  studyTitle: "What you'll study",
  subjects: [
    "Programming & Data Structures",
    "Object Oriented Programming",
    "Database Management Systems",
    "Operating Systems",
    "Computer Networks",
    "Design & Analysis of Algorithms",
    "Software Engineering",
    "Artificial Intelligence & Machine Learning",
    "Cyber Security",
    "Data Science",
  ],
  studyNote: {
    title: "Specialisation minors",
    text:
      "Alongside the core, you can take minors in AI & Machine Learning, Cyber Security, Data Science, Generative AI, Full Stack Web Development, Cloud Computing or AR/VR.",
  },

  eligibility: [
    "Direct entry: passed 10+2 with Physics / Mathematics / Chemistry / Computer Science / Electronics / IT / Biology (or an allowed technical subject), with at least 45% marks (40% for reserved categories).",
    "Lateral entry: a three year or two year diploma with at least 45% marks (40% for reserved categories).",
    "Bridge courses are offered to support students from diverse academic backgrounds.",
  ],
  scholarships:
    "Merit scholarships of up to 100% are available, decided on 10+2 marks, CUET percentile or sports achievements.",

  applySteps: [
    "Register and fill the application on the SGT University admissions portal.",
    "Submit your 10+2 details and upload the required documents.",
    "Appear for the scholarship / CUET assessment, where applicable.",
    "Complete counselling and confirm your seat by paying the fee.",
  ],

  outcomes: [
    "Analytical and problem solving ability to model and solve complex computing problems.",
    "Applied technical knowledge to design and implement real world software systems.",
    "An ethical and responsible approach to computing and its impact on society.",
    "Research and innovation competence to address emerging, complex challenges.",
  ],
  specialisations: [
    "AI & Machine Learning",
    "Cyber Security",
    "Data Science",
    "Generative AI",
    "Full Stack Web Development",
    "Cloud Computing",
    "AR / VR",
  ],
  careers: [
    "Software Engineer",
    "AI / ML Engineer",
    "Data Scientist",
    "Cyber Security Analyst",
    "Cloud Engineer",
    "Government & PSU engineering roles",
    "Higher study such as M.Tech, MBA or research",
    "Entrepreneurship & startups",
  ],

  faqs: [
    {
      q: "What is the focus of the B.Tech CSE programme?",
      a: "It balances core computer science fundamentals with applied, industry aligned learning in areas like AI/ML, cyber security and data science, supported by labs, projects and internships.",
    },
    {
      q: "What career prospects does CSE offer?",
      a: "Graduates move into software engineering, data and AI roles, government and PSU positions, higher study, or launch their own ventures.",
    },
    {
      q: "How much practical exposure does the programme provide?",
      a: "Learning is practical throughout, with dedicated laboratories, live projects and industry internships built into the curriculum.",
    },
    {
      q: "Why choose Computer Science & Engineering today?",
      a: "Computing underpins almost every industry, and the demand for skilled engineers in AI, security and data continues to grow rapidly.",
    },
  ],

  brochureUrl: "https://sgtuniversity.ac.in/assets/brochures-2026/eng-brochure.pdf",
  syllabusUrl:
    "https://sgtuniversity.ac.in/assets/docs/faculty/engineering/programe/syllebus/B.Tech%20CSE%20Syllabus%202025-26.PDF",
};
