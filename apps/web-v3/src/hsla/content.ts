/**
 * What the School of Humanities, Social Sciences & Liberal Arts publishes about itself, for its home page
 * (pages/hsla.astro) and its inner pages. From sgtuniversity.ac.in/hsla, read 29 to 31 Dec 2026.
 */
import type { ImageMetadata } from "astro";
import { impact, live } from "@/data/site";
import { rankings } from "@/data/admission-open";
import { here } from "./pages";
import heroPhoto from "@/media/hsla/hero/english-student.jpg";
import deanPhoto from "@/media/hsla/faculty/shammi-nagpal.jpg";
import vifPhoto from "@/media/hsla/mou/vif-signing.jpg";
import lawnPhoto from "@/media/hsla/campus/lawn-reading.jpg";

type Img = { default: ImageMetadata };
const glob = (files: Record<string, Img>) => (name: string) => {
  const hit = Object.entries(files).find(([path]) => path.endsWith(`/${name}`));
  if (!hit) throw new Error(`hsla: missing image ${name}`);
  return hit[1].default;
};
export const facultyPhoto = glob(import.meta.glob<Img>("../media/hsla/faculty/*", { eager: true }));
export const alumPhoto = glob(import.meta.glob<Img>("../media/hsla/alumni/*", { eager: true }));
export const eventPhoto = glob(import.meta.glob<Img>("../media/hsla/events/*", { eager: true }));
export const progPhoto = glob(import.meta.glob<Img>("../media/hsla/programmes/*", { eager: true }));
export const lifePhoto = glob(import.meta.glob<Img>("../media/hsla/life/*", { eager: true }));
export const mark = glob(import.meta.glob<Img>("../media/hsla/{marks,partners,recruiters}/*", { eager: true }));

/* The eight books on the wheel, in the order they come round. The first faces the reader, the last is above it, the second below. */
export const shelf = [
  { subject: "History", from: "Herodotus, The Histories", cloth: "#7d2036", photo: progPhoto("history.jpg"), text: "These are the researches of Herodotus of Halicarnassus, which he publishes, in the hope of thereby preserving from decay the remembrance of what men have done…" },
  { subject: "Sociology", from: "W. E. B. Du Bois, The Souls of Black Folk, 1903", cloth: "#1f5f57", photo: progPhoto("sociology.jpg"), text: "The problem of the Twentieth Century is the problem of the color line." },
  { subject: "English", from: "William Shakespeare, Sonnet 18", cloth: "#223f97", photo: heroPhoto, text: "Shall I compare thee to a summer’s day? Thou art more lovely and more temperate: Rough winds do shake the darling buds of May," },
  { subject: "International Relations", from: "Charter of the United Nations, 1945", cloth: "#8a5a1c", photo: progPhoto("international-relations.jpg"), text: "We the peoples of the United Nations determined to save succeeding generations from the scourge of war, which twice in our lifetime has brought untold sorrow to mankind…" },
  { subject: "Economics", from: "Adam Smith, The Wealth of Nations, 1776", cloth: "#4a2458", photo: progPhoto("economics.jpg"), text: "It is not from the benevolence of the butcher, the brewer, or the baker, that we expect our dinner, but from their regard to their own interest." },
  { subject: "South Asian Studies", from: "Rabindranath Tagore, Gitanjali, 1912", cloth: "#7d2036", photo: eventPhoto("india-israel2.jpg"), text: "Where the mind is without fear and the head is held high; where knowledge is free; where the world has not been broken up into fragments by narrow domestic walls…" },
  { subject: "Public Policy", from: "Kautilya, Arthashastra, tr. R. Shamasastry, 1915", cloth: "#1f5f57", photo: eventPhoto("one-nation-b.jpg"), text: "In the happiness of his subjects lies his happiness; in their welfare his welfare." },
  { subject: "Political Science", from: "Preamble to the Constitution of India", cloth: "#223f97", photo: progPhoto("political-science.jpg"), text: "We, the people of India, having solemnly resolved to constitute India into a sovereign socialist secular democratic republic and to secure to all its citizens: Justice…" },
];
/*
 * Programmes, from sgtuniversity.ac.in/hsla/programmes/ and each programme's
 * page (Key Information, Eligibility, Fees and Subjects), word for word.
 */
