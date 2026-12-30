/**
 * Everything the Agricultural Sciences page says. Facts, names, dates and figures are from
 * sgtuniversity.ac.in/agri (home, faculty, programme, news, blog and star-alumni pages), read
 * 29 Dec 2026. Nothing is invented. Where that site gives two figures for the farm (75+ acres
 * on the live banner, 55 acres in hidden markup) the live one is used.
 */
import type { ImageMetadata } from "astro";
import { live } from "@/data/site";
import people from "./team.json";

const files = import.meta.glob<{ default: ImageMetadata }>("./media/**/*.jpg", { eager: true });
export const pic = (name: string): ImageMetadata => {
  const file = files[`./media/${name}.jpg`];
  if (!file) throw new Error(`Agriculture media not found: ${name}`);
  return file.default;
};

export const seo = {
  title: "Faculty of Agricultural Sciences",
  description: "Study agriculture at SGT University, Gurugram: B.Sc. (Hons.), M.Sc., MBA and Ph.D. programmes at the first ICAR-accredited private institute in Delhi NCR and Haryana, with a 75+ acre research farm.",
};

export const news = (slug: string) => `/agri/news-and-events/${slug}`;
export const feesPdf = live("/assets/docs/fees/agricultural-science.pdf");

/** The page's sections, as the subheader lists them. */
export const contents = [
  { id: "graduates", label: "Careers" },
  { id: "study", label: "Programmes" },
  { id: "farm", label: "Farm" },
  { id: "labs", label: "Labs" },
  { id: "research", label: "Research" },
  { id: "people", label: "Faculty" },
  { id: "year", label: "Events" },
  { id: "admission", label: "Admission" },
] as const;

/** The faculty's inner pages, for the foot of each one. */
export const facultyPages = [
  { label: "All programmes", href: "/agri/programmes" },
  { label: "Our faculty", href: "/agri/our-team" },
  { label: "Meet the Dean", href: "/agri/meet-the-dean" },
  { label: "News and events", href: "/agri/news-and-events" },
  { label: "Star alumni", href: "/agri/star-alumni" },
];

/* Programmes ------------------------------------------------------------- */
const course = (slug: string) => `/agri/programmes/${slug}`;
export const bsc = {
  href: course("bsc-in-agriculture"),
  fee: "₹87,500",
  entry: "Class 12 with PCM, PCB, PCMB or agriculture subjects, and at least 50% marks",
  parts: [
    { short: "RAWE", name: "Rural Agricultural Work Experience", text: "Attachment to a village, working with farmers and applying what you have learnt in their fields." },
    { short: "AIA", name: "Agro-Industrial Attachment", text: "Time inside an agricultural business, to see how it operates." },
    { short: "ELU", name: "Experiential Learning Units", text: "Hands-on units in production and value addition." },
  ],
};
export type Level = { award: string; href: string; fee: string; time: string; entry: string };
const master = (file: string, entry: string, fee = "₹75,000", award = "M.Sc."): Level => ({ award, href: course(file), fee, time: "2 years", entry });
const doctor = (file: string, entry: string): Level => ({ award: "Ph.D.", href: course(file), fee: "₹75,000", time: "As per ICAR norms", entry });
const special = "Master's in agricultural sciences in the speciality, with 55% marks";
export const disciplines: { name: string; text: string; master: Level; doctor?: Level }[] = [
  { name: "Agronomy", text: "Sustainable crop production: soil fertility, weed and water management, conservation agriculture and dryland farming.",
    master: master("msc-ag-in-agronomy", "B.Sc. in agriculture with 55% marks", "₹1,25,000"), doctor: doctor("phd-in-agronomy", special) },
  { name: "Soil Science & Agricultural Chemistry", text: "Soil systems and nutrient dynamics, with the testing of soil, plant and water samples.",
    master: master("msc-ag-in-soil-science-and-ag-chemistry", "B.Sc. in agriculture with 55% marks"), doctor: doctor("phd-in-soil-science-and-agriculture-chemistry", special) },
  { name: "Genetics & Plant Breeding", text: "Crop improvement, from heredity and gene action to modern breeding technologies.",
    master: master("msc-ag-in-genetics-and-plant-breeding", "B.Sc. in agriculture or horticulture with 55% marks"), doctor: doctor("phd-in-genetics-and-plant-breeding", special) },
  { name: "Plant Pathology", text: "Plant diseases, their causes in fungi, bacteria, viruses and nematodes, and how to manage them.",
    master: master("msc-ag-in-plant-pathology", "B.Sc. in agriculture or horticulture with 55% marks"), doctor: doctor("phd-plant-pathology", "M.Sc. (Ag.) in Plant Pathology or a related discipline") },
  { name: "Entomology", text: "Insects in farming: pest management, beekeeping, sericulture and biological control.",
    master: master("msc-ag-in-agronomy-entomology", "B.Sc. in agriculture, horticulture, zoology or botany"), doctor: doctor("phd-in-entomology", "M.Sc. in entomology, zoology or agricultural entomology, with 55% marks") },
  { name: "Fruit Science", text: "Growing, improving and handling fruit crops, through to post-harvest care and value addition.",
    master: master("msc-ag-in-horticulture-fruit-science", "B.Sc. in agriculture, horticulture or a related field, with 55% marks"), doctor: doctor("phd-horticulture-fruit-science", special) },
  { name: "Vegetable Science", text: "Vegetable production and breeding, with protected cultivation, precision farming and biotechnology.",
    master: master("msc-ag-in-horticulture-vegetable-science", "B.Sc. in agriculture or horticulture with 55% marks"), doctor: doctor("phd-horticulture-vegetable-science", special) },
  { name: "Floriculture & Landscaping", text: "Ornamental crops, nursery management and the design of green spaces.",
    master: master("msc-ag-in-horticulture-in-floriculture-and-landscaping", "B.Sc. in agriculture or horticulture with 55% marks") },
  { name: "Agribusiness", text: "Agri-tech, supply chains, food processing, agri-finance and commodity trading.",
    master: master("mba-in-agri-business", "Bachelor's degree in agriculture or an allied discipline, with 55% marks", "₹75,000", "MBA"), doctor: doctor("phd-agribusiness-management", "MBA in agribusiness") },
];

