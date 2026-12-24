/**
 * Homepage content for v3. Every figure, name and quote is taken from
 * sgtuniversity.ac.in (via the v2 crawl, Nov-Dec 2026); nothing is invented.
 * Images live in src/media and are imported where they are used.
 */
import { live } from "./site";

/* ── One fee covers everything ─────────────────────────────────────── */
// Core message from Brand Communication: no further fees for cultural
// activities, events, clubs or projects once a student has joined.
export const included = [
  { icon: "music", title: "Cultural activities", tone: "magenta" },
  { icon: "calendar", title: "Events and fests", tone: "gold" },
  { icon: "users", title: "Clubs and societies", tone: "sky" },
  { icon: "flask", title: "Projects", tone: "mint" },
];

// INTERIM: the live site's "Brochure" link has no target yet; this points to
// the list of programmes until Admissions publishes a prospectus PDF.
export const prospectusUrl = live("/list-of-programmes.html");

/* ── Research and innovation (research/introduction, Dec 2026) ─────── */
export const researchFigures = [
  { value: "10,000+", label: "Research publications" },
  { value: "670+", label: "Intellectual property rights" },
  { value: "26", label: "Patents granted" },
  { value: "₹13 Cr+", label: "Research funding" },
  { value: "150+", label: "Industry collaborations" },
  { value: "100+", label: "Start-ups incubated" },
];

/**
 * Featured research stories, text only. The first is the "Research highlight
 * of the week" (INTERIM: an editorial pick; rotate it weekly).
 */
export const researchStories = [
  {
    tag: "Centre of excellence",
    title: "Medical robotics, built with IIT Delhi",
    text: "The Medical Cobotics Centre brings medical robotics and simulation to students and clinicians, with IIT Delhi's I-Hub Foundation.",
    href: live("/research/medical-cobotics-centre"),
    image: "cobotics", // INTERIM: only a small (337 px) photo of the MCC BioCobot Hub exists
    alt: "Visitors being shown the MCC BioCobot Hub at the Medical Cobotics Centre",
  },
  {
    tag: "Industry",
    title: "An MoU with UltraTech Cement for a Centre of Excellence",
    text: "The Faculty of Engineering and UltraTech Cement have signed an agreement to work together on a Centre of Excellence.",
    href: live("/engineering/news-and-events/sgt-university-ultratech-cement-mou-centre-of-excellence"),
    image: "menu/ultratech-mou",
    alt: "SGT University and UltraTech Cement representatives at the MoU signing",
  },
  {
    tag: "Start-ups",
    title: "Womenastic named among India's top six at UNDP Youth Co 2026",
    text: "An alumni start-up was picked among the top six youth-led sustainability start-ups in the UNDP Youth Co National Innovation Challenge.",
    href: live("/life-at-sgt/news-and-events/womenastic-top-6-startup-undp-2026"),
    image: "menu/womenastic",
    alt: "The Womenastic founders",
  },
  {
    tag: "Cosmology",
    title: "Studying dark energy at the CCSP",
    text: "The Centre for Cosmology and Science Popularization is led by Prof. Mohammad Sami, known for his work on dark energy.",
    href: "https://ccsp.sgtuniversity.ac.in/main/",
    image: "science-physics", // general physics photo, not the CCSP itself
    alt: "Students in a physics lab",
  },
  {
    tag: "Students",
    title: "Summer research internships, 2026",
    text: "Hands-on internships in cell culture, analytical techniques and AI and machine learning in bioinformatics.",
    href: live("/research/introduction.html"),
    image: "research-cell-culture",
    alt: "A researcher working in the cell culture lab",
  },
];

/* ── Placements (Corporate Resource Centre) ───────────────────────── */
export const placementsUrl = live("/corporate-resource-center.html");

/* ── International partners (office-of-external-affairs, Nov 2026) ─── */
export const internationalUrl = live("/office-of-external-affairs.html");
// 35+ international tie-ups (Brand Communication, Dec 2026); logos exist for 16 so far.
export const partnerCount = "35+";

export const partnerCountries = ["UK", "Australia", "Malaysia", "Hungary", "Poland", "Lithuania", "Germany", "Israel", "UAE", "Indonesia", "Switzerland", "USA", "Philippines"];