export type Prog = { call: string; name: string; duration: string; fee: string; feeNote?: string; eligibility: string; covers: string[]; page: string };
export const drawers: { id: string; label: string; range: string; cards: Prog[] }[] = [
  {
    id: "ug", label: "Undergraduate", range: "B.A. (Hons.)",
    cards: [
      {
        call: "BA · ENG", name: "Bachelor of Arts (Hons./ Hons. with Research) English", duration: "6 / 8 Semesters", fee: "₹50,000 per semester",
        // the page's FAQ says 55% and INR 80,000 per year; its Eligibility and Fees sections say 50% and ₹50,000 per semester (used here)
        eligibility: "10+2 from a recognized board, 50% aggregate, English as one of the main subjects",
        covers: ["British Literature", "Literary Theory", "Creative Writing", "Postcolonial Literature", "Research Methodology"],
        page: "programmes/ba-hons-in-english",
      },
      {
        call: "BA · POL", name: "Bachelor of Arts (Hons./Hons. with Research) in Political Science", duration: "3 Years / 6 Semesters", fee: "₹50,000 per semester",
        eligibility: "10+2 from a recognized board, 50% aggregate, English as one of the main subjects",
        covers: ["Indian Political Thought and Theory", "Comparative Politics", "Public Policy and Governance", "Political Journalism", "Political Behaviour and Political Psychology"],
        page: "programmes/ba-hons-in-political-science",
      },
      {
        call: "BA · IR", name: "Bachelor of Arts (Hons./Hons. with Research) in International Relations", duration: "3 Years / 6 Semesters", fee: "₹50,000 per semester",
        eligibility: "10+2 from a recognized board, 50% aggregate, English as one of the main subjects",
        covers: ["National Security", "Human Rights", "Cyber Warfare", "AI in Security", "Foreign Policy"],
        page: "programmes/ba-hons-in-international-relations",
      },
      {
        call: "BA · ECO", name: "Bachelor of Arts (Hons./Hons. with Research) in Economics", duration: "3 Years / 6 Semesters", fee: "₹50,000 per semester",
        eligibility: "10+2 from a recognized board, 50% aggregate, English as one of the main subjects",
        covers: ["Microeconomic Theory and Practice", "Macroeconomic Theory and Policy", "Indian Economy and Development", "International Economics & Trade", "SPSS, Data Analysis, STATA"],
        page: "programmes/ba-hons-in-economics",
      },
      {
        call: "BA · SOC", name: "Bachelor of Arts (Hons./Hons. with Research) in Sociology", duration: "3 Years / 6 Semesters", fee: "₹50,000 per semester",
        eligibility: "10+2 from a recognized board, 50% aggregate, English",
        covers: ["Digital Society", "Gender Studies", "Globalization", "Inequality", "Urbanization"],
        page: "programmes/ba-hons-in-sociology",
      },
      {
        call: "BA · HIS", name: "Bachelor of Art (Hons./Hons. with Research) in History", duration: "3 Years / 6 Semesters", fee: "₹50,000 per semester",
        eligibility: "10+2 from a recognized board, 50% aggregate, English",
        covers: ["Ancient Indian Civilizations", "World Civilizations", "The British Raj and Indian Experience", "Freedom Struggles in India and the Global South", "Modern India and South Asia"],
        page: "programmes/ba-hons-in-history",
      },
    ],
  },
  {
    id: "pg", label: "Postgraduate", range: "M.A. · M.P.P.",
    cards: [
      {
        call: "MA · ENG", name: "Master of Arts in English", duration: "2 Years / 4 Semesters", fee: "₹50,000 per semester", feeNote: "INR 1,00,000 per annum",
        eligibility: "Bachelor’s degree in any discipline with at least 50% marks",
        covers: ["Core Literature Courses", "Critical Theory", "Research Methodologies", "Electives: creative writing, digital humanities, comparative literature"],
        page: "programmes/master-in-english",
      },
      {
        call: "MA · PP", name: "Master of Public Policy", duration: "2 Years / 4 Semesters (3+2) · 1 Year (4+1 integrated)", fee: "₹50,000 per semester", feeNote: "INR 1,00,000 per annum",
        eligibility: "Bachelor’s degree in any discipline with at least 50% marks, in the format of either 3+2 or 4+1",
        covers: ["Public policy, governance and research", "Policy analysis and quantitative methods", "Case studies and fieldwork"],
        page: "programmes/master-in-public-policy",
      },
      {
        call: "MA · SAS", name: "Master of Arts in South Asian Studies: The Idea of South Asia", duration: "1 Year / 2 Semesters · 2 Years / 4 Semesters", fee: "₹3,50,000 per annum (1 year)", feeNote: "₹6,00,000 per annum (2 years)",
        eligibility: "Bachelor's degree in any discipline, 60% aggregate; selection by interview",
        covers: ["History, culture, politics and economy", "Political Economy, Public Policy, Cultural Policy, Development Studies", "Offered jointly with the Advanced Study Institute of Asia (ASIA)"],
        page: "programmes/ma-in-south-asian-studies",
      },
    ],
  },
  {
    id: "phd", label: "Research", range: "Ph.D.",
    cards: [
      {
        call: "PHD · ENG", name: "Ph.D. (English)", duration: "As per UGC norms", fee: "₹1,50,000 per year",
        eligibility: "Postgraduate in English with 55% marks",
        covers: ["Literary Theory", "Translation Studies", "Indian Literature", "Gender Studies", "Linguistics"],
        page: "programmes/phd-in-english",
      },
    ],
  },
  {
    id: "cert", label: "Certificate", range: "Online",
    cards: [
      {
        call: "CERT · PSE", name: "Certificate Course - Polling the Elections: Foundations of Psephology", duration: "4 months, including a 1-month internship/field engagement", fee: "₹30,000",
        eligibility: "Final-year undergraduates and graduates in humanities, social sciences, media, law, public policy or related fields; professionals",
        covers: ["Voting behaviour", "Polling methods", "Survey design and sampling", "Election forecasting in the Indian context"],
        page: "programmes/certificate-course-polling-the-elections",
      },
    ],
  },
];
/* What each programme leads to (its page's Career Pathway) and its Programme Structure PDF, where one is online; the name on its book on the wheel; its photograph. */
const more: Record<string, { short: string; photo: ImageMetadata; alt: string; careers: string[]; structure?: string }> = {
  "BA · ENG": { short: "B.A. English", photo: heroPhoto, alt: "A student of the Department of English and Humanities holding a notebook", careers: ["Writer", "Editor", "Journalist", "Teacher", "Publisher"] },
  "BA · POL": { short: "B.A. Political Science", photo: progPhoto("political-science.jpg"), alt: "A student raising her hand in a full classroom", careers: ["Civil Services", "Political Analyst", "Public Policy Expert", "Political Journalist"], structure: live("/hsla/docs/political-science-programme-structure.pdf") },
  "BA · IR": { short: "B.A. International Relations", photo: progPhoto("international-relations.jpg"), alt: "Four students at a table with their laptops", careers: ["Diplomacy", "Defence", "Intelligence", "Global policy"], structure: live("/hsla/docs/international-relations-programme-structure.pdf") },
  "BA · ECO": { short: "B.A. Economics", photo: progPhoto("economics.jpg"), alt: "Students writing at a long table as a teacher speaks", careers: ["Economic Analyst", "Reserve Bank of India", "Banking and Financial Institutions", "Consultancy"], structure: live("/assets/docs/faculty/hsla/program-structure/FHSL%20-%20BAeco.pdf") },
  "BA · SOC": { short: "B.A. Sociology", photo: progPhoto("sociology.jpg"), alt: "Six students sharing a laptop on the campus steps", careers: ["Social Worker", "Policy Analyst", "Human Rights Advocate"], structure: live("/hsla/docs/sociology-programme-structure.pdf") },
  "BA · HIS": { short: "B.A. History", photo: progPhoto("history.jpg"), alt: "Two students in conversation in a classroom", careers: ["Civil Services", "Museums and Archives", "Heritage & Tourism", "Media"], structure: live("/hsla/docs/ba-history-programe-structure.pdf") },
  "MA · ENG": { short: "M.A. English", photo: progPhoto("classroom.jpg"), alt: "A teacher at the front of a class, a page of text on the screen", careers: ["Academic researcher or professor", "Editor", "Content Writer", "Journalist"] },
  "MA · PP": { short: "Public Policy", photo: eventPhoto("one-nation-b.jpg"), alt: "A student at the microphone on the Government bench of a debate", careers: ["Policy Analyst", "Research Officer", "Political Consulting", "Development Consultant"] },
  "MA · SAS": { short: "South Asian Studies", photo: eventPhoto("india-israel2.jpg"), alt: "Five speakers on a seminar panel", careers: ["Policy institutions and governance", "Museums, archives and heritage", "Media and publishing", "Think tanks"], structure: live("/assets/docs/faculty/hsla/program-structure/program-structure-south-asian.pdf") },
  "PHD · ENG": { short: "Ph.D. English", photo: lifePhoto("library-reading.jpg"), alt: "Students reading in the university library", careers: ["University Professor", "Literary Critic", "Author or Translator", "Think Tank Fellow"] },
  "CERT · PSE": { short: "Psephology", photo: progPhoto("students-steps.jpg"), alt: "A group of students gathered round a laptop", careers: ["Political Consulting & Campaign Strategy", "Survey Research & Polling Agencies", "Data Analytics"] },
};
export const programmes = drawers.flatMap((d) => d.cards.map((c) => ({ ...c, ...more[c.call], level: d.label })));