/* Laboratories ------------------------------------------------------------ */
export const labs = [
  { name: "Entomology", photo: "entomology", alt: "Students and a teacher looking at specimens through microscopes in the entomology lab" },
  { name: "Soil testing", photo: "soil", alt: "A student in a lab coat titrating a soil sample" },
  { name: "Hydroponics", photo: "hydroponics", alt: "Leafy greens growing in tiered white pipes under lights in the hydroponics lab" },
  { name: "Genetics & plant breeding", photo: "genetics", alt: "Two students comparing seed samples in jars in the genetics and plant breeding lab" },
  { name: "Horticulture", photo: "horticulture", alt: "A student misting a tray of seedlings in the horticulture lab" },
  { name: "Mushroom unit", photo: "mushroom", alt: "Two students examining a cluster of oyster mushrooms in the thatched mushroom unit" },
  { name: "Agronomy", photo: "agronomy", alt: "Three students examining seed samples beside a balance in the agronomy lab" },
  { name: "Nursery", photo: "nursery", alt: "Students watering rows of potted plants in the nursery" },
];

/* The farming year, July to June. `month` 1 is July. ----------------------- */
export const months = ["July", "August", "September", "October", "November", "December", "January", "February", "March", "April", "May", "June"];
export const seasons = [
  { name: "Kharif", from: 1, to: 5, cut: 3, crops: "rice, maize, cotton, soybean" },
  { name: "Rabi", from: 4, to: 13, cut: 10, crops: "wheat, gram, mustard" },
  { name: "Zaid", from: 9, to: 13, cut: 12, crops: "watermelon, cucumber, fodder" },
];
export type Entry = { month: number; when: string; title: string; text: string; href: string; photo?: string; alt?: string; size?: "tall" | "wide" };
export const year: Entry[] = [
  { month: 2, when: "August 2025", title: "Mango Festival", text: "Growers, scientists and students spend a day on India's mangoes. ICAR National Professor Dr. N.K. Singh is chief guest.", href: news("mango-festival-2025") },
  { month: 3, when: "22 September 2025", title: "Educational visit to IARI, New Delhi", text: "The insect museum, a rice field trial, the plant phenomics centre and the phytotron.", href: news("educational-visit-to-iari"), photo: "museum", alt: "Students gathered round glass cases of insect specimens", size: "wide" },
  { month: 4, when: "31 October 2025", title: "Visit to IARI's experimental farms", text: "First-year B.Sc. and M.Sc. Horticulture students walk the nurseries, germplasm blocks and field trials.", href: news("educational-visit-icar-iari"), photo: "iari", alt: "A long line of students listening to a scientist on a farm road", size: "wide" },
  { month: 6, when: "5 December 2023", title: "Kisan Mela", text: "Farmers and scientists meet on campus, with Haryana's Department of Agriculture and Farmers' Welfare.", href: news("kisan-mela-2023"), photo: "kisan", alt: "A speaker addressing a hall of farmers at the Kisan Mela" },
  { month: 6, when: "17 December 2025", title: "4th Farmers Convention", text: "The faculty receives a Recognition Award in New Delhi. Sixty students attend.", href: news("4th-farmers-convention") },
  { month: 8, when: "February, every year", title: "Basant Utsav", text: "The faculty's spring flower show. In 2026 its theme was Women in Agriculture.", href: news("basant-utsav-2026-at-sgt-university-celebrates-women-in-agriculture-with-national-and-international-participation"), photo: "basant", alt: "Students in bright clothes leaping in front of a wall of flowers at Basant Utsav 2024", size: "wide" },
  { month: 9, when: "24 and 25 March 2025", title: "Agri Job Fair", text: "Nine companies, including Mahindra Agri Solutions, PepsiCo and Crystal Crop, interviewed students on campus. The fair drew 68 agriculture students.", href: news("agri-job-fair-2025"), photo: "jobfair", alt: "A student being interviewed at a round table during the Agri Job Fair" },
  { month: 11, when: "1 May 2025", title: "Kitchen gardening workshop, Birhera", text: "Thirty students and 25 farmers lay out a kitchen garden and dig a compost pit.", href: news("farmer-workshop-on-kitchen-gardening-organized-at-birhera-village"), photo: "village", alt: "Farmers and students seated under a neem tree for a workshop in Birhera village" },
  { month: 11, when: "28 May 2026", title: "Farmers' awareness programme", text: "Balanced fertiliser use, with 45 farmers in Mankrola village, 24 of them women.", href: news("farmers-awareness-programme-balanced-fertilizer-organized-by-sgt-university") },
];

