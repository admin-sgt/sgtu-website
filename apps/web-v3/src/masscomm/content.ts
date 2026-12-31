/**
 * What the school's home page (pages/masscomm.astro) and its inner pages (pages/masscomm/) both say.
 * It lives here once; each page imports the part it shows.
 */
import anchor from "@/media/masscomm/anchor-green-screen.jpg";
import controlRoom from "@/media/media-control-room.jpg";
import audioConsole from "@/media/masscomm/audio-console.jpg";
import mediaLab from "@/media/masscomm/media-lab.jpg";
import jagran from "@/media/masscomm/jagran-film-festival.jpg";
import pressDay from "@/media/masscomm/press-day-2026.jpeg";
import radioWorkshop from "@/media/masscomm/news/radio-workshop-2026.jpeg";
import foundationDay from "@/media/masscomm/news/foundation-day-12.jpg";
import masterclassAi from "@/media/masscomm/news/masterclass-ai.webp";
import photoWorkshop from "@/media/masscomm/news/photography-workshop.webp";
import shivamTiwari from "@/media/masscomm/news/shivam-tiwari.webp";
import ishitaHota from "@/media/masscomm/news/ishita-hota.webp";
import filmConclave from "@/media/masscomm/news/up-film-conclave.webp";
import amiphoria from "@/media/masscomm/news/amiphoria.webp";
import apeejay from "@/media/masscomm/news/apeejay-win.webp";
import airVisit from "@/media/menu/air-visit.jpg";
import museo from "@/media/menu/museo-camera.jpg";
import aerial from "@/media/campus-aerial.jpg";
import dance from "@/media/dance.jpg";
import computerLab from "@/media/computer-lab-wide.jpg";
import library from "@/media/library-reading.jpg";
import type { ImageMetadata } from "astro";
import boardHariom from "@/media/masscomm/board/hariom-kaushik.webp";
import boardVikas from "@/media/masscomm/board/vikas-berwa.webp";
import boardAnushi from "@/media/masscomm/board/anushi-gupta.webp";
import boardSunil from "@/media/masscomm/board/sunil-kumar-das.webp";
import boardKiran from "@/media/masscomm/board/kiran-bala.webp";
import boardDhruv from "@/media/masscomm/board/dhruv-kandpal.webp";
import { session } from "@/data/admission-open";
import { programmes } from "@/data/programmes";
import { article, day } from "./articles";

/** The photos that run on the hero's 3D strip and turn on the studio wall. */
export const reel = [
  { src: anchor, alt: "A student at the anchor desk in the green-screen studio", label: "Present", where: "TV studio and chroma key" },
  { src: controlRoom, alt: "Students directing from the production control room", label: "Direct", where: "Production control room" },
  { src: audioConsole, alt: "Two students mixing sound at the audio console", label: "Mix", where: "Audio console" },
  { src: mediaLab, alt: "Students researching a story in the media lab", label: "Research", where: "Media lab" },
  { src: airVisit, alt: "SMCF students on a visit to All India Radio, New Delhi", label: "Broadcast", where: "Field: All India Radio, New Delhi" },
  { src: museo, alt: "SMCF students at Museo Camera, Centre for the Photographic Arts", label: "Frame", where: "Field: Museo Camera, Gurugram" },
];
/**
 * Recruiters and alumni: only what is specific to SMCF, from the school's own page
 * (sgtuniversity.ac.in/masscomm, "Our Recruiters" and "Alumni Testimonials", read
 * 28 Dec 2026). Logos and photos are the school's, downloaded into media/masscomm.
 * Quotes are the alumni's own words, shortened to one sentence.
 */