/* Faculty, as listed on sgtuniversity.ac.in/hsla/about.html and the centre's own page, with interests from each profile page. */
export type Prof = { slug: string; name: string; sort: string; role: string; interest: string; exp: string; photo?: ImageMetadata; profile?: string };
const prof = (slug: string, name: string, sort: string, role: string, interest: string, exp: string, file: string | null, profile = true): Prof => ({
  slug, name, sort, role, interest, exp, photo: file ? facultyPhoto(file) : undefined, profile: profile ? here(`professors/${slug}`) : undefined,
});
export const departments: { id: string; name: string; people: Prof[] }[] = [
  {
    id: "english", name: "Department of English and Humanities",
    people: [
      prof("dr-girija-suri", "Dr. Girija Suri", "Suri, Girija", "Assistant Professor & HOD", "Postcolonial Literature, Popular Culture", "6.5 years", "girija-suri.jpg"),
      prof("dr-sam-raj-nesamony", "Dr. Sam Raj Nesamony", "Nesamony, Sam Raj", "Professor", "English Language Teaching", "25 years", "sam-raj-nesamony.jpg"),
      prof("dr-shweta-tiwari", "Dr. Shweta Tiwari", "Tiwari, Shweta", "Assistant Professor & Associate Dean", "Folk Studies, Translation Studies", "5 years", "shweta-tiwari.jpg"),
      prof("mr-deepak", "Mr. Deepak", "Deepak", "Assistant Professor", "Victorian Literature; Caste and Aesthetics", "Five semesters at University of Delhi colleges", "deepak.jpg"),
      prof("dr-longjam-loyangamba-meitei", "Dr. Longjam Loyangamba Meitei", "Meitei, Longjam Loyangamba", "Assistant Professor", "Postcolonial literature, comparative literary studies", "4 years", "longjam-loyangamba-meitei.jpg"),
      prof("ms-neha-seotra", "Ms. Neha Seotra", "Seotra, Neha", "Assistant Professor", "Partition Literature", "5.5 years", "neha-seotra.jpg"),
      prof("dr-shivangi-chaturvedi", "Dr. Shivangi Chaturvedi", "Chaturvedi, Shivangi", "Assistant Professor", "Spatial Studies and Urban Literature", "1.5 years", "shivangi-chaturvedi.jpg"),
      prof("mr-abhimanyu-singh", "Mr. Abhimanyu Singh", "Singh, Abhimanyu", "Assistant Professor", "Comparative Literature", "[TO CONFIRM]", "abhimanyu-singh.jpg"),
      prof("dr-palak-arora", "Dr. Palak Arora", "Arora, Palak", "Assistant Professor", "English Literature; Posthumanism", "5 years", "palak-arora.jpg"),
      prof("dr-kanika-godara", "Dr. Kanika Godara", "Godara, Kanika", "Research Track Faculty", "Environmental Humanities", "5 years", "kanika-godara.jpg"),
    ],
  },
  {
    id: "liberal", name: "Department of Liberal Studies and Social Sciences",
    people: [
      prof("dr-tripti-chowdhury", "Dr. Tripti Chowdhury", "Chowdhury, Tripti", "Assistant Professor & HoD", "International Relations, Gender, Race", "4.5 years", "tripti-chowdhury.jpg"),
      prof("dr-nazima-parveen", "Dr. Nazima Parveen", "Parveen, Nazima", "Associate Professor", "Modern Indian history, Contemporary India, Public policy", "15 years", "nazima-parveen.jpg"),
      prof("dr-twinkal-dogra", "Dr. Twinkal Dogra", "Dogra, Twinkal", "Assistant Professor", "Public Administration; Gender and Governance", "5 years", "twinkal-dogra.jpg"),
      prof("dr-deepika-chahal", "Dr. Deepika Chahal", "Chahal, Deepika", "Assistant Professor", "Microeconomics; Employment and Unemployment", "6 months", "deepika-chahal.jpg"),
    ],
  },
  {
    id: "cfl", name: "Centre for Foreign Languages",
    people: [
      // listed on the CFL page; her profile and photo links on the live site return 404
      prof("ms-bhawna-tomar", "Ms. Bhawna Tomar", "Tomar, Bhawna", "Head, Centre for Foreign Languages | German Language Expert", "German", "[TO CONFIRM]", null, false),
      prof("mansi-arora-tandon", "Ms. Mansi Arora Tandon", "Tandon, Mansi Arora", "French Language Expert and Soft Skills Trainer", "Communication skills; Soft Skills and Behavioural Analysis", "7 years", "mansi-arora-tandon.jpg"),
    ],
  },
];
/* The about page also lists Dr. Girija Suri under the language centre; the centre's own page names Ms. Bhawna Tomar as its head (used here). */
export const faculty = departments.flatMap((d) => d.people.map((p) => ({ ...p, dept: d.name })));