/* ── Voices: alumni, parents, researchers, guests ─────────────────── */
// Alumni quotes are the "Star Alumni" quotes on the live homepage, verbatim.
// INTERIM: parent, researcher and guest voices are placeholders until Brand
// Communication supplies quotes and photographs.
export type Voice = { kind: string; quote?: string; name?: string; role?: string; photo?: string };

export const voices: Voice[] = [
  {
    kind: "Alumna",
    quote: "SGT laid the foundation stone in my career … There are many opportunities for research and innovation. The faculty members are supportive and accessible.",
    name: "Apoorva Mathur",
    role: "Scientist C (Medical)",
  },
  { kind: "Parent" },
  {
    kind: "Alumna",
    quote: "Being a part of SGT University, Gurugram, has truly been a wonderful journey. I received immense support from the entire Psychology Department.",
    name: "Dr. Swati Saxena",
    role: "Associate Professor, GD Goenka University",
    photo: "dr-swati-saxena",
  },
  { kind: "Researcher" },
  {
    kind: "Alumna",
    quote: "The University opened up opportunities to explore and broaden my skills. … The learning environment motivates students to push boundaries.",
    name: "Dr. Divya Tayal",
    role: "Consultant, IQVIA",
  },
  { kind: "Guest of honour" },
  {
    kind: "Alumna",
    quote: "As a student from the first batch, when it was just a dental college, I saw SGT grow bigger & bigger, turning into an educational hub. … I feel privileged to be an SGT alumnus.",
    name: "Dr. Monika Malik Vigarniya",
    role: "Senior Resident",
  },
  { kind: "Parent" },
];

/* ── A word from our guests ──────────────────────────────────────── */
// One section for what the live homepage splits across "Distinguished
// Personalities", "Expert Voices: Industry Leaders at SGT University Campus"
// and "Campus Buzz". Names and designations are from the live homepage (Dec
// 2026); captions paraphrase its bios.
// INTERIM:
//  - Industry experts' cards play their video bites from the live site's
//    expert-voices page (served from sgtuniversity.ac.in); move the files into
//    this site's own media when it launches. A YouTube video works too
//    (`youtubeId`).
//  - Celebrity guests (e.g. Guru Randhawa) are not listed until there is a
//    photo and caption cleared for use.
export type GuestKind = "Guest" | "Industry expert" | "Distinguished personality";
export type Guest = {
  kind: GuestKind;
  name: string;
  role: string;
  field: string;
  caption?: string;
  photo?: string;
  /** A video bite: an MP4 URL (with a poster image), or a YouTube id. */
  video?: string;
  poster?: string;
  youtubeId?: string;
};

const ev = (file: string) => encodeURI(live(`/assets/images/homepage/expert-voice/${file}`));

export const guestsUrl = live("/expert-voices.html");

