/**
 * Everything the School of Education page says, in one place.
 *
 * Source: sgtuniversity.ac.in/education, /itep and udaan.sgtuniversity.ac.in, read
 * 29 Dec 2026. Quotations are word for word. Figures are the site's own. The page's
 * commented-out markup (left over from the Law page) was not used.
 */
import type { ImageMetadata } from "astro";
import { live } from "@/data/site";

const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.{jpg,png,webp}", { eager: true });
export const pic = (name: string): ImageMetadata => {
  const hit = Object.entries(files).find(([path]) => path.replace(/^\.\/media\//, "").replace(/\.\w+$/, "") === name);
  if (!hit) throw new Error(`School of Education: no picture called "${name}"`);
  return hit[1].default;
};

/** News stories and blogs are still on the live site; every other page of the school is here. */
export const newsUrl = live("/education/news-and-events/");
const news = (slug: string) => `${newsUrl}${slug}`;
/** A programme's own page here, from its address on the live site: ITEP degrees sit with the others. */
export const programmeUrl = (href: string) => `/education/programmes/${href.split("/").pop()!.replace(/\.html$/, "")}`;
export const udaanUrl = "https://udaan.sgtuniversity.ac.in/";
export const feeUrl = live("/assets/docs/fees/faculty-of-education.pdf");

export const seo = {
  title: "School of Education: B.Ed., M.Ed., ITEP and Special Education",
  description:
    "Teacher education at SGT University, Gurugram: four-year ITEP, B.Ed., M.Ed., special education and Ph.D. programmes, with an experiential school on campus.",
};

/** The sub navigation under the university masthead: section ids on this page, in order. */
export const contents = [
  { id: "study", label: "Programmes" },
  { id: "udaan", label: "Udaan" },
  { id: "fieldwork", label: "Fieldwork" },
  { id: "faculty", label: "Faculty" },
  { id: "research", label: "Research" },
  { id: "news", label: "News" },
  { id: "alumni", label: "Alumni" },
  { id: "life", label: "Life" },
  { id: "admission", label: "Admission" },
];

export const schoolPages = [
  { label: "All programmes", href: "/education/programmes" },
  { label: "The four-year ITEP", href: "/education/itep" },
  { label: "Our team", href: "/education/our-team" },
  { label: "Meet the dean", href: "/education/meet-the-dean" },
  { label: "Best practices", href: "/education/best-practices" },
  { label: "Udaan", href: "/education/udaan" },
  { label: "Centre for Disability", href: "/education/centre-for-ability" },
  { label: "SGT ka SPARSH", href: "/education/sgt-ka-sparsh" },
  { label: "Star alumni", href: "/education/star-alumni" },
  { label: "News and events", href: newsUrl },
  { label: "Blogs", href: live("/education/blogs/") },
];

/* ── About ─────────────────────────────────────────────────────────── */
export const glance = [
  { term: "Departments", text: "Education; Special Education" },
  { term: "Teaching practice", text: "School internships, and Udaan, the school for experiential learning" },
  { term: "Laboratories", text: "Psychology, physics, chemistry, botany, zoology and computer labs, with a digital classroom" },
  { term: "Policy", text: "Four-year ITEP degrees in line with NEP 2020" },
];

/* ── Udaan ─────────────────────────────────────────────────────────── */
export const corridor = {
  signing: { src: pic("corridor/signing"), alt: "A teacher, a child and a student teacher making the same sign, with a hand alphabet pinned to the wall behind them" },
  movement: { src: pic("corridor/movement"), alt: "Children and student teachers with their arms in the air during a movement session" },
  desks: { src: pic("corridor/desks"), alt: "Children writing at blue desks while a student teacher helps one of them" },
  craft: { src: pic("corridor/craft"), alt: "Student teachers and pupils making paper flowers around a table" },
  computers: { src: pic("corridor/computers"), alt: "A student teacher guiding a pupil at a computer" },
};
export const services = ["Assessment", "Early intervention", "Occupational therapy", "Speech therapy", "Physiotherapy", "Play therapy", "Remedial classes", "Prevocational training", "Counselling"];

/* ── Villages: figures from each event's own report ────────────────── */
export const villages = [
  { name: "Makrola", date: "22 May 2024", photo: pic("villages/makrola"), alt: "A student teacher bending over a desk to help boys in a village classroom", text: "At the government senior secondary school, 5 km from campus, the team assessed 76 students from Classes 6 to 12. A SPARSH centre and a village library followed in September.", href: news("sgt-ka-sparsh-assessment-camp-at-makrola") },
  { name: "Gadoli Khurd", date: "6 May 2024", photo: pic("villages/gadoli"), alt: "Student teachers with a screening banner outside a government school gate", text: "59 trainees met families, doctors, anganwadi and ASHA workers. 15 children were screened, and their families told where to find help.", href: news("cbr-report-visit-to-gadoli-khurd-village") },
  { name: "Mundakhera", date: "3 May 2024", photo: pic("villages/mundakhera"), alt: "Student teachers sitting and talking with women and a child on a village porch", text: "45 trainees sat down with families and listened to what daily life is like when someone at home has a disability.", href: news("cbr-report-visit-to-mundakhera-village") },
  { name: "Kheda Khurampur", date: "26 April 2024", photo: pic("villages/kheda"), alt: "Student teachers under the painted gateway of Khurampur village", text: "43 students went door to door with anganwadi workers, 15 km from campus. They identified 20 children with special needs.", href: news("cbr-report-kheda-khurampur") },
  { name: "Gubhana", date: "3 March 2023", photo: pic("villages/gubhana"), alt: "A large group of student teachers holding a banner beside the yellow university bus", text: "Nearly 80 students surveyed the village house by house, and marched to talk about work and training for people with disabilities.", href: news("report-on-community-rehabilitation-programme-3Mar") },
  { name: "Badsa", date: "17 February 2023", photo: pic("villages/badsa"), alt: "Student teachers with notebooks talking to a woman in a village yard", text: "The first of the 2023 visits: nearly 80 students, a rally through the lanes and a survey at every door.", href: news("report-on-community-rehabilitation-programme") },
];

/* ── Programmes: detail for data/programmes.ts, by id ──────────────── */
export type Detail = { teach: string; entry: string; fee: string; note?: string };
const itepFee = "₹1,00,000 a year";
const semFee = "₹50,000 a semester";
const phdFee = "₹75,000 a semester";
export const details: Record<string, Detail> = {
  "education-itep-ba-bed-secondary-stage": { teach: "English, Hindi, social studies or computer science, Classes 9 to 12", entry: "50% in Class 12", fee: itepFee, note: "School internships in the third and fourth years." },
  "education-itep-bsc-bed-middle-stage": { teach: "Science, Classes 6 to 8", entry: "50% in Class 12, and 50% in science subjects: Physics, Chemistry and Biology or Mathematics", fee: itepFee, note: "School internships in the third and fourth years." },
  "education-itep-bsc-bed-secondary-stage": { teach: "Science, Classes 9 to 12", entry: "50% in Class 12, and 50% in science subjects: Physics, Chemistry and Biology or Mathematics", fee: itepFee, note: "The second internship lasts a full semester." },
  "education-itep-bcom-bed-middle-stage": { teach: "Commerce, Classes 6 to 8", entry: "50% in Class 12, with Commerce, Business Studies, Economics or Mathematics", fee: itepFee, note: "The second internship lasts a full semester." },
  "education-itep-bcom-bed-secondary-stage": { teach: "Commerce, Classes 9 to 12", entry: "50% in Class 12, with Commerce, Business Studies, Economics or Mathematics", fee: itepFee, note: "School internships in the third and fourth years." },
  "education-ba-b-ed-special-education-hearing-impairment": { teach: "Children with hearing impairment", entry: "50% in Class 12, any stream", fee: semFee, note: "You learn Indian Sign Language here, over several semesters. No earlier knowledge is needed." },
  "education-ba-b-ed-special-education-intellectual-disability": { teach: "Children with intellectual disability", entry: "50% in Class 12", fee: semFee, note: "Assessment in real classrooms from the third year." },
  "education-b-ed": { teach: "Upper primary to senior secondary, Classes 6 to 12", entry: "55% in a science, social science or humanities degree, or 65% in engineering with science and mathematics. Reserved categories: 5% relaxation", fee: semFee, note: "100 places. Admission on merit." },
  "education-b-ed-in-intellectual-disability": { teach: "Children with intellectual disability", entry: "55% in a bachelor’s degree. Reserved categories: 5% relaxation", fee: semFee, note: "30 places. The final-semester internship is compulsory and follows RCI standards." },
  "education-integrated-b-ed-m-ed": { teach: "Two degrees in three years, in intellectual disability", entry: "55% in a bachelor’s or master’s degree", fee: semFee, note: "One year shorter than taking the two degrees separately." },
  "education-m-ed": { teach: "Future teachers, and the people who run schools", entry: "55% in a B.Ed., BA B.Ed., B.Sc. B.Ed., B.El.Ed. or D.El.Ed.", fee: semFee, note: "50 places. You finish with a dissertation." },
  "education-m-ed-in-hearing-impairment": { teach: "Teacher educators and specialists in hearing impairment", entry: "50% in a B.Ed. in special education, or in a B.Ed. and a diploma in special education, with RCI registration", fee: semFee, note: "10 places, as the Rehabilitation Council of India’s approval allows." },
  "education-phd-in-education": { teach: "Original research in education", entry: "55% in a master’s degree in education", fee: phdFee },
  "education-phd-in-intellectual-disability": { teach: "Research in intellectual disability", entry: "55% in an M.Ed. in the same specialisation", fee: phdFee },
  "education-phd-in-hearing-impairment": { teach: "Research in hearing impairment", entry: "55% in an M.Ed. in the same specialisation", fee: phdFee },
  "education-phd-in-visual-disability": { teach: "Research in visual disability", entry: "55% in an M.Ed. in the same specialisation", fee: phdFee },
  "education-phd-in-learning-disability": { teach: "Research in learning disability", entry: "55% in an M.Ed. in the same specialisation", fee: phdFee },
};
/** What is open to a reader, by what they have finished. */
export const starts = [
  { heading: "After Class 12", ids: ["education-itep-ba-bed-secondary-stage", "education-itep-bsc-bed-middle-stage", "education-itep-bsc-bed-secondary-stage", "education-itep-bcom-bed-middle-stage", "education-itep-bcom-bed-secondary-stage", "education-ba-b-ed-special-education-hearing-impairment", "education-ba-b-ed-special-education-intellectual-disability"] },
  { heading: "After a bachelor’s degree", ids: ["education-b-ed", "education-b-ed-in-intellectual-disability", "education-integrated-b-ed-m-ed"] },
  { heading: "After a B.Ed.", ids: ["education-m-ed", "education-m-ed-in-hearing-impairment"] },
  { heading: "After a master’s degree", ids: ["education-phd-in-education", "education-phd-in-intellectual-disability", "education-phd-in-hearing-impairment", "education-phd-in-visual-disability", "education-phd-in-learning-disability"] },
];

/* ── Talks, workshops and the conference ────────────────── */
export const talks = [
  { from: "International Conference on Envisioning Inclusive Futures", who: "With speakers from the University of Minnesota and Keele University", date: "Mar 2025", href: news("envisioning-inclusive-futures") },
  { from: "AI and Education: Preserving Human Agency in a World of Automation", who: "National webinar with CRC Chhatarpur", date: "Jan 2025", href: news("national-level-webinar") },
  { from: "Strategic Question Design, using Bloom’s Taxonomy", who: "Dr. Amit Ahuja, Guru Gobind Singh Indraprastha University", date: "Oct 2024", href: news("strategic-question-design") },
  { from: "Universal Design for Learning", who: "Christopher Johnstone, University of Minnesota", date: "Jan 2024", href: news("expert-talk-on-universal-design-for-learning") },
  { from: "Writing Systematic Literature Review and Meta Analytics", who: "Dr. Jaspreet Kaur, VIPS", date: "Nov 2023", href: news("writing-systematic-literature-review-and-meta-analytics") },
];
/**
 * The whole university, not this school. From sgtuniversity.ac.in, read 29 Dec 2026: the
 * home page (programmes, publications), /about/library.html and /research/introduction.html.
 */
export const university = [
  { icon: "programmes", n: "200+", label: "programmes" },
  { icon: "publications", n: "10,000+", label: "research publications" },
  { icon: "books", n: "95,250+", label: "library books" },
  { icon: "patents", n: "934", label: "published patents" },
];

/** News with a photograph of its own. */
export const stories = [
  { photo: pic("conference"), alt: "Delegates of the conference standing together in the auditorium", date: "3 March 2025", title: "International Conference on Envisioning Inclusive Futures", href: news("envisioning-inclusive-futures") },
  { photo: pic("news/question-design"), alt: "Three people on a stage, one of them receiving a framed memento from the School of Education", date: "4 October 2024", title: "Strategic Question Design, using Bloom’s Taxonomy", href: news("strategic-question-design") },
  { photo: pic("news/sparsh-centre"), alt: "Guests cutting a pink ribbon at the door of the new centre", date: "9 September 2024", title: "SPARSH Centre and library open in Makrola", href: news("inaugration-sparsh-centre-and-library-report") },
];

/** The school's news page, most recent first. */
export const notices = [
  { date: "16 Sept 2025", title: "Hindi Diwas", href: news("hindi-diwas") },
  { date: "10 Sept 2025", title: "Empowering Excellence: Mastering the Art of Transformational Teaching", href: news("empowering-excellence") },
  { date: "5 Sept 2025", title: "Bond Beyond Books: indoor games with teachers and students", href: news("bond-beyond-books") },
  { date: "2 June 2025", title: "Alumni Spotlight: Success Stories", href: news("alumni-spotlight-success-stories") },
  { date: "26 March 2025", title: "Community-Based Rehabilitation Programme in Sadhrana", href: news("cbr-programme-in-sadhrana") },
];

/* ── People ────────────────────────────────────────────────────────── */
export const dean = {
  name: "Dr. Neha Sharma",
  role: "Officiating Dean, Faculty of Education",
  photo: pic("dean"),
  /** From the dean's message, word for word. */
  quote: "Our goal is to prepare educators who are not only competent professionals but also compassionate contributors to society.",
  message: [
    "We strongly believe that education goes beyond textbooks. Our curriculum encourages critical thinking, inclusivity, and the use of technology in meaningful ways. Through experiential learning, community engagement, and reflective practices, we strive to create opportunities for you to connect knowledge with real-life experiences.",
    "We consciously integrate Indian Knowledge Systems (IKS) with emerging developments such as Artificial Intelligence, ensuring that our teacher trainees are grounded in values while being equipped with modern skills.",
  ],
  href: "/education/meet-the-dean",
};
export const advisers = [
  { name: "Dr. Anupama Ahuja", role: "Professor and Head of Learning Disability", at: "NCERT, New Delhi" },
  { name: "Dr. Amitav Mishra", role: "Professor, School of Education", at: "Indira Gandhi National Open University" },
  { name: "Dr. Christopher Johnston", role: "Associate Professor in Education", at: "University of Minnesota, USA" },
  { name: "Prof. Intakhab Alam Khan", role: "Professor of Education", at: "King Abdulaziz University, Jeddah" },
  { name: "Ms. V.R.P. Sheilaja Rao", role: "Retd. Head, Special Education", at: "NIEPID, Secunderabad" },
  { name: "Dr. Dinesh Kumar", role: "Principal", at: "DIET, R.K. Puram, New Delhi" },
  { name: "Mr. Vijay Kumar", role: "Director", at: "Khushboo Welfare Society, Gurugram" },
];
/** A profile keeps its address from the live site, title included: /professors/dr-sandeep-kumar. */
const profile = (slug: string, name: string) => `/education/professors/${name.match(/^(Dr|Ms|Mr)\. /)?.[1].toLowerCase().concat("-") ?? ""}${slug}`;
const person = (slug: string, name: string, role: string, href = profile(slug, name)) => ({ slug, name, role, href, photo: pic(`faculty/${slug}`) });
export const faculty = [
  person("neha-sharma", "Dr. Neha Sharma", "Officiating Dean, Associate Professor", "/education/meet-the-dean"),
  person("sandeep-kumar", "Dr. Sandeep Kumar", "Associate Dean, Associate Professor"),
  person("manita-devi", "Dr. Manita Devi", "Head of Department, Associate Professor"),
  person("ravinder-saini", "Dr. Ravinder Saini", "Head, Special Education, Assistant Professor"),
  person("madhavi-sharma", "Dr. Madhavi Sharma", "Professor"),
  person("poonam-talwar", "Dr. Poonam Talwar", "Head of Udaan, Assistant Professor"),
  person("chandan-kumar-dubey", "Dr. Chandan Kumar Dubey", "Assistant Professor"),
  person("parveen-kumar-jat", "Dr. Parveen Kumar Jat", "Assistant Professor"),
  person("awadhesh-yadav", "Awadhesh Yadav", "Assistant Professor"),
  person("priyanka-yadav", "Ms. Priyanka Yadav", "Assistant Professor"),
  person("shravan-kumar", "Mr. Shravan Kumar", "Assistant Professor"),
  person("abhra-mukhopadhyay", "Mr. Abhra Mukhopadhyay", "Assistant Professor"),
];

/* ── After ─────────────────────────────────────────────────────────── */
export const face = (slug: string) => pic(`alumni/${slug}`);
/** Graduates by where they work, from the star alumni page. */
export const graduates = [
  { field: "In government service", people: [
    { face: "ashish", name: "Ashish", role: "Special educator", at: "Department of Education, Chandigarh" },
    { face: "priya", name: "Priya", role: "Special educator", at: "Department of Education, Chandigarh" },
    { face: "bharti-dhayiya", name: "Bharti Dhayiya", role: "Special educator", at: "Department of Education, Delhi" },
  ] },
  { field: "In schools", people: [
    { face: "pooja-yadav", name: "Pooja Yadav", role: "Geography teacher", at: "Kasiga School, Dehradun" },
    { face: "ritu-sapra", name: "Ritu Sapra", role: "Trained graduate teacher", at: "Our Lady of Fatima, Gurugram" },
    { face: "neha-talhan", name: "Neha Talhan", role: "Trained graduate teacher", at: "Sachdeva Global School, Dwarka" },
    { face: "reveena", name: "Reveena", role: "Special educator", at: "BVM Public School, Delhi" },
    { face: "varsha-kumari", name: "Varsha Kumari", role: "Special educator", at: "Nupal CDC, Model Town" },
    { face: "kapil", name: "Kapil", role: "Special educator", at: "Udaan, SGT University" },
  ] },
  { field: "In higher education and research", people: [
    { face: "yogita-solanki", name: "Yogita Solanki", role: "Junior Project Fellow", at: "NCERT, Delhi" },
    { face: "tarun-pataanjli", name: "Tarun Pataanjli", role: "Lecturer", at: "Ashtavakra Institute of Rehabilitation Sciences and Research" },
  ] },
];
export const voices = [
  { quote: "My experience at SGT was full of learning. It gave me an opportunity to meet different kinds of people from around India and learn many things from them.", name: "Komal", after: "Master’s in Education" },
  { quote: "SGT University is much beyond just an “Institution.” It actually denotes a “Culture” of excellence and empowerment.", name: "Naresh", after: "B.Ed. Special Education (Hearing Impairment)" },
];
export const roles = ["School teacher", "Special educator", "Academic coordinator", "Curriculum developer", "Education officer", "Teacher trainer", "School administrator", "Inclusive education coordinator", "Researcher"];
/** "Our Top Recruiters/MoUs, For Education" on the school's own page. */
export const partners = [
  { src: pic("marks/khushboo"), name: "Khushboo Welfare Society" },
  { src: pic("marks/gems-international-school"), name: "GEMS International School, Gurugram" },
  { src: pic("marks/delhi-special-school"), name: "Sampoorn Delhi Special School" },
  { src: pic("marks/aicb"), name: "AICB" },
  { src: pic("marks/haryana-welfare"), name: "Haryana Welfare Society for Persons with Speech and Hearing Impairment" },
  { src: pic("marks/renu-vidya-mandir"), name: "Renu Vidya Mandir, Sonipat" },
  { src: pic("marks/scr-public-school"), name: "SCR Public School" },
];

/* ── Student life ──────────────────────────────────────────────────── */
export const life = [
  { src: pic("life/river"), alt: "Students laughing on a raft at the edge of a river in the hills", text: "Educational trip to Himachal, April 2024" },
  { src: pic("life/library"), alt: "Students reading and choosing books in the library", text: "In the library" },
  { src: pic("life/carrom"), alt: "Teachers and students playing carrom around a board", text: "Carrom at Bond Beyond Books, September 2025" },
  { src: pic("life/athletics"), alt: "Three medallists on a winners’ podium on the campus field, with teachers either side", text: "Special athletic meet with Special Olympics Bharat, Haryana, December 2023" },
  { src: pic("life/chess"), alt: "A teacher and a student playing chess", text: "Teachers against students, Bond Beyond Books, September 2025" },
  { src: pic("life/millet"), alt: "Students with red scarves in front of the Millet Mela banner at Gandhi Darshan", text: "Street theatre at the Millet Mela, Rajghat, New Delhi, December 2023" },
];

/* ── Admissions ────────────────────────────────────────────────────── */
export const faqs = [
  { q: "Is there an entrance exam?", a: "B.Ed. admission is on merit, based on your qualifying marks. For the four-year ITEP degrees you need at least 50% in Class 12, and an entrance exam may apply under NCTE or government rules." },
  { q: "What will it cost?", a: "B.Ed., M.Ed. and special education degrees are ₹50,000 a semester. ITEP degrees are ₹1,00,000 a year and a Ph.D. is ₹75,000 a semester, as listed on each programme’s page." },
  { q: "Are there scholarships?", a: "Yes, up to 100% on merit. Depending on the programme, they consider your marks, your CUET or NCET percentile, or your record in sport." },
  { q: "When do I first stand in front of a class?", a: "ITEP students intern in schools in their third and fourth years. The B.Ed. in special education ends with a compulsory internship." },
  { q: "Do I need to know sign language already?", a: "No. The hearing impairment degree teaches Indian Sign Language from the beginning, over several semesters." },
  { q: "Are the degrees recognised?", a: "Yes. Programmes are recognised by the National Council for Teacher Education and the Rehabilitation Council of India." },
];
