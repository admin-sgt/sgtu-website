/** The departments, from their own pages on sgtuniversity.ac.in (read 31 Dec 2026). Teachers and photographs are content.ts's. */
import { depts, heroPhoto, lifePhoto } from "./content";
import { programmes } from "./programmes";
import { here } from "./pages";

type Part = { title: string; intro?: string; items: [string, string][] };
const [english, liberal, languages] = depts;

export const departments = [
  {
    ...english, slug: "english", href: here(english.page), photo2: { src: heroPhoto, alt: "A student of the department holding a notebook" },
    about: [
      "The Department of English and Humanities is dedicated to exploring the richness of human thought, creativity, and culture. It offers B.A. (Hons./Hons. with Research) in English, M.A. in English, and Ph.D. in English, fostering a deep understanding of literature, history, philosophy, and the arts.",
      "The curriculum blends classical and contemporary perspectives, enabling students to analyze, interpret, and critique diverse forms of expression. From Shakespearean classics to postcolonial narratives, students engage in cultural discourse, literary exploration, and critical inquiry.",
      "Students benefit from expert faculty, interdisciplinary learning, and hands-on experiences such as writing workshops, cultural events, literary fests, and international study programs. Research opportunities in linguistics, cultural studies, and media analysis allow students to expand their academic horizons.",
      "The department prepares graduates for diverse career paths, including journalism, content creation, education, publishing, and corporate communication, with industry collaborations, internships, and placement support.",
    ],
    parts: [] as Part[],
  },
  {
    ...liberal, slug: "liberal-studies-and-social-studies", href: here(liberal.page), photo2: { src: lifePhoto("exhibition-visit.jpg"), alt: "Teachers and visitors in discussion at an exhibition" },
    about: [
      "The Department of Liberal Studies and Social Sciences fosters a vibrant intellectual environment where students develop the critical thinking, analytical, and communication skills necessary to become engaged social professionals.",
      "The curriculum equips graduates with the knowledge and tools to tackle the complex social problems of our time and contribute meaningfully to building a better future.",
    ],
    parts: [
      { title: "Our approach", items: [
        ["Interdisciplinary focus", "Perspectives from various social science disciplines, so that students understand social issues holistically."],
        ["Critical thinking and problem-solving", "Skills to analyze information, identify challenges, and develop innovative solutions."],
        ["Effective communication", "Strong written and oral communication, so that graduates can effectively advocate for positive change."],
        ["Real-world applications", "Case studies and experiential learning that bridge the gap between theory and practice."],
      ] },
      { title: "Our impact", intro: "Graduates are prepared for careers in the social sector, government, non-profit organizations, and beyond. They are equipped to:", items: [
        ["Drive social change", "Address critical social issues like poverty, inequality, and environmental degradation."],
        ["Promote social justice and sustainability", "Advocate for policies and practices that ensure fairness, inclusivity and a sustainable future for everyone."],
        ["Foster global citizenship", "Develop a nuanced understanding of diverse cultures and perspectives, fostering collaboration in a globalized world."],
        ["Become lifelong learners", "Maintain a thirst for knowledge and adapt their skills to address the ever-evolving social landscape."],
      ] },
    ] as Part[],
  },
].map((d) => ({ ...d, programmes: programmes.filter((p) => p.dept === d.id) }));
export type Department = (typeof departments)[number];

/** The Centre for Foreign Languages has an address of its own, outside /departments. */
export const centre = {
  ...languages, href: here(languages.page), photo2: { src: lifePhoto("computer-lab.jpg"), alt: "Three students at a computer in a campus laboratory" },
  about: "The Centre for Foreign Languages (CFL), under the aegis of the School of Humanities, Social Sciences and Liberal Arts, aims to foster global competence through foreign language education. It currently offers German and French as Multidisciplinary Courses (MDC) for undergraduate students from non-council faculties.",
  mission: "To empower students with multilingual skills that enhance their academic, cultural, and professional growth.",
  vision: "To be a hub of foreign language excellence, promoting international collaboration and cultural awareness.",
  soon: [
    "Certificate and Diploma courses in German, French, Spanish, Japanese, Mandarin, and Korean", "UGC-compliant 20-credit certificate courses",
    "Professional and embassy-linked certifications", "Open to PG students, research scholars, and SGTU employees",
  ],
};
