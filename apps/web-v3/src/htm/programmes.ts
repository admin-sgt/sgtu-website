/** The school's four programmes: what its own page says of them, and what their pages add, from sgtuniversity.ac.in/htm/programmes, read 31 Dec 2026. */
import type { ImageMetadata } from "astro";
import { programmes } from "@/data/programmes";
import { live } from "@/data/site";
import { baristaAsked, bhmAsked, mhmAsked, phdAsked, type Ask } from "./faqs";
import { photo } from "./photos";

export const PROGRAMMES = "/htm/programmes";
/** The same address as on the official site, without .html. */
const here = (id: string) => fromData(id).href.replace(/\.html$/, "");
/* ── Programmes: names and durations from data/programmes.ts, the rest from each programme's own page ── */
const fromData = (id: string) => programmes.find((p) => p.id === id)!;
export type Prog = {
  id: string; level: string; short: string; name: string; duration: string; href: string; fee: string; elig: string; intro: string;
  years: [string, string][]; careers: string; docs: [string, string][]; cover: ImageMetadata; photo: ImageMetadata; alt: string;
  /** Where to apply, if not on the admissions portal. */
  apply?: string;
};
const feesPdf: [string, string] = ["Fee structure 2024-25 (PDF)", live("/assets/docs/fees/hotel-and-tourism-management.pdf")];
const baristaForm = "https://forms.gle/EPLjfn6u2kpU8pDLA";
const short: Prog[] = [
  {
    id: "bhm", level: "Undergraduate", short: "BHM", name: "Bachelor of Hotel Management (Hons.)", duration: fromData("htm-bhm-bachelor-of-hotel-management").duration, href: here("htm-bhm-bachelor-of-hotel-management"),
    fee: "₹95,000 a semester", elig: "10+2 in any stream, with 55%",
    intro: "Food production, front office, housekeeping and event management, learnt in professional kitchens, a practice restaurant and hotel simulation labs.",
    years: [["Year 1", "Food production, front office, housekeeping, food and beverage service"], ["Year 2", "Advanced culinary techniques, bar operations, bakery and confectionery, cost control"], ["Year 3", "Event, revenue and yield management; supervising hotel operations"], ["Year 4", "Industrial training, entrepreneurship, research projects, strategic hotel management"]],
    careers: "Front Office Manager, Food & Beverage Manager, Banquet Manager, Event Planner, Cabin Crew, or your own café, restaurant or bakery",
    docs: [["Syllabus (PDF)", live("/assets/images/admission/SYLLABUS%20BHM%2025-26%20(2).pdf")], ["Exam scheme (PDF)", live("/assets/images/admission/BHM%20(Hons._Hons.%20with%20Research)SOE%202025-26%20(2).pdf")], feesPdf],
    cover: photo("hero/chef-at-work.jpg"), photo: photo("hero/flambe.jpg"), alt: "Five students in chef's whites watching a pan flame in the training kitchen",
  },
  {
    id: "mhm", level: "Postgraduate", short: "MHM", name: "Master of Hotel Management", duration: fromData("htm-mhm-master-of-hotel-management").duration, href: here("htm-mhm-master-of-hotel-management"),
    fee: "₹50,000 a semester", elig: "Graduation with 55% in aggregate",
    intro: "Managerial, operational and strategic skills for the hospitality industry, with live case studies, research projects and field visits.",
    years: [["Operations", "Advanced front office, housekeeping, food and beverage; service design and quality"], ["Business", "Hospitality finance, cost control, human resources and hotel law"], ["Specialise", "Revenue management, entrepreneurship, sustainable tourism, destination management"], ["Practice", "A dissertation, and an internship with a reputed hotel chain"]],
    careers: "Hotel General Manager, Operations Director, Resort Manager, Hospitality Consultant, Corporate Trainer",
    docs: [feesPdf],
    cover: photo("labs/front-office-lab.webp"), photo: photo("campus/students-in-uniform.webp"), alt: "Four SHTM students in blazers, a sari and chef's whites",
  },
  {
    id: "phd", level: "Doctoral", short: "Ph.D.", name: "Ph.D. in Hospitality & Tourism Management", duration: fromData("htm-phd-in-hospitality-and-tourism-management").duration, href: here("htm-phd-in-hospitality-and-tourism-management"),
    fee: "₹1,50,000 a year", elig: "Postgraduate in the specialisation, with 55%",
    intro: "Original research in service excellence, hospitality marketing, tourism sustainability and digital transformation, with expert mentorship.",
    years: [["Coursework", "Research methodology, academic writing, theories of hospitality and tourism"], ["Synopsis", "Research design and statistical tools: SPSS, NVivo"], ["Fieldwork", "Data collection, analysis and national or international conferences"], ["Thesis", "A UGC Care or Scopus publication, the thesis and the viva-voce"]],
    careers: "University faculty, hospitality researcher, policy advisor, senior consultant",
    docs: [feesPdf],
    cover: photo("news/alumni-expert-talk.webp"), photo: photo("news/importance-of-indian-spices-in-culinary.webp"), alt: "Students at a session on Indian spices in the school's studio kitchen",
  },
  {
    id: "barista", level: "Certificate", short: "Barista", name: "Barista Training & Certification", duration: "3 hours, or 15 hours over 2 weeks", href: here("htm-barista-certification-courses"),
    fee: "₹2,500 to ₹15,000", elig: "10+2, open to everyone",
    intro: "From bean to cup in the school's Barista Lab, in small batches. No coffee experience is needed, and beans and materials are included.",
    years: [["Foundation", "3 hours, ₹2,500: espresso machines, brewing methods and classic recipes"], ["Intermediate", "15 hours, ₹10,000: machine operation, sustainability and latte art"], ["Professional", "15 hours, ₹15,000: sensory analysis, advanced latte art and café management"], ["Certificate", "A skill-based certificate after each level"]],
    careers: "Professional Barista, Café Owner, Coffee Roaster, Coffee Quality Assessor, Barista Trainer",
    docs: [["Registration form", baristaForm]], apply: baristaForm,
    cover: photo("programme/barista-at-work.jpg"), photo: photo("programme/barista-class.jpg"), alt: "Students in aprons round a table in the Barista Lab, with two trainers at the screen",
  },
];