/* The departments, from their own pages. */
export const depts = [
  {
    short: "English and Humanities", ...departments[0], photo: progPhoto("students-lawn.jpg"), alt: "Four students reading together on the lawn", page: "departments/english",
    does: "From Shakespearean classics to postcolonial narratives, students engage in cultural discourse, literary exploration and critical inquiry.",
    points: ["Writing workshops, cultural events and literary fests", "Research in linguistics, cultural studies and media analysis", "B.A., M.A. and Ph.D. in English"],
  },
  {
    short: "Liberal Studies and Social Sciences", ...departments[1], photo: eventPhoto("public-lecture.jpg"), alt: "Faculty and students after a public lecture of the department", page: "departments/liberal-studies-and-social-studies",
    does: "The knowledge and tools to tackle the complex social problems of our time and contribute meaningfully to building a better future.",
    points: ["Perspectives from several social science disciplines", "Real-world case studies and experiential learning", "B.A. in Political Science, International Relations, Economics, Sociology and History"],
  },
  {
    short: "Foreign Languages", ...departments[2], photo: lifePhoto("computer-session.jpg"), alt: "Students working at a computer together", page: "centre-for-foreign-languages",
    does: "German and French as multidisciplinary courses for undergraduate students, at 3 credits a semester.",
    points: ["German", "French", "Announced for 2026 onwards: certificates and diplomas in German, French, Spanish, Japanese, Mandarin and Korean"],
  },
];