/* Faculty ------------------------------------------------------------------ */
export type Person = { id: string; name: string; title: string; field: string; head: boolean; dept: string; page: string | null; interests: string[] };
export const team = people as Person[];
export const departments = [...new Set(team.map((p) => p.dept))];
export const deanPage = "/agri/meet-the-dean";

/* Graduates ---------------------------------------------------------------- */
export const graduates = [
  { id: "anshul", name: "Anshul Phogaut", place: "University of Queensland", what: "M.Sc. Agriculture Science", batch: "2018 to 2022" },
  { id: "mayank", name: "Mayank Sharma", place: "Yara International", what: "Territory Sales Manager", batch: "2017 to 2021" },
  { id: "sandeep", name: "Peddagali Reddygari Sandeep Kumar Reddy", place: "Godfrey Phillips India", what: "Assistant Manager", batch: "2020 to 2022" },
  { id: "amit", name: "Amit Rajain", place: "University of Adelaide", what: "Master of Global Food and Agricultural Business", batch: "2016 to 2020" },
  { id: "himadri", name: "Himadri", place: "AgroStar, Pune", what: "Associate Program Manager", batch: "2016 to 2020" },
  { id: "siddharth", name: "Siddharth", place: "Monash University", what: "Master of Food Science and Agribusiness", batch: "2018 to 2022" },
  { id: "yalagala", name: "Yalagala Jagadish", place: "Aries Agro", what: "Extension and Development Officer", batch: "2020 to 2022" },
  { id: "reshma", name: "Reshma Bahuleyan", place: "Fanshawe College, Canada", what: "Agri-Business Management", batch: "2018 to 2022" },
  { id: "nishita", name: "Nishita Tripathi", place: "FeriGlobal, Noida", what: "Assistant Manager, Sales and Marketing", batch: "2017 to 2021" },
  { id: "anand", name: "Anand Sharma", place: "Department of Posts", what: "Postal Sorting Assistant", batch: "2018 to 2022" },
  { id: "ankit", name: "Ankit Singh", place: "Lambton College, Canada", what: "MBA (Agribusiness)", batch: "2017 to 2021" },
  { id: "vikram", name: "Vikram Sherawat", place: "Ratings & Research", what: "Manager", batch: "2017 to 2021" },
  { id: "carol", name: "Carol Affaria", place: "IIIT Allahabad", what: "MBA", batch: "2018 to 2019" },
  { id: "mohit", name: "Mohit Yadav", place: "Seasons Run, Ontario", what: "Farm Supervisor", batch: "2016 to 2020" },
];
/** Alumni testimonials, word for word from the faculty's official homepage. */
export const voices = [
  { name: "Anshul", role: "postgraduate scholar, Queensland University, Australia", text: "The faculty helped me to have holistic growth. Not only were academics taught with great efficiency, but co-curricular development was also taken care of and enhanced." },
  { name: "Ajay Pal", role: "Marketing Associate, Ajeet Seeds", text: "The campus offers a range of amenities. I want to thank the entire staff for their encouragement, inspiration, and support. This campus provided me with two incredible years of experience, and I will always miss it." },
  { name: "Robin", role: "postgraduate scholar, Curtin University, Australia", text: "The academic activities like Synergy inculcated my interest in research activities, whereas cultural activities like Basant filled us with more energy and creativity." },
  { name: "Sandeep Reddy", role: "Executive Trainee, PI Industries", text: "The research farms of agriculture available for the students provided practical knowledge and a pleasant environment, encouraging us to be in college every day." },
  { name: "Surjeet", role: "Trainee, Sales, WRMS", text: "All classes are modern and equipped with digital technologies, and fully equipped modern laboratories make us learn by doing. The agriculture books provide a healthy environment for study." },
];
/** The companies the Agri Job Fair 2025 report names as interviewers. */
export const interviewers = ["Mahindra Agri Solutions", "PepsiCo", "AquAgri Processing (IFFCO)", "Crystal Crop Science", "Bajaj Motors", "PAN Seeds", "Star Agriseeds", "Vigen Seeds and Biotech", "Criyagen Agri & Biotech"];
/** Agriculture companies named as employers on the star alumni page and in the alumni testimonials. */
export const employers = ["Yara International", "PI Industries", "Godfrey Phillips India", "AgroStar", "Aries Agro", "Ajeet Seeds", "FeriGlobal", "WRMS"];
/**
 * Company logos, in media/recruiters, from the companies' own sites, except PepsiCo's (Wikimedia Commons)
 * and Star Agriseeds' (its Great Place To Work page). AgroStar, Godfrey Phillips and WRMS publish theirs in
 * white, so those are set in dark ink here. Vigen Seeds and FeriGlobal have none that could be verified.
 */