const logoFiles = import.meta.glob<{ default: ImageMetadata }>("../media/masscomm/recruiters/*.{webp,svg}", { eager: true });
const logo = (file: string) => {
  const hit = Object.entries(logoFiles).find(([path]) => path.endsWith(`/${file}`));
  if (!hit) throw new Error(`Missing recruiter logo: ${file}`);
  return hit[1].default;
};
export const schoolRecruiters = [
  { name: "Aaj Tak", file: "aajtak.webp" },
  { name: "BBC", file: "bbc_logo.svg" },
  { name: "India News", file: "news_india.webp" },
  { name: "Dainik Bhaskar", file: "dainik_bhaskar.svg" },
  { name: "Janta TV", file: "janata_tv.webp" },
  { name: "Navbharat Times", file: "navbharat_times.webp" },
  { name: "Dainik Jagran", file: "dainik_jagran.webp" },
  { name: "Haryana News", file: "haryana_news.webp" },
  { name: "Republic Bharat", file: "r-bharat.webp" },
  { name: "Sansad TV", file: "sansad_tv.webp" },
  { name: "The Tribune", file: "the_tribune.webp" },
  { name: "PTC Punjabi", file: "ptc_punjabi.webp" },
  { name: "Vigyan Prasar", file: "vigyaan_prassar.webp" },
  { name: "Sudarshan News", file: "sudrshan_news.webp" },
  { name: "NS Films", file: "ns_film.webp" },
].map((r) => ({ ...r, src: logo(r.file) }));

/*
 * Alumni: everyone on sgtuniversity.ac.in/masscomm/star-alumni.html (role and company),
 * plus Mohit Yadav from the home page's testimonials. Quotes are the home page's own words.
 */
const alumniPhotos = import.meta.glob<{ default: ImageMetadata }>("../media/masscomm/alumni/*.{webp,jpg,jpeg}", { eager: true });
const alumPhoto = (file: string) => alumniPhotos[`../media/masscomm/alumni/${file}`].default;
export type Alum = { name: string; role: string; org: string; photo: ImageMetadata; quote?: string };
export const alumni: Alum[] = [
  { name: "Lokbhadra Singh", role: "Sub Editor", org: "Aaj Tak", photo: alumPhoto("lokbhardra-singh.webp"), quote: "My journey from classroom projects to real-time editing suites began here." },
  { name: "Sandhya Bisht", role: "Anchor", org: "Economic Times", photo: alumPhoto("sandhya-bisht.webp") },
  { name: "Mohit Yadav", role: "DoP", org: "National Geographic", photo: alumPhoto("Rao-Mohit.jpg"), quote: "The supportive environment at SMCF turned my interest in photography into a career." },
  { name: "Ashish Srivastav", role: "Content Developer", org: "Samsung", photo: alumPhoto("ashish.webp") },
  { name: "Swati Thakur", role: "Senior Manager Digital", org: "Republic Media Network", photo: alumPhoto("swati-thakur.webp"), quote: "It gave me the right mix of theory and practice to step confidently into the media industry." },
  { name: "Sandeep Kaur", role: "Assistant Producer", org: "Zee News", photo: alumPhoto("sandeep-kaur.webp") },
  { name: "Sarfaroshi Momin", role: "News Reader", org: "All India Radio", photo: alumPhoto("sarfaroshi.webp") },
  { name: "Dikto Kare", role: "Filmmaker", org: "Independent", photo: alumPhoto("dikto.webp"), quote: "SMCF was the place where I discovered my voice." },
  { name: "Rupali Singh", role: "Global Safety and Support Analyst", org: "ByteDance", photo: alumPhoto("rupali.webp") },
  { name: "Sudipa Roy", role: "News Trainee", org: "Network 18", photo: alumPhoto("sudipa-roy.webp") },
  { name: "Mayank Upadhyay", role: "Senior Analyst", org: "Wipro Digital", photo: alumPhoto("mayank.webp"), quote: "Even in the corporate tech world, my communication skills give me a strong edge." },
  { name: "Santosh", role: "Associate Cinematographer", org: "Tollywood", photo: alumPhoto("n-santosh.webp") },
  { name: "Rajat Sapra", role: "Video Editor & YouTube Management", org: "StudyIQ", photo: alumPhoto("rajat-sapra.webp") },
  { name: "Piyush Sharma", role: "Actor", org: "Bollywood", photo: alumPhoto("piyush.webp") },
  { name: "Disha Gurnani", role: "Assistant Marketing Manager", org: "QE Global Schools", photo: alumPhoto("disha-gurnani.jpeg") },
  { name: "A. Porkavi", role: "PR Executive", org: "Taj Coromandel, Chennai", photo: alumPhoto("porkavi.webp") },
  { name: "Nishtha Roy", role: "Content Writer", org: "One Shot Film Production", photo: alumPhoto("nishtha-roy.webp") },
  { name: "Priyanka Farasval", role: "Corporate Anchor", org: "Realty Smartz", photo: alumPhoto("priyanka-farasval.webp") },
  { name: "Aloy Bhattacharya", role: "Senior Analyst", org: "Capgemini India", photo: alumPhoto("aloy-bhattacharya.webp") },
  { name: "Khushboo Joshi", role: "Senior Business Development Associate", org: "PlanetSpark", photo: alumPhoto("khushboo-joshi.webp") },
];
/* About the school: the official home page's own words. */
export const logline = "Build the future of media, content and storytelling.";
export const aboutLead = "The School of Emerging Media, Communication and Film Studies (SMCF) at SGT University prepares the next generation of storytellers, creators, communicators and media innovators for a rapidly evolving digital world.";
export const aboutMore = "At SMCF, students learn beyond traditional classrooms. They learn by doing through immersive, Project Based Learning (PBL) educational pedagogy that combines creativity, technology and industry engagement.";
export const aboutStudios = "Students gain hands-on experience through professional media studios, podcast facilities, digital newsrooms, new media labs, film production environments, interdisciplinary and industry collaborations that mirror real-world media ecosystems.";
export const aboutAi = "Future Media Starts with AI. Students learn to use Generative AI for Content Creation, Ideation, Scriptwriting, Storyboarding, Film, Editing and much more.";
export const outcomes = ["A professional portfolio", "AI media projects", "Published stories", "Industry internships", "Podcasts", "Creator profile", "Short films", "Professional network", "Brand campaigns"];
export const labs = ["Drone Media Production Lab", "News Room with Chroma Setup", "Media Museum", "Editing Bay", "Photo Editing Lab", "Production Control Room"];
export const careerPathways = ["Digital Content Creation", "Social Media", "Digital Marketing", "Podcasting", "OTT", "Film", "Drone Operations", "Advertising", "Public Relations (PR)", "Digital Journalism", "Emerging Media"];