/* ── Recognition. All four are the university's: the school publishes none of its own ── */
const equality = impact.sdgs.find((g) => g.sdg === 5)!, iirf = rankings.find((r) => r.body.startsWith("IIRF"))!;
export const honours = [
  { value: "A+", what: "Accreditation grade", by: "NAAC", whose: "SGT University" },
  { value: equality.rank.replace("-", "–"), what: `In the world for ${equality.name}`, by: "THE Impact Rankings 2026", whose: "SGT University" },
  { value: "Diamond", what: "Indian University Rating", by: "QS I-GAUGE", whose: "SGT University" },
  { value: iirf.value, what: "In the national ranking", by: "IIRF University Ranking", whose: "SGT University" },
];
/*
 * Recruiters: the logos on the HSLA pages are borrowed from Behavioural Sciences
 * (hospitals and mental-health bodies), so these are the University's placement
 * recruiters (CRC section of sgtuniversity.ac.in), kept to consulting, corporate
 * and communication employers.
 */
export const recruiters = [["amazon.svg", "Amazon"], ["ibm.webp", "IBM"], ["deloitte.webp", "Deloitte"], ["accenture.webp", "Accenture"], ["tcs.webp", "Tata Consultancy Services"], ["wipro.svg", "Wipro"], ["tech-mahindra.webp", "Tech Mahindra"], ["dlf.webp", "DLF"]];
/* News and events, from the school's News & Events pages, with two photographs of student life between them. */
/* `whole`: a group standing right up to the edges, so nothing is trimmed */
export type Shot = { whole?: boolean; src: ImageMetadata; title: string; alt: string; date?: string; text?: string; page?: string };
export const gallery: Shot[] = [
  { src: eventPhoto("one-nation-b.jpg"), title: "Debate: “One Nation, One Election”", date: "16 April 2025", alt: "A student speaks into the microphone from the Government bench", page: "events/debate-one-nation-one-election", text: "A university-level debate in Asian Parliamentary format, held with Mannthan: The MUN and Debate Club. Ten teams from across the university took part." },
  { src: progPhoto("students-lawn.jpg"), title: "Reading on the lawn", alt: "Four students with a book and a laptop on the campus lawn" },
  { src: eventPhoto("india-israel2.jpg"), title: "“Bridging Horizons” seminar on India and Israel", date: "25 August 2025", alt: "Five speakers on the seminar panel", page: "events/seminar-on-bridging-horizons", text: "Held with the Central Coordination Cell and the American Jewish Committee. Mr. Fares Saeb, Deputy Chief of Mission at the Embassy of Israel, gave the keynote address." },
  { src: eventPhoto("lecture-series-c.jpg"), title: "The Distinguished Speaker Series opens", date: "17 April 2025", alt: "Guests lighting the lamp at the first lecture", page: "events/inauguration-of-the-distinguished-speaker-series", text: "The first speaker was Dr. Arvind Gupta, Director of the Vivekananda International Foundation and former Deputy National Security Adviser." },
  { src: lifePhoto("lawn-two-students.jpg"), title: "Between classes", alt: "Two students with books and a laptop on the grass" },
  { whole: true, src: eventPhoto("global-peace.jpg"), title: "Seminar on India’s role in global peace", date: "29 May 2025", alt: "Speakers, faculty and students on stage after the seminar", page: "events/seminar-on-strategizing-indias-role-in-global-peace", text: "The chief guest was Lt. Gen. (Retd.) Satish Dua, former Chief of Integrated Defence Staff." },
  { src: eventPhoto("public-lecture.jpg"), title: "Public lecture on crime documentaries", date: "10 April 2025", alt: "Faculty and students with Dr. Asmita Kundu after her lecture", page: "events/public-lecture", text: "Dr. Asmita Kundu on how crime documentaries shape public perceptions of horror, justice and truth, hosted by the Department of Liberal Studies and Social Sciences." },
  { whole: true, src: vifPhoto, title: "Signing with the Vivekananda International Foundation", alt: "Representatives holding the signed Memorandum of Understanding", text: "The MoU covers seminars, roundtables and a planned Centre of Excellence for Political Leadership on the Gurugram campus." },
  { src: eventPhoto("india-israel.jpg"), title: "Guests and hosts of “Bridging Horizons”", date: "25 August 2025", alt: "Speakers, faculty and students together on stage", page: "events/seminar-on-bridging-horizons", text: "Among the panel were Ambassador Sanjay Bhattacharya, Ambassador Y.K. Sinha and Lt Gen Dushyant Singh (Retd.), Director General, CLAWS." },
];