const logoFiles: Record<string, string> = {
  "Mahindra Agri Solutions": "mahindra", PepsiCo: "pepsico", "AquAgri Processing (IFFCO)": "aquagri", "Crystal Crop Science": "crystal", "Bajaj Motors": "bajaj",
  "PAN Seeds": "pan", "Star Agriseeds": "star", "Criyagen Agri & Biotech": "criyagen", "Yara International": "yara", "PI Industries": "pi",
  "Godfrey Phillips India": "godfrey", AgroStar: "agrostar", "Aries Agro": "aries", "Ajeet Seeds": "ajeet", WRMS: "wrms",
};
const logos = import.meta.glob<{ default: ImageMetadata }>("./media/recruiters/*.png", { eager: true });
export const companies = [...new Set([...interviewers, ...employers])].map(name => ({
  name,
  src: logos[`./media/recruiters/${logoFiles[name]}.png`]?.default,
}));
/** As the B.Sc. programme page lists them. */
export const careers = [
  { title: "Government", text: "Agriculture Development Officer, Horticulture Officer, Agricultural Field Officer in banks, NABARD Grade A and B, Food Safety Officer, state and central civil services" },
  { title: "Private sector", text: "Agri-input and agrochemical companies, food processing and FMCG, seed production, biotechnology laboratories, supply chain and quality control" },
  { title: "Your own enterprise", text: "Crop production, horticulture, agro-processing and value addition, livestock, agri-exports" },
];
/** As the faculty lists its tie-ups. `mark` is the file in media/marks. */
export const partners = [
  { name: "Indian Council of Agricultural Research", mark: "icar" },
  { name: "ICAR-Central Soil Salinity Research Institute", mark: "cssri" },
  { name: "ICAR-Indian Institute of Soil and Water Conservation", mark: "iiswc" },
  { name: "ICAR-National Institute for Plant Biotechnology", mark: "nipb" },
  { name: "University of Queensland", mark: "queensland" },
  { name: "UPL", mark: "upl" },
  { name: "Earth Analytics India", mark: "earth" },
  { name: "Navjyoti India Foundation", mark: "navjyoti" },
  { name: "Nutrikraft", mark: "nutrikraft" },
];
const marks = import.meta.glob<{ default: ImageMetadata }>("./media/marks/*.png", { eager: true });
export const mark = (name: string) => marks[`./media/marks/${name}.png`].default;

/** From the B.Sc. programme page's own questions, and its eligibility and fee sections. */
export const faqs = [
  { q: "What are the eligibility criteria for B.Sc. (Hons.) Agriculture?", a: "Students with Class 12 in physics, chemistry and biology or mathematics, or in agriculture subjects, with at least 50% marks." },
  { q: "How much practical work is there?", a: "Laboratory experiments, field visits, a village attachment (RAWE), experiential learning units and internships in agricultural industries." },
  { q: "What is the Student READY programme?", a: "The part of the degree that covers skill development, entrepreneurship training, agribusiness exposure and hands-on experience, to prepare you for work." },
  { q: "Are there scholarships?", a: "Yes. Merit scholarships of up to 100% are offered on the B.Sc., the MBA and most M.Sc. programmes." },
];