/**
 * Programmes: names on the left, and for the one chosen, an animation of the
 * work it teaches on the right, with one plain sentence. Names, durations and
 * specialisations come from data/programmes.ts; the sentence and the scene are
 * keyed by programme id, and a programme without one falls back to the film scene.
 */
export type Scene = "news" | "data" | "research" | "drone" | "animate" | "stage" | "ai" | "film";
export type About = { scene: Scene; plain: string; photo: ImageMetadata; photoAlt: string };
export const about: Record<string, About> = {
  "masscomm-ba-in-journalism-and-mass-communication-bjmc": { scene: "news", plain: "The Bachelor of Arts in Journalism and Mass Communication (Hons. with Research) offers the choice of a 3-year or a 4-year honors degree with research. This program provides a strong foundation for aspiring media professionals.", photo: anchor, photoAlt: "A student presenting at the anchor desk in the SMCF studio" },
  "masscomm-mjmc-master-in-arts-journalism-and-mass-communication": { scene: "data", plain: "A dynamic two-year postgraduate program designed to build future media professionals, content strategists, and research scholars.", photo: controlRoom, photoAlt: "Students in the production control room" },
  "masscomm-phd-in-jmc-journalism-and-mass-communication": { scene: "research", plain: "Designed to develop scholars and researchers with advanced expertise in media, journalism, and communication studies.", photo: library, photoAlt: "Students reading in the SGT University library" },
  "masscomm-professional-certificate-drone-media-production": { scene: "drone", plain: "Introduces learners to the creative and technical aspects of drone-based media production: drone operations, aerial photography, videography, safety regulations, and storytelling techniques.", photo: aerial, photoAlt: "An aerial view of the SGT University campus" },
  "masscomm-professional-certificate-graphics-animation": { scene: "animate", plain: "A strong foundation in graphic design and animation principles. Learners explore visual communication, digital illustration, motion graphics, and 2D/3D animation tools.", photo: mediaLab, photoAlt: "Students at work in the media lab" },
  "masscomm-professional-certificate-acting-theatre-arts": { scene: "stage", plain: "Develops acting skills and stage performance techniques: voice modulation, body language, character development, improvisation, and theatre production basics.", photo: dance, photoAlt: "Students performing on the campus stage" },
  "masscomm-professional-certificate-digital-media-generative-ai": { scene: "ai", plain: "Explores the intersection of digital media and emerging generative AI technologies: content creation, AI-assisted writing, image and video generation, social media production, and ethical considerations.", photo: computerLab, photoAlt: "Students at work in a computer lab" },
  "masscomm-professional-certificate-film-production-techniques": { scene: "film", plain: "Comprehensive training in the fundamentals of film production: pre-production planning, script development, camera techniques, lighting, sound recording, and post-production editing.", photo: museo, photoAlt: "SMCF students among the cameras at Museo Camera, Gurugram" },
};
export const levelName = { ug: "Bachelor's degree", pg: "Master's degree", phd: "Doctorate", short: "Short certificate" } as const;
export const ours = programmes.filter((p) => p.school === "masscomm");
export const fallback: About = { scene: "film", plain: "", photo: anchor, photoAlt: "A student in the SMCF studio" };
/*
 * Eligibility, fees and three things each programme teaches, from its own page on
 * sgtuniversity.ac.in/masscomm/programmes (Eligibility, Fees & Scholarships,
 * Key Information, and Learning Outcomes or Subjects).
 */