/* The learning journey, from the programme pages, the department pages, the MoUs and the placements page. */
export const journey: { title: string; photo: ImageMetadata; alt: string; points: string[]; page?: string; link?: string }[] = [
  { title: "Core texts and theory", photo: progPhoto("classroom.jpg"), alt: "A teacher explaining a text on the screen to a class", points: ["Literary theory, political thought, economic theory", "World civilizations, social institutions, foreign policy"] },
  { title: "Discussion in class", photo: progPhoto("history.jpg"), alt: "Two students in conversation in class", points: ["Students take part in discussion and engage critically with texts", "Electives from neighbouring disciplines"] },
  { title: "Languages and data skills", photo: lifePhoto("computer-session.jpg"), alt: "Students working at a computer together", points: ["German and French, 3 credits a semester", "SPSS, STATA and data analysis in B.A. Economics"], page: "centre-for-foreign-languages", link: "Centre for Foreign Languages" },
  { title: "On the debate floor", photo: eventPhoto("one-nation-b.jpg"), alt: "A student speaking from the Government bench", points: ["Asian Parliamentary debates with Mannthan: The MUN and Debate Club", "Model United Nations through The Diplomatic Club"], page: "events/debate-one-nation-one-election", link: "The debate" },
  { title: "Speakers from public life", photo: eventPhoto("india-israel2.jpg"), alt: "A panel of speakers at a seminar", points: ["Diplomats, defence leaders and policy makers on campus", "The Distinguished Speaker Series"], page: "events", link: "News and events" },
  { title: "Library and research", photo: lifePhoto("library-reading.jpg"), alt: "Students reading in the university library", points: ["Library, digital journals and dedicated research spaces for Ph.D. scholars", "An optional fourth year for Honours with Research"] },
  { title: "Fieldwork and internships", photo: lifePhoto("rajbala-visit.jpg"), alt: "Student Simarjeet with Satish Kaushik, Founder and President of the Rajbala Foundation", points: ["Internships through the school’s MoU partners", "Archives, museums and field visits in B.A. History"], page: "placements", link: "Industry integration" },
  { title: "Into work", photo: lifePhoto("steps-reading.jpg"), alt: "Four students reading on the steps outside a university building", points: ["Career counselling and placement assistance", "Graduates in teaching, content, counselling, admissions and AI training"], page: "placements", link: "Placements and training" },
];

