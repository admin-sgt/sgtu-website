/**
 * Content for the School of Engineering & Technology home page.
 *
 * Source: sgtuniversity.ac.in/engineering and the pages under it, read
 * 30 Dec 2026. Facts are as published; testimonials are word for word (cut to
 * whole sentences). Points for the school to confirm before launch:
 * - Founding year: the home page says 2015, the Civil page 2010. Left out.
 * - Programme count: the About page says 26. This site has 19 programme pages.
 * - Regensburg: the partner page's text says "Regensburg University", its logo
 *   is OTH Regensburg, a different institution. Shown as the city only.
 * - Job titles beside the home page testimonials are placeholders on the live
 *   site (lab technician, anaesthesia technician…), so they are not repeated.
 * - The 2026 engineering brochure link is a 404 on the live site. Left out.
 */
import type { ImageMetadata } from "astro";
import { live, site } from "@/data/site";
import { programmeDetails } from "@/data/engineering-programmes";
import robotics from "@/media/engineering/robotics-lab.jpg";
import vlsi from "@/media/engineering/vlsi-lab.jpg";
import cloudLab from "@/media/engineering/cloud-lab.jpg";
import fullStack from "@/media/engineering/full-stack-lab.jpg";
import surveying from "@/media/engineering/surveying.jpg";
import manufacturing from "@/media/engineering/manufacturing-lab.jpg";
import concrete from "@/media/engineering/concrete-lab.jpg";
import ios from "@/media/engineering/ios-lab.jpg";
import ai from "@/media/engineering-ai-lab.jpg";
import ev from "@/media/engineering-ev-lab.jpg";
import shamik from "@/media/engineering/alumni/shamik-singha-roy.jpg";
import kamalesh from "@/media/engineering/alumni/kamalesh-kumar-singh.jpg";
import vinni from "@/media/engineering/alumni/vinni-kadyan.jpg";
import vakul from "@/media/engineering/alumni/vakul-vadhera.jpg";
import mohit from "@/media/engineering/alumni/mohit-malik.jpg";
import sonali from "@/media/engineering/alumni/sonali-jain.jpg";
import daiyanur from "@/media/engineering/alumni/daiyanur-rehman.jpg";
import divya from "@/media/engineering/alumni/divya-chhikara.jpg";

export const eng = (p = "") => live(`/engineering/${p}`);
export const news = (p: string) => eng(`news-and-events/${p}.html`);
export const apply = site.applyUrl;

/** The school's menu, in page order. */
export const contents = [
  { id: "careers", label: "Careers" },
  { id: "departments", label: "Departments" },
  { id: "programmes", label: "Programmes" },
  { id: "labs", label: "Labs" },
  { id: "centres", label: "Centres" },
  { id: "research", label: "Research" },
  { id: "news", label: "News" },
];

export type DeptKey = "mech" | "ece" | "cse" | "ca" | "civil";
export type Dept = { key: DeptKey; name: string; short: string; part: string; text: string; labs: string[]; labsLabel: string; href: string; photo: ImageMetadata; alt: string };

/** In the order the machine comes apart. */
export const departments: Dept[] = [
  { key: "mech", name: "Mechanical Engineering", short: "Mechanical", part: "Drive motor",
    text: "Robotics, electric vehicles and digital manufacturing. Home of the LEADS Centre with FORVIA HELLA and the green hydrogen lab.",
    labs: ["Robotics", "Electric vehicles", "Automation in manufacturing", "SMC", "Workshop technology", "Internal combustion engines", "Advanced graphics design"], labsLabel: "Labs",
    href: eng("departments/mechanical-engineering.html"), photo: robotics, alt: "Students programming an industrial robot arm in the Robotics Lab" },
  { key: "ece", name: "Electronics & Communication", short: "Electronics", part: "Control unit",
    text: "Chip design, embedded systems and communications, with a B.Tech. route dedicated to VLSI and a design lab that opened in November 2025.",
    labs: ["VLSI design", "IoT and embedded systems", "Communication systems", "Measurement and instrumentation", "Digital electronics"], labsLabel: "Labs",
    href: eng("departments/electronics-and-communications.html"), photo: vlsi, alt: "Students working on a chip layout in the VLSI Design Lab" },
  { key: "cse", name: "Computer Science & Engineering", short: "Computer Science", part: "AI computer",
    text: "Artificial intelligence, cyber security, cloud and full stack development: how a machine makes sense of what is around it.",
    labs: ["Machine learning", "Data science", "Cloud computing", "Cyber security", "iOS", "Java"], labsLabel: "Labs",
    href: eng("departments/computer-science.html"), photo: cloudLab, alt: "Students at workstations in the Cloud Computing Lab" },
  { key: "ca", name: "Computer Applications", short: "Applications", part: "Driver display",
    text: "The software people actually touch, and the logic and data beneath it. BCA, MCA and Ph.D.",
    labs: ["AI and machine learning", "Cloud computing", "Cyber security", "Full stack web development", "Data science"], labsLabel: "Specialisations",
    href: eng("departments/computer-applications.html"), photo: fullStack, alt: "Students in the Full Stack Web Development Lab" },
  { key: "civil", name: "Civil Engineering", short: "Civil", part: "The road it needs",
    text: "Smart infrastructure, sustainable construction and transport systems, with a materials centre set up alongside UltraTech Cement.",
    labs: ["Surveying", "Transportation engineering", "Construction engineering", "Environmental engineering"], labsLabel: "Labs",
    href: eng("departments/civil-engineering.html"), photo: surveying, alt: "Civil engineering students learning to use a total station" },
];