export type Facts = { facts: [string, string][]; learn: string[] };
const certFacts = (learn: string[]): Facts => ({
  facts: [["Eligibility", "10+2, any stream"], ["Fees", "₹35,000 for 3 months, ₹60,000 for 6 months"]],
  learn,
});
export const keyFacts: Record<string, Facts> = {
  "masscomm-ba-in-journalism-and-mass-communication-bjmc": {
    facts: [["Eligibility", "10+2 with English, 55%"], ["Fees", "₹75,000 per semester"]],
    learn: ["Writing, reporting, editing and production", "Storytelling for TV, radio, web and podcasts", "An independent media research project"],
  },
  "masscomm-mjmc-master-in-arts-journalism-and-mass-communication": {
    facts: [["Eligibility", "Bachelor's in JMC or related, 50%"], ["Fees", "₹60,000 per semester"]],
    learn: ["Advanced news reporting and editing", "Digital journalism and AI in media", "Data-driven storytelling and analytics"],
  },
  "masscomm-phd-in-jmc-journalism-and-mass-communication": {
    facts: [["Eligibility", "Postgraduate in the subject, 55%"], ["Fees", "₹1,50,000 per year"]],
    learn: ["Original research in journalism and media", "Publishing in peer-reviewed journals", "Presenting at national and global forums"],
  },
  "masscomm-professional-certificate-drone-media-production": certFacts(
    ["Aerial photography and videography", "Drone regulations and ethical usage", "Hands-on drone operation"]),
  "masscomm-professional-certificate-graphics-animation": certFacts(
    ["Typography, colour and layout", "2D animation techniques", "Motion graphics for digital platforms"]),
  "masscomm-professional-certificate-acting-theatre-arts": certFacts(
    ["Voice modulation and dialogue delivery", "Improvisation and theatre exercises", "Camera acting fundamentals"]),
  "masscomm-professional-certificate-digital-media-generative-ai": certFacts(
    ["AI image, video and text generation", "Prompt writing for AI content", "Ethical use of AI in media"]),
  "masscomm-professional-certificate-film-production-techniques": certFacts(
    ["Cinematography and camera operation", "Sound recording and lighting", "Editing and post-production"]),
};

// the dean's message on the official page, two sentences of it, word for word
export const quote = "Media shapes how we understand the world. We encourage our students to think critically, communicate ethically and appreciate diverse perspectives.";

/* Close to the industry: the official page's Industry Advisory Board (names and roles as shown there),
   and the industry visits from the school's news, each note in the article's own words. */