/* MoU partners, with what each agreement covers, from the MoU section of the school's home page. */
export const mous = [
  { file: "vif.png", name: "Vivekananda International Foundation", points: ["Better understanding of the foreign, economic and security policies of South Asian countries and their cultures", "Bilateral seminars, symposiums, roundtables, briefings and panel discussions", "A “Centre of Excellence for Political Leadership” on the Gurugram campus"] },
  { file: "diplomatic-club.png", name: "The Diplomatic Club", points: ["Internship opportunities for practical exposure", "Students’ participation in the Model United Nations (MUN)", "Workshops on diplomatic skills, public speaking and conflict resolution", "Educational trips to embassies and diplomatic missions"] },
  { file: "jkcpj.png", name: "Jammu & Kashmir Centre of Peace and Justice", points: ["Academic collaboration, skill development, community outreach and research", "Hands-on experience through internships", "Collaboration in emerging fields such as Artificial Intelligence (AI)"] },
  { file: "rajbala-foundation.png", name: "Rajbala Foundation", points: ["Joint research, development projects, seed grants and student dissertations", "Live psychological counselling programmes on Community Radio in Gurugram", "Small community libraries around SGT University"] },
];

/* Alumni, from sgtuniversity.ac.in/hsla/placements.html, and the testimonials on the school's home page, word for word. */
export const alumni = [
  ["surbhi.jpg", "Ms. Surbhi", "Teacher", "Mar Ivanios School (MIS), Gurugram", "2024"],
  ["shruti-thakur.jpg", "Ms. Shruti Thakur", "Associate – LLM Post Training", "Ethara AU (Green Rider Technology LLP), Gurugram", "2024"],
  ["riya-garg.jpg", "Ms. Riya Garg", "Career Counsellor", "UNIVO Pvt. Ltd. (Amity University Online)", "2022"],
  ["ishita.jpg", "Ms. Ishita", "Teacher", "Green Valley International School, Najafgarh, Delhi", "2022"],
  ["shreya-bajaj.jpg", "Ms. Shreya Bajaj", "Content Writer", "RAD Digitals, Gurugram", "2021"],
  ["pravgunn-kaur.jpg", "Ms. Pravgunn Kaur", "PRT Teacher", "Central Academy International School, Dwarka", "2021"],
  ["pranjal-sapra.jpg", "Ms. Pranjal Sapra", "Education Content Expert", "Collegedunia.com, Gurugram", "2020"],
  ["radhika-dhingra.jpg", "Ms. Radhika Dhingra", "Admission Officer", "CECOS College, Bradford Campus, London", "2019"],
  ["priya-pal.jpg", "Ms. Priya Pal", "Sales Manager", "Anhui Hanhai New Material Corp, Bangalore", "2019"],
  ["aditi-sharma.jpg", "Ms. Aditi Sharma", "Marketing Executive", "Convergence IT Services", "2019"],
].map(([file, name, role, org, batch]) => ({ photo: alumPhoto(file), name, role, org, batch }));
export const notes = [
  // the home page spells the firm "Abhui Hanhai New Material Corp, Bangalores"; the placements page "Anhui Hanhai ... Bangalore" (used)
  { file: "priya-pal.jpg", quote: "The practical training and mentorship at SGT shaped my approach to sales and leadership.", name: "Priya Pal", org: "Sales Manager, Anhui Hanhai New Material Corp, Bangalore" },
  { file: "pranjal-sapra.jpg", quote: "Looking back on my experience at SGT University, one word comes to mind: excellent. I found the lessons enjoyable, which led to quick success in my work after graduation.", name: "Pranjal Sapra", org: "Education Content Expert, Collegedunia.com, Gurugram" },
  { file: "shreya-bajaj.jpg", quote: "SGT University nurtured my creativity and helped me turn it into a full-time career", name: "Shreya Bajaj", org: "Content Writer, RAD Digitals, Gurugram" },
  { file: "radhika-dhingra.jpg", quote: "SGT University gave me the skills and global confidence to grow beyond boundaries", name: "Radhika Dhingra", org: "Admission Officer, CECOS College, Bradford Campus, London" },
].map((n) => ({ ...n, photo: alumPhoto(n.file) }));