export const guests: Guest[] = [
  { kind: "Distinguished personality", name: "Prof. Najeeb Jung", role: "Former Lieutenant Governor of Delhi", field: "Public service and education", caption: "Former Lt. Governor of Delhi and former Vice Chancellor of Jamia Millia Islamia.", photo: "najeeb-jung" },
  { kind: "Industry expert", name: "Prof. Unnat P. Pandit", role: "Controller General of Patents, Designs & Trademarks, Government of India", field: "Intellectual property", video: ev("video/Unnat-Pandit-video.mp4"), poster: ev("pr-unnet.png") },
  { kind: "Distinguished personality", name: "Sh. Indu Bhushan", role: "Vice Chairman, Asia", field: "Health policy", caption: "The first CEO of Ayushman Bharat; earlier at the World Bank and the Asian Development Bank.", photo: "indu-bhushan" },
  { kind: "Industry expert", name: "Priyank Kanoongo", role: "Member, National Human Rights Commission", field: "Human rights", video: ev("video/Leaders Conclave 2025 - Shri Priyank Kanoongo.mp4"), poster: ev("prayank-kanoongo.png") },
  { kind: "Distinguished personality", name: "Ms. Sandhya Vasudevan", role: "Member of the Board, Asia", field: "Financial services", caption: "An independent director and financial services executive.", photo: "sandhya-vasudevan" },
  { kind: "Industry expert", name: "Dr. Nachiket Bhatia", role: "Motivational speaker, angel investor and 3x TEDx speaker", field: "Entrepreneurship", video: ev("video/Dr. Nachiket Bhatia.mp4"), poster: ev("dr-nachiket.png") },
  { kind: "Distinguished personality", name: "Sh. Rajat M. Nag", role: "Member of the Board, Asia", field: "Development finance", caption: "Former Managing Director-General of the Asian Development Bank.", photo: "rajat-m-nag" },
  { kind: "Industry expert", name: "Manish Kandpal", role: "Vice Chairman, Northern India, ICMAI", field: "Cost and management accounting", video: ev("video/Manish Kandpal Byte.mp4"), poster: ev("manish-kandpal.png") },
  { kind: "Distinguished personality", name: "Prof. (Dr.) Y.K. Gupta", role: "Advisor, SGT University", field: "Pharmacology", caption: "Pharmacologist and President of AIIMS Kalyani.", photo: "yk-gupta" },
  { kind: "Industry expert", name: "Prof. Saroj Sharma", role: "Professor and Dean, Department of Education, GGSIPU", field: "Education", video: ev("video/Saroj-Sharma-video.mp4"), poster: ev("dr-saroj.png") },
  { kind: "Distinguished personality", name: "Prof. (Dr.) Gulshan Lal Khanna", role: "Advisor, SGT University", field: "Sports science", caption: "Sports scientist and former Project Director of NCSSR.", photo: "gulshan-lal-khanna" },
  { kind: "Industry expert", name: "Dr. Ranjit Kumar Patil", role: "Dean, Faculty of Dental Sciences, King George's Medical University, Lucknow", field: "Dental sciences", video: ev("video/Dr Ranjit Kumar Patil.mp4"), poster: ev("dr-ranjit.png") },
];

/* ── Message of the week ─────────────────────────────────────────── */
// INTERIM: no message yet, so the section plays the campus reel as a
// placeholder. Fill in a visiting leader's short video bite; youtubeId is the
// 11-character id from the YouTube URL.
export const messageOfWeek: { youtubeId?: string; name?: string; role?: string; quote?: string } = {};

/* ── News and events: in the press, and blogs ─────────────────────── */
// From sgtuniversity.ac.in/press-release and /life-at-sgt/blogs (Dec 2026).
// The live pages show outlets only as logos and give no dates, so the outlet
// is named from the link and only the ANI story carries a date (from its URL).
export const pressUrl = live("/press-release.html");
// Outlet logos are the ones the live homepage shows (served from its site).
const pressLogo = (file: string) => live(`/assets/images/homepage/press/${file}`);
export const press: { outlet: string; title: string; href: string; date?: string; lang?: string; logo?: string }[] = [
  { outlet: "BW Education", logo: pressLogo("bw-businessword.webp"), title: "Transforming higher education into a global powerhouse", href: "https://www.bweducation.com/article/transforming-higher-education-into-a-global-powerhouse-599590" },
  { outlet: "ANI", logo: pressLogo("ani-logo-a.webp"), date: "March 2026", title: "SGT University hosts Pharma Anveshan 2026 to mark National Pharmacy Education Day", href: "https://www.aninews.in/news/business/sgt-university-hosts-pharma-anveshan-2026-to-mark-national-pharmacy-education-day20260314143718/" },
  { outlet: "PCQuest", logo: pressLogo("pc-quest.jpg"), title: "FIRST Tech Challenge India 2025-26 wraps with a robotics showdown in Gurugram", href: "https://www.pcquest.com/events/first-tech-challenge-india-202526-robotics-showdown-11219685" },
  { outlet: "Bhaskar Digital", logo: pressLogo("bhaskar-digital.webp"), title: "एसजीटीयू के 194 प्रोजेक्ट में दिखा ज्ञान, रिसर्च व उत्साह का संगम", lang: "hi", href: "https://bhaskardigital.com/sgtus-194-projects-showcase-a-confluence-of/" },
  { outlet: "Daily Excelsior", title: "SGT hosts Union Budget Conclave 2026 with FII", href: "https://www.dailyexcelsior.com/sgt-hosts-union-budget-conclave-2026-in-collaboration-with-fii/" },
];