export const advisoryBoard = [
  { name: "Hariom Kaushik", role: "Director, Om Kaushik Films", photo: boardHariom },
  { name: "Vikas Berwa", role: "CEO, Om Kaushik Films", photo: boardVikas },
  { name: "Anushi Gupta", role: "MultiMedia Producer, NDTV", photo: boardAnushi },
  { name: "Dr. Sunil Kumar Das", role: "Additional Director (Retired), Electronic Media Production Center, IGNOU", photo: boardSunil },
  { name: "Dr. Kiran Bala", role: "CEO & Founder, AIDA Story", photo: boardKiran },
  { name: "Dhruv Kandpal", role: "Head of Operations, Exnililo Creations", photo: boardDhruv },
];
export const visits = [
  { name: "All India Radio, New Delhi", date: "24 Sep 2026", note: "The visit gave students an opportunity to experience the working environment of a professional radio station.", href: "/masscomm/news-and-events/smcf-students-explore-professional-broadcasting-all-india-radio" },
  { name: "Museo Camera, Gurugram", date: "14 Sep 2026", note: "A glimpse into the world of photography, visual storytelling and camera evolution.", href: "/masscomm/news-and-events/experiential-learning-smcf-students-museo-camera-aditya-arya" },
  { name: "Jagran Film Festival 2026", date: "29 Aug 2026", note: "Media students are taught the basics in their classes. However, true knowledge of the field is taught outside of the classroom.", href: "/masscomm/news-and-events/jagran-film-festival-2026" },
];

/* The 2026 stories shown on the home page, with the photo each has there. Titles, dates and addresses come from articles.ts. */
const newsPhotos: [string, ImageMetadata][] = [
  ["celebrates-national-press-day-2026-with-media-nova", pressDay],
  ["smcf-students-explore-professional-broadcasting-all-india-radio", airVisit],
  ["experiential-learning-smcf-students-museo-camera-aditya-arya", museo],
  ["jagran-film-festival-2026", jagran],
  ["3-day-radio-programme-production-workshop-smcf", radioWorkshop],
  ["smcf-celebrates-12th-foundation-day-invites-media-entries-on-fourth-pillar-of-democracy", foundationDay],
  ["masterclass-on-ai-in-media", masterclassAi],
  ["one-day-workshop-on-professional-and-advanced-photography", photoWorkshop],
  ["smcf-student-shivam-tiwari-appointed-creative-head-at-anvya-investiture-ceremony", shivamTiwari],
  ["smcf-student-ishita-hota-article-featured-in-newspapers", ishitaHota],
  ["up-international-film-conclave-2026", filmConclave],
  ["amiphoria-2026", amiphoria],
  ["smcf-sgt-university-apeejay-daastan-2026-achievement", apeejay],
];
export const news = newsPhotos.map(([slug, photo]) => {
  const { title, date, href } = article(slug);
  return { title, date: day(date), photo, href };
});

// the FAQs on the school's programme pages (sgtuniversity.ac.in/masscomm/programmes/…), word for word
export const faqs = [
  { q: "What is mass communication all about?", a: "A journalism and mass communication course teaches students how to gather, transmit, and share information with large audiences. It also covers the latest media technologies and techniques.", from: "BA JMC" },
  { q: "Who is eligible for mass communication?", a: "Anyone who has passed 10+2 education or equivalent in any stream with a minimum score of 55% marks with English as one of the subjects can apply for BAJMC at SGT University.", from: "BA JMC" },
  { q: "What is the scope of BAJMC?", a: "The scope of BAJMC is wide and diverse, as journalism covers a wide range of topics, issues, and fields.", from: "BA JMC" },
  { q: "What are the eligibility criteria for admission?", a: "To be eligible, candidates must have completed a bachelor's degree in journalism, mass communication, or a related field with a minimum of 50 percent aggregated marks.", from: "MA JMC" },
  { q: "Does the university provide placement support?", a: "Yes, SGT University has a dedicated placement cell, the 'Centre for Career Advancement,' that connects students with top media houses, communication agencies, and corporate firms.", from: "MA JMC" },
  { q: "Will practical drone training be provided?", a: "Yes, the program includes hands-on training in drone handling, aerial photography, and videography.", from: "Drone Media Production" },
];

/** The admission year, from the site's one source (data/admission-open.ts), set in print with an en dash. */
export const sessionLabel = session.replace("-", "–");

/*
 * At a glance, as a film call sheet for the reader's own production: how to apply,
 * condensed from the online steps on sgtuniversity.ac.in/admissions/admission-procedure.html
 * (read 29 Dec 2026). Everything else on the page is already above, so it is not repeated here.
 */
export const schedule = [
  { scene: "Pick your programme and fill in the application form", where: "Online" },
  { scene: "Pay the registration fee of ₹1,500", where: "Online" },
  { scene: "Personal interview", where: "On Zoom" },
  { scene: "If eligible, confirm your provisional admission", where: "Online" },
];