/* ── Programmes ───────────────────────────────────────────────────── */
const meta: Record<string, [DeptKey, string]> = {
  "b-tech-in-computer-science-and-engineering": ["cse", "B.Tech. Computer Science & Engineering"],
  "btech-cse-in-artificial-intelligence": ["cse", "B.Tech. Artificial Intelligence"],
  "btech-cse-in-artificial-intelligence-and-data-science": ["cse", "B.Tech. AI & Data Science"],
  "btech-cse-software-product-engineering-wip": ["cse", "B.Tech. CSE, Software Product Engineering"],
  "m-tech-in-computer-science-and-engineering": ["cse", "M.Tech. Computer Science & Engineering"],
  "phd-in-computer-science-and-engineering": ["cse", "Ph.D. Computer Science & Engineering"],
  "b-tech-in-mechanical-engineering": ["mech", "B.Tech. Mechanical Engineering"],
  "m-tech-in-mechanical-engineering": ["mech", "M.Tech. Mechanical Engineering"],
  "phd-in-mechanical-and-engineering": ["mech", "Ph.D. Mechanical Engineering"],
  "b-tech-in-electronics-and-communication-engineering": ["ece", "B.Tech. Electronics & Communication"],
  "b-tech-in-electronics-and-communication-engineering-vlsi": ["ece", "B.Tech. Electronics & Communication, VLSI"],
  "m-tech-electronics-communication-engineering": ["ece", "M.Tech. Electronics & Communication"],
  "phd-in-electronics-and-communication-engineering": ["ece", "Ph.D. Electronics & Communication"],
  "bca-in-computer-application": ["ca", "BCA (Honours / Honours with Research)"],
  "mca-master-of-computer-applications": ["ca", "MCA"],
  "phd-in-computer-applications": ["ca", "Ph.D. Computer Applications"],
  "b-tech-in-civil-engineering": ["civil", "B.Tech. Civil Engineering"],
  "m-tech-in-civil-engineering": ["civil", "M.Tech. Civil Engineering"],
  "phd-in-civil-engineering": ["civil", "Ph.D. Civil Engineering"],
};
export const levels = ["Undergraduate", "Postgraduate", "Doctorate"] as const;
export const programmes = Object.entries(meta).map(([slug, [dept, name]]) => {
  const d = programmeDetails.find((p) => p.slug === slug);
  if (!d) throw new Error(`Programme page missing: ${slug}`);
  return { slug, dept, name, level: d.level, duration: d.duration, tagline: d.tagline, focus: d.specialisations ?? [], href: `/engineering/programmes/${slug}` };
});

/* ── Labs ─────────────────────────────────────────────────────────── */
export const labs = [
  { name: "Advanced Manufacturing", photo: manufacturing, alt: "Two students set up a large laser cutting machine", text: "Digital and additive manufacturing, for prototypes and research." },
  { name: "Artificial Intelligence", photo: ai, alt: "Students at rows of computers in the AI lab", text: "Where models are built, trained and tested." },
  { name: "Concrete Technology", photo: concrete, alt: "Two students test the strength of concrete cubes with a hand-held instrument", text: "Mixes and materials, tested before anyone builds with them." },
  { name: "EV", photo: ev, alt: "Two students assemble an orange electric kart on the workshop floor", text: "Batteries, motors and the vehicle around them." },
  { name: "iOS", photo: ios, alt: "Students working at a long bench of iMacs", text: "App development for Apple devices." },
];

/* ── Research ─────────────────────────────────────────────────────── */
export const research: [string, DeptKey[]][] = [
  ["Artificial intelligence and ML", ["cse", "ca", "mech", "civil"]], ["VLSI design", ["ece"]], ["Robotics", ["mech"]], ["Advanced construction materials", ["civil"]],
  ["Generative AI", ["cse"]], ["Green energy", ["mech"]], ["Cyber security", ["cse", "ca"]], ["Smart infrastructure", ["civil"]], ["IoT and embedded systems", ["ece"]],
  ["Finite element analysis", ["mech"]], ["Data science", ["cse", "ca"]], ["Geospatial technologies", ["civil"]], ["AR and VR", ["cse"]],
  ["Vibration and condition monitoring", ["mech"]], ["Transportation systems", ["civil"]],
];