export const blogsUrl = live("/life-at-sgt/blogs.html");
export const blogs = [
  { title: "Is a private university degree worth it?", text: "Fees against outcomes, with a private-versus-government comparison and a checklist for parents.", href: live("/life-at-sgt/blogs/is-private-university-degree-worth-it.html") },
  { title: "The future of higher education: technology and human empathy", text: "How universities can balance AI and digital tools with mentorship and wellbeing.", href: live("/life-at-sgt/blogs/future-of-higher-education-technology-and-human-empathy.html") },
  { title: "Hostel or day scholar: cost, benefits and wellbeing", text: "Living on campus or at home, compared on cost, independence, safety and convenience.", href: live("/life-at-sgt/blogs/hostel-vs-day-scholar-cost-wellbeing.html") },
  { title: "Board Exam 2027: a 90-day study plan for Class 12", text: "A daily timetable and stream-by-stream tips for the CBSE boards.", href: live("/life-at-sgt/blogs/board-exam-2027-90-day-study-plan-class-12.html") },
];

/* ── Recognition, accreditation and approvals ─────────────────────── */
export const recognitionUrl = live("/about/accreditations-ranking.html");

/** Statutory bodies whose marks the live site shows under accreditation. */
export const approvals = [
  { name: "University Grants Commission", short: "UGC", src: "/media/accreditation/ugc.svg" },
  { name: "National Medical Commission", short: "NMC", src: "/media/accreditation/indian-medical-commission.svg" },
  { name: "Dental Council of India", short: "DCI", src: "/media/accreditation/dental-council-of-india.svg" },
  { name: "Indian Nursing Council", short: "INC", src: "/media/accreditation/indian-nursing-council.svg" },
  { name: "National Council for Teacher Education", short: "NCTE", src: "/media/accreditation/ncte.svg" },
  { name: "Rehabilitation Council of India", short: "RCI", src: "/media/accreditation/rci.svg" },
  { name: "National Accreditation Board for Hospitals", short: "NABH", src: "/media/accreditation/nabh.svg" },
  { name: "Central Council of Indian Medicine", short: "CCIM", src: "/media/accreditation/ccim.svg" },
  { name: "Government of Haryana", short: "Haryana", src: "/media/accreditation/goverment-of-haryana.svg" },
];

/* ── Centres of excellence (live homepage "Centres of Excellence" popup
   and each centre's own site, read 7 Dec 2026) ───────────────────────── */
// `text` is a one-line plain-language summary for visitors outside the
// University. Logos are linked from the live site (INTERIM: copy them into
// src/media once Brand Communication supplies the originals).
const logo = (path: string) => live(`/assets/images/homepage/explore/${path}`);
export const centres = [
  {
    short: "MCC",
    name: "Medical Cobotics Centre",
    text: "Robot-assisted surgery, simulation and new medical devices, with IIT Delhi's I-Hub Foundation for Cobotics.",
    href: live("/research/medical-cobotics-centre"),
    logo: logo("mcc-logo.png"),
    hue: "magenta",
  },
  {
    short: "NRSC",
    name: "National Reference Simulation Centre",
    text: "A practice hospital of lifelike manikins where health students rehearse before treating real patients.",
    href: "https://nrsc.sgtuniversity.ac.in/",
    logo: logo("nrsc.webp"),
    hue: "mint",
  },
  {
    short: "AI-SETU",
    name: "SGT Centre for AI Excellence",
    text: "Helps every student and teacher use AI well, and responsibly, in their own subject.",
    href: live("/ai-setu/"),
    logo: logo("ai-setu.jpg"),
    hue: "cyan",
  },
  {
    short: "CCSP",
    name: "Thanu Padmanabhan Centre for Cosmology and Science Popularization",
    text: "Research into how the universe began, and stargazing and science talks open to all.",
    href: "https://ccsp.sgtuniversity.ac.in/main/",
    logo: logo("ccsp.webp"),
    hue: "purple",
  },
  {
    short: "CoEDT",
    name: "Centre of Excellence in Deep Technology",
    text: "Better batteries for clean energy, and robots that recycle used ones.",
    href: live("/centre-of-excellence-deep-technology.html"),
    logo: logo("coedt.webp"),
    hue: "sky",
  },
  {
    short: "CEAPS",
    name: "Centre of Excellence for Andragogical and Pedagogical Sciences",
    text: "Trains our faculty in how people learn best, so classes stay engaging.",
    href: live("/ceaps/"),
    logo: live("/ceaps/assets/img/ceaps-logo.png"),
    hue: "gold",
  },
];
