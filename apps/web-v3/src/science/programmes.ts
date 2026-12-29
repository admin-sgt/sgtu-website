/**
 * The faculty's 13 programmes: names and durations from the site's shared list
 * (data/programmes.ts); eligibility, subjects, fees and careers from each programme's own
 * page on sgtuniversity.ac.in/science/programmes, read 29 Dec 2026.
 */
import { programmes as all } from "@/data/programmes";
import type { DeptId } from "./content";
import { courses, type Course } from "./courses";

type Detail = { dept: DeptId; fee: string; eligibility: string; subjects: string[]; careers: string[] };
/** Each programme's moving picture, in Motif.astro. */
const motifs: Record<string, string> = {
  "bsc-in-forensic-science": "Fs", "msc-in-forensic-science": "Fm", "msc-digital-forensics": "Di",
  "mba-forensic-accounting-and-fraud-investigation": "Ac", "phd-in-forensic-science": "Fr",
  "bsc-in-statistics-with-data-science": "St", "msc-in-data-science": "Da", "phd-in-mathematics": "Ma",
  "phd-in-physics": "Ph", "phd-in-chemistry": "Ch", "msc-in-environmental-science": "Es",
  "pg-diploma-in-environmental-sustainability-and-climate-resilience": "Cr", "phd-in-environmental-science": "En",
};
const msc = "A Master of Science in the subject with at least 55%, and a 5% relaxation for SC, ST and EWS candidates.";
const detail: Record<string, Detail> = {
  "science-bsc-in-forensic-science": { dept: "forensic", fee: "₹1,75,000", eligibility: "10+2 with physics, chemistry and biology or mathematics, and at least 60%. English as a main subject.", subjects: ["Crime scene management", "Forensic chemistry and toxicology", "Biology and serology", "Digital forensics", "Legal aspects"], careers: ["Forensic scientist", "Crime scene investigator", "Crime laboratory analyst", "Forensic auditor"] },
  "science-bsc-in-statistics-with-data-science": { dept: "mathematics", fee: "₹1,50,000", eligibility: "10+2 with mathematics as a compulsory subject, and at least 60%.", subjects: ["Sampling", "Multivariate analysis", "R and Python", "Machine learning", "Time series and forecasting", "SQL"], careers: ["Data scientist", "Statistician", "Machine learning engineer", "Quantitative analyst"] },
  "science-msc-in-forensic-science": { dept: "forensic", fee: "₹1,50,000", eligibility: "B.Sc. in forensic science or another relevant science, nursing, pharmacy, BCA, engineering or B.Sc. LL.B. degree, with at least 55%.", subjects: ["Forensic biology", "Toxicology", "Ballistics", "Serology", "Crime scene investigation", "Forensic psychology"], careers: ["Forensic toxicologist", "Ballistic expert", "Crime scene examiner", "Forensic psychologist"] },
  "science-msc-in-environmental-science": { dept: "environment", fee: "₹1,20,000", eligibility: "B.Sc. in environmental, life, agricultural or non-medical science, or B.Tech. in environmental, civil or chemical engineering, with at least 50% (45% for SC candidates of Haryana).", subjects: ["Environmental biogeochemistry", "Industrial ecology", "Remote sensing and GIS", "Green economy", "Climate adaptation"], careers: ["Environmental scientist", "Environmental auditor", "Water resource specialist", "Conservation hydrologist"] },
  "science-msc-digital-forensics": { dept: "forensic", fee: "₹1,60,000", eligibility: "B.Sc. in forensic science, computer science, IT or electronics, B.Tech. in IT or CSE, BCA, bioinformatics or B.Sc. LL.B., with at least 55%.", subjects: ["Digital forensic techniques", "Cyber threat intelligence", "Cryptography", "Incident response", "Forensic report writing"], careers: ["Cybercrime investigator", "Malware analyst", "Incident response specialist", "Ethical hacker"] },
  "science-mba-forensic-accounting-and-fraud-investigation": { dept: "forensic", fee: "₹2,00,000", eligibility: "A bachelor's degree in forensic science, commerce, management, science, engineering, law, pharmacy or another relevant subject, with at least 55%.", subjects: ["Forensic accounting", "Fraud detection", "Financial statement analysis", "Corporate governance", "Cyber-enabled crime"], careers: ["Forensic accountant", "Fraud investigator", "Financial crime analyst", "Risk and compliance manager"] },
  "science-msc-in-data-science": { dept: "mathematics", fee: "₹1,50,000", eligibility: "A bachelor's degree in any discipline with mathematics, statistics or computer science in at least one semester, and at least 55%.", subjects: ["Statistical learning", "Advanced Python", "Deep learning", "SQL and NoSQL", "Generative AI", "Applied project"], careers: ["Data scientist", "AI engineer", "Machine learning engineer", "Business intelligence analyst"] },
  "science-phd-in-physics": { dept: "physics", fee: "₹1,50,000", eligibility: msc, subjects: ["Quantum mechanics", "Condensed matter", "Electromagnetism", "Statistical mechanics", "High-energy physics"], careers: ["Research scientist", "Professor", "Physics consultant", "Quantitative analyst"] },
  "science-phd-in-chemistry": { dept: "chemistry", fee: "₹1,50,000", eligibility: msc, subjects: ["Organic", "Inorganic", "Physical", "Analytical", "Industrial chemistry"], careers: ["Research scientist", "Analytical chemist", "Process development engineer", "Government scientist"] },
  "science-phd-in-mathematics": { dept: "mathematics", fee: "₹1,50,000", eligibility: "A master's degree in mathematics with at least 55%.", subjects: ["Algebra", "Analysis", "Geometry", "Applied mathematics"], careers: ["Mathematician", "Statistician", "Financial analyst", "Government economist"] },
  "science-phd-in-environmental-science": { dept: "environment", fee: "₹1,50,000", eligibility: msc, subjects: ["Environmental research", "Analytical tools and field methods", "Ecology and policy"], careers: ["Hydrologist", "Forest carbon specialist", "Catastrophe risk modeller", "Environment journalist"] },
  "science-phd-in-forensic-science": { dept: "forensic", fee: "₹1,50,000", eligibility: msc, subjects: ["Forensic toxicology", "DNA analysis", "Ballistics", "Crime scene reconstruction"], careers: ["Forensic consultant", "Forensic anthropologist", "Forensic toxicologist", "Lecturer"] },
  "science-pg-diploma-in-environmental-sustainability-and-climate-resilience": { dept: "environment", fee: "₹1,00,000", eligibility: "A degree in any discipline from a recognised university. Science and non-science graduates are both welcome.", subjects: ["Climate science", "ESG frameworks", "Carbon accounting and markets", "Environmental law", "Resilience planning"], careers: ["ESG analyst", "Climate policy advisor", "Carbon market analyst", "Climate risk analyst"] },
};

export type Programme = Detail & Omit<Course, "careers"> & { /** All of them; `careers` has the first few. */ leads: string[]; motif: string; id: string; level: "ug" | "pg" | "phd" | "short"; degree: string; subject: string; duration: string; note?: string; href: string };
export const programmes: Programme[] = all
  .filter((p) => p.school === "science" && detail[p.id])
  .map((p) => {
    const id = p.id.replace("science-", "");
    return { id, level: p.level as Programme["level"], degree: p.degree, subject: p.subject, duration: p.duration, note: p.tags?.[0], href: `/science/programmes/${id}`, motif: motifs[id], ...courses[id], leads: courses[id].careers, ...detail[p.id] };
  });

export const levels = [
  { id: "ug", label: "Bachelor's" },
  { id: "pg", label: "Master's" },
  { id: "phd", label: "Doctoral" },
  { id: "short", label: "Diploma" },
] as const;