/* ── What the programme pages add ── */
type Term = { title: string; note?: string; items: string[]; or?: string[][] };
type More = {
  about: string[]; mode: string; feeNote?: string; level: string;
  /** The table of contents of the course: `title` is how the parts are called. */
  menu: { title: string; note?: string; terms: Term[] };
  outcomes?: { title: string; of: [string, string, string?][] };
  roles: string[]; scholarship?: string; asks: Ask[];
};
const deptWork = ["Front Office Manager", "Food & Beverage Manager", "Rooms Division Manager", "General Manager", "Tour Manager", "Travel Consultant", "Destination Manager", "Cruise Line Staff", "Restaurant Manager", "Banquet Manager", "Catering Manager", "Beverage Consultant", "Event Planner", "Wedding Coordinator", "Conference Manager", "Hospitality Executive", "Cabin Crew", "Ground Staff Supervisor", "Cruise Hospitality Manager", "Guest Relations Executive", "Hospitality HR Manager", "Sales & Marketing Executive", "Owner of a café, restaurant, bakery or travel agency"];
const more: Record<string, More> = {
  bhm: {
    level: "Undergraduate degree", mode: "In person, full time", feeNote: "₹1,90,000 a year",
    about: ["The Bachelor of Hotel Management (Hons.) is a four-year program designed to equip students with comprehensive hospitality skills and hands-on industry experience. The curriculum covers food production, front office operations, housekeeping and event management. Training happens in professional kitchens, practice restaurants and hotel simulation labs, with guest lectures, workshops and live projects.", "With internships and placement opportunities at top hospitality brands like Taj, Oberoi and Marriott, graduates are well prepared for roles such as hotel manager, event coordinator, food and beverage supervisor and housekeeping director."],
    // the 2025-26 scheme of examination: subjects of each semester and its credits; the same subject's theory and practical papers are one line
    menu: { title: "The menu: eight semesters, 168 credits", note: "From the scheme of examination for students who joined in 2025-26 or later. Most subjects have a theory and a practical paper.", terms: [
      { title: "Semester 1", note: "22 credits", items: ["Foundation Course in Food & Beverage Service", "Foundation Course in Food Production", "Foundation Course in Room Division", "Bakery (Practical)", "Multidisciplinary, ability enhancement and value added courses"] },
      { title: "Semester 2", note: "22 credits", items: ["Intermediate Course in Food Production and Bakery", "Intermediate Course in Food & Beverage Service", "Intermediate Course in Room Division", "Food Safety and HACCP", "Multidisciplinary, ability enhancement and value added courses"] },
      { title: "Semester 3", note: "22 credits", items: ["Food Production Operations", "Food & Beverage Operations", "Room Division Operations", "Bar Mixology (Practical)", "Multidisciplinary and ability enhancement courses"] },
      { title: "Semester 4", note: "20 credits", items: ["Advance Food Production Operations", "Advance Food & Beverage Operations", "Advance Room Division Operations", "Ability enhancement and value added courses"], or: [["Innovative Hi-tech Services in Hospitality", "Event Management"]] },
      { title: "Semester 5", note: "22 credits", items: ["Global Cuisine", "Research Methodology", "Food & Beverage Control & Management"], or: [["AI Application in Hospitality", "Travel and Tourism Management"], ["Essentials of Entrepreneurship", "Menu Design and Cost Control"]] },
      { title: "Semester 6", note: "20 credits", items: ["Industrial training, with a report and viva voce"] },
      { title: "Semester 7", note: "20 credits", items: ["Tourism Economics"], or: [["Global Cuisine II", "Front Office Operation"], ["Global Food & Beverage Services", "Accommodation Operation"], ["Cloud Kitchen Management", "Bar Management"], ["Hotel Accountancy", "Corporate Hospitality"]] },
      { title: "Semester 8", note: "20 credits", items: ["On-the-job training, with a report and viva voce; or Human Resource Management with one more subject and, for Hons. with Research, a dissertation"], or: [["Cultural Diversity and Hospitality", "Kitchen Planning and Management"]] },
    ] },
    outcomes: { title: "What each year leads to", of: [
      ["Year 1", "Foundations of hotel operations: food production, front office, housekeeping, food and beverage service, communication and guest relations.", "Undergraduate Certificate in Hotel Management, with at least 44 credits"],
      ["Year 2", "Advanced culinary techniques, restaurant service, accommodation operations, bar operations, bakery, cost control, food safety and the law.", "Undergraduate Diploma in Hotel Management, with at least 86 credits"],
      ["Year 3", "Event management, financial, revenue and yield management, guest satisfaction, supervising hotel operations and hospitality technology.", "B.Sc. in Hotel Management, with at least 128 credits"],
      ["Year 4", "Industrial training, entrepreneurship, research projects, human resources, strategic hotel management and sustainable tourism.", "Bachelor in Hotel Management (Hons.), with at least 168 credits; Hons. with Research for an SGPA of 7.5 or above in each semester"],
    ] },
    roles: deptWork, scholarship: "Up to 100% merit-based scholarships are available for this programme.", asks: bhmAsked,
  },
  mhm: {
    level: "Postgraduate degree", mode: "In person, full time", feeNote: "₹1,00,000 a year",
    about: ["The Master of Hotel Management is a two-year postgraduate program aimed at developing advanced managerial, operational and strategic skills in the hospitality domain. The curriculum covers hospitality marketing, financial management, human resource development, sustainable tourism and international hotel operations.", "Students learn in modern hotel simulation labs, with live case studies, industry-led workshops, guest lectures by hospitality leaders, research projects and field visits. Industry tie-ups include renowned hotel chains like Taj, Oberoi, ITC and Marriott."],
    // the page numbers these 1 to 4 under "Year", though the course has two years, so they have no number here
    menu: { title: "The menu: four courses in two years", terms: [
      { title: "Operations", items: ["Advanced hotel operations: front office, housekeeping, food & beverage", "Hospitality marketing, customer service excellence and communication", "Global hospitality trends, service design and quality assurance", "Skill-based training in hotel labs and simulated scenarios"] },
      { title: "Business", items: ["Hospitality finance, accounting and cost control", "Human resource management, organisational behaviour and leadership", "Legal frameworks and regulatory standards in the hotel industry", "Case studies and group projects on operational challenges"] },
      { title: "Specialisation", items: ["Revenue management, hospitality entrepreneurship and sustainable tourism", "Tourism planning, destination management and international hotel operations", "Strategic management for business planning and development", "Industry-led workshops, expert talks and field visits"] },
      { title: "Practice", items: ["Industry-focused research projects and a dissertation", "A structured internship or industrial training with reputed hotel chains", "Project-based learning in real-time settings"] },
    ] },
    roles: ["Hotel General Manager", "Operations Director", "Resort Manager", "Hospitality Consultant", "Corporate Trainer", "Rooms Division Manager", "Food & Beverage Manager", "Front Office Manager", "Hospitality HR Manager", "Destination Manager", "Conference Manager", "Beverage Consultant"], asks: mhmAsked,
  },
  phd: {
    level: "Doctorate", mode: "In person, full time",
    about: ["The Ph.D. is a rigorous doctoral-level program designed for scholars, industry professionals and academic aspirants seeking to contribute original research to the global hospitality and tourism sector. Core areas are service excellence, hospitality marketing, strategic management, tourism sustainability, human resource development and digital transformation in hospitality.", "The structure includes coursework in research methodology and subject-specific theory, followed by in-depth research leading to a doctoral dissertation. Scholars benefit from expert mentorship, access to research journals, academic networks, and opportunities to participate in conferences, workshops and collaborative projects."],
    menu: { title: "The menu: from the first question to the viva", note: "The duration follows UGC norms; this is how the programme's page sets out the years.", terms: [
      { title: "Year 1", items: ["Research methodology, academic writing, quantitative and qualitative techniques", "Philosophy and ethics of research in hospitality", "Advanced theories: service quality, consumer behaviour, hospitality innovation", "Literature review and research gaps"] },
      { title: "Year 2", items: ["A comprehensive synopsis under faculty supervision", "Statistical tools and data analysis software such as SPSS and NVivo", "Seminars, colloquiums and doctoral workshops", "Objectives, methodology and data collection plan"] },
      { title: "Year 3", items: ["Fieldwork: primary and secondary data collection", "Statistical or thematic analysis", "First drafts of research chapters", "National and international conferences"] },
      { title: "Year 4", items: ["Data analysis and interpretation, with managerial and theoretical implications", "Thesis chapters refined with the supervisor and reviewers", "At least one publication in a UGC Care or Scopus journal, as per university norms", "Progress reports and the pre-submission defence"] },
      { title: "Year 5", items: ["The thesis, structured to university guidelines", "Plagiarism check, and a mock viva or internal review", "Research publications, guest lectures or peer reviews", "Final comments from the research committee"] },
      { title: "Year 6", items: ["The final viva voce before the research evaluation committee", "The corrected version of the thesis for the award of the degree"] },
    ] },
    roles: ["University Faculty", "Hospitality Researcher", "Policy Advisor", "Think Tank Analyst", "Senior Consultant", "Hospitality Trainer"], asks: phdAsked,
  },
  barista: {
    level: "Certificate course", mode: "In person",
    about: ["The Barista Training & Certification program is designed to international benchmarks, combining technical skills, sensory development and café professionalism. It runs in a modern, purpose-built Barista Lab that replicates professional café environments.", "It is open to students, hospitality professionals, café entrepreneurs and coffee enthusiasts. Training is practical first, in small batches for personalised attention, with skill-based assessment and practices aligned with global specialty coffee."],
    menu: { title: "The menu: three levels, from bean to cup", terms: [
      { title: "Foundation", note: "3 hours, ₹2,500", items: ["Espresso machines, grinders and café equipment", "Global coffee varieties and origins", "Basic brewing: espresso, filter, French press and cold brew", "Classic recipes: latte, macchiato and americano", "Machine cleaning, closing and basic troubleshooting"] },
      { title: "Intermediate", note: "15 hours over 2 weeks, ₹10,000", items: ["Workplace responsibilities and barista duties", "Advanced machine operation and maintenance", "Farm to cup: sustainability and regional espresso beverages", "Introduction to latte art, and brewing with AeroPress and filter"] },
      { title: "Professional", note: "15 hours over 2 weeks, ₹15,000", items: ["Sensory analysis, flavour profiling and coffee roasting basics", "Advanced latte art: heart, tulip, rosetta and swan", "Café management: menu engineering, café planning and beverage innovation", "Speed and efficiency testing under simulated service conditions"] },
    ] },
    roles: ["Professional Barista", "Café Owner & Entrepreneur", "Specialty Beverage Creator", "Coffee Consultant", "Coffee Quality Assessor", "Coffee Roaster", "Mobile Coffee Entrepreneur", "Beverage Innovation Specialist", "Espresso Machine Technician", "Coffee Brand Marketing", "Coffee Quality Cupper", "Coffee Shop Operations Manager", "Coffee Brand Ambassador", "Barista Trainer & Educator", "Sustainable Coffee Sourcing Specialist"], asks: baristaAsked,
  },
};
export const programmePages = short.map((p) => ({ ...p, ...more[p.id], photo: p.photo, alt: p.alt, grade: p.level, slug: p.href.split("/").pop()! }));
export const progs = short;