/* FAQs from the programme pages, word for word. */
export const faqs = [
  { q: "What is the duration of the B.A. in Political Science program?", a: "The program offers two tracks: a 3-year Bachelor's degree and a 4-year Honours with Research degree, as per the NEP 2020 framework.", from: "B.A. Political Science" },
  { q: "Are internships part of the B.A. in Political Science curriculum?", a: "Yes, internships and fieldwork are integral to the curriculum, especially during the research year, providing hands-on experience and industry exposure.", from: "B.A. Political Science" },
  { q: "What specializations are available in the B.A. (Hons./Hons. with Research) in Sociology?", a: "Students can specialize in diverse areas such as Sociology of Religion, Media and Culture, Crime and Deviance, Gender and Sexuality, Health, and more.", from: "B.A. Sociology" },
  { q: "Does SGT University offer placements or career support?", a: "Yes, SGT University provides career counseling, internships, and placement assistance through its dedicated placement support services.", from: "B.A. English" },
  { q: "What is the eligibility for MA in English at SGT University?", a: "To be eligible for the MA in English program at SGT University, candidates must have completed a bachelor’s degree in any discipline with at least 50% marks (45% for reserved categories).", from: "M.A. English" },
  { q: "What is the eligibility for the M.A. in South Asian Studies: The Idea of South Asia at SGT University?", a: "The programme is open to graduates from diverse disciplines with a minimum of 60% marks, including applicants from non-social science backgrounds who show a clear interest in Indian Studies.", from: "M.A. South Asian Studies" },
  { q: "Can I pursue a PhD part-time or while working?", a: "Yes, the university supports part-time research for eligible candidates who fulfill UGC norms, subject to supervisor availability and departmental approval.", from: "Ph.D. English" },
  { q: "Can the outstation students avail hostel facilities?", a: "Yes, SGT University provides separate hostel facilities for boys and girls, with modern amenities, security, and recreational spaces.", from: "Master of Public Policy" },
];

/* The accreditations the school's own page shows, then the university's others */
export const approvals: [string, string, string?][] = [
  ["naac.webp", "NAAC A+", live("/about/docs/NAAC-certificate.pdf")], ["ugc.svg", "University Grants Commission"], ["government-of-haryana.webp", "Government of Haryana"], ["ncte.svg", "National Council for Teacher Education"],
  ["aiu.webp", "Association of Indian Universities"], ["qs-i-gauge.webp", "QS I-GAUGE Diamond"], ["iirf.webp", "IIRF"], ["iso.webp", "ISO certification"],
];

/* The Dean's message, from the school's home page. */
export const deanQuote = "We believe that the humanities and social sciences are vital for students to understand people, cultures and the world they live in.";
export const deanMessage = [
  "Welcome to the Faculty of Humanities, Social Sciences and Liberal Arts @ SGT University.",
  "Our Faculty is dedicated to develop a community of curious, critical and socially responsible thinkers. We believe that the humanities and social sciences are vital for students to understand people, cultures and the world they live in.",
  "In line with the vision of NEP 2020, we provide an interactive learning environment which fosters creativity, research, collaboration and meaningful community engagement. Our dedicated faculty prepare students to be confident communicators, ethical leaders and lifelong learners.",
  "We invite you to be part of our learning community, where all students are encouraged to grow, learn and make a meaningful difference.",
];

export { heroPhoto, deanPhoto, vifPhoto, lawnPhoto };