/* ── Industry ─────────────────────────────────────────────────────── */
export const degreePartners = [
  ["Microsoft and byteXL", "B.Tech. CSE in AI & ML"],
  ["Xebia", "B.Tech. CSE in Data Science, and in DevOps"],
  ["HCL GUVI", "B.Tech. CSE in Full Stack Web Development"],
  ["Wissenhive", "B.Tech. CSE in Cyber Security"],
  ["Kalvium", "B.Tech. CSE in Software Product Engineering"],
];
export const industryLogos = [["abb.webp", "ABB"], ["ibm.webp", "IBM"], ["honda.webp", "Honda"], ["ictacademy.webp", "ICT Academy"], ["iet.webp", "The IET"], ["iucee.webp", "IUCEE"], ["uipath.webp", "UiPath"], ["celonis.webp", "Celonis"], ["samatrix.webp", "Samatrix"], ["weather.webp", "The Weather Company"], ["suvastika.webp", "Su-vastika"]];


/* ── Placements and alumni ────────────────────────────────────────── */
/** Photographs from the school's Training and placement page, where each is published beside the name. */
export const offers: { lakh: string; company: string; name: string; course: string; photo: ImageMetadata }[] = [
  { lakh: "30", company: "SMEC India", name: "Shamik Singha Roy", course: "M.Tech. Civil", photo: shamik },
  { lakh: "23", company: "SA Infrastructure", name: "Kamalesh Kumar Singh", course: "M.Tech. Civil", photo: kamalesh },
  { lakh: "15", company: "American Express", name: "Vinni Kadyan", course: "B.Tech. CSE", photo: vinni },
  { lakh: "12", company: "Publicis Sapient", name: "Vakul Vadhera", course: "B.Tech. CSE", photo: vakul },
  { lakh: "11", company: "NHAI (North)", name: "Mohit Malik", course: "M.Tech. Civil", photo: mohit },
  { lakh: "10", company: "Crowe", name: "Sonali Jain", course: "B.Tech. CSE", photo: sonali },
  { lakh: "8.6", company: "WSP", name: "Md. Daiyanur Rehman", course: "M.Tech. Civil", photo: daiyanur },
  { lakh: "8", company: "AVL Big Data India", name: "Divya Chhikara", course: "B.Tech. CSE", photo: divya },
];
/** File, name, and a height in px that gives every logo about the same visual weight. */
export const recruiters: [string, string, number][] = [["amazon.svg", "Amazon", 52], ["tcs.svg", "Tata Consultancy Services", 46], ["adobe.svg", "Adobe", 48], ["infosys.svg", "Infosys", 57], ["accenture.svg", "Accenture", 48], ["samsung.svg", "Samsung", 37], ["cognizant1.svg", "Cognizant", 39], ["ibm.svg", "IBM", 59], ["wipro.svg", "Wipro", 78], ["hcltech.svg", "HCLTech", 40], ["americanexpress.svg", "American Express", 78], ["deloitte2.svg", "Deloitte", 41], ["zomato.svg", "Zomato", 43], ["airtel.svg", "Airtel", 78], ["larsen-toubro.svg", "Larsen & Toubro", 78], ["gmrlogo.svg", "GMR Group", 57], ["tata-projects.webp", "Tata Projects", 47], ["honda.svg", "Honda Cars India", 45], ["marutisuzukilogo1.svg", "Maruti Suzuki", 40], ["infineonlogo.svg", "Infineon", 62], ["hitachi.svg", "Hitachi", 38], ["avl.svg", "AVL", 50], ["honeywelllogo.svg", "Honeywell UOP", 39], ["medtronic3.svg", "Medtronic", 38]];


export const faqs = [
  ["Who can apply for the B.Tech. programmes?", "Class 12 with Physics and Mathematics and at least 45% overall (40% for reserved categories). Mechanical Engineering asks for 60% (55% for reserved categories)."],
  ["Can I join in the second year?", "Yes. Diploma holders and B.Sc. graduates can join the B.Tech. through lateral entry."],
  ["How are the industry-partner B.Tech. CSE degrees different?", "They are all four-year B.Tech. degrees in Computer Science & Engineering. The partner tracks add a specialisation taught with the company's own curriculum, tools and trainers."],
  ["Are scholarships available?", "Yes. Merit scholarships of up to 100% are available, based on your Class 12 marks, CUET percentile or sports achievements."],
];
