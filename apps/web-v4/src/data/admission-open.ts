/**
 * Admissions campaign landing page (/admission-open), modelled on the section
 * structure of admission-open.sgtuniversity.ac.in (read 15 Dec 2026): hero with
 * the enquiry form, rankings, degree finder, about and figures, international
 * collaborations, placements, why SGT, campus life, alumni, admission process,
 * FAQs, then a closing call to enquire.
 *
 * Rankings, figures, "Why SGT" and the FAQs are taken from that page. Where it
 * disagrees with the rest of v3, v3's data wins (partner count: data/home.ts).
 */
import { site } from "./site";

export const session = "2027-28";

/**
 * NoPaperForms enquiry widget, as embedded on the campaign page. The loader is
 * added by a bundled script (no inline scripts), so a strict CSP must allow
 * NPF_HOST in script-src and frame-src.
 */
export const npf = {
  host: "https://lm4w1o6507.in4.widgets.nopaperforms.com",
  loader: "https://lm4w1o6507.in4.widgets.nopaperforms.com/vemwgts.js",
  widgetId: "396a2b0de002cc51b9569b39930af776",
  height: "640px",
};

/* ── Rankings & accreditations ─────────────────────────────────────── */
export const rankings = [
  { value: "A+", label: "NAAC accreditation", body: "National Assessment and Accreditation Council", hue: "cyan" },
  { value: "35th", label: "National", body: "IIRF University Ranking", hue: "magenta" },
  { value: "601-800", label: "Asia", body: "THE Asia University Rankings", hue: "mint" },
  { value: "1301-1400", label: "Asia", body: "QS Asia University Rankings", hue: "gold" },
  { value: "425th", label: "Southern Asia", body: "QS Asia University Rankings", hue: "sky" },
  { value: "601-800", label: "World", body: "THE Impact Rankings 2026", hue: "purple" },
  { value: "11th", label: "National", body: "India Today, emerging B.Sc. colleges", hue: "sweet" },
  { value: "37th", label: "National", body: "India Today, top dental colleges 2026", hue: "blue" },
];

/* ── Degree finder: faculties by stream ────────────────────────────── */
export type Stream = "non-medical" | "medical";
export const streams: { id: Stream; label: string; hint: string }[] = [
  { id: "non-medical", label: "Non-medical", hint: "Engineering, business, law, design, media, sciences and more" },
  { id: "medical", label: "Medical", hint: "Medicine, dental, nursing, pharmacy and allied health" },
];
/** Health-cluster faculties count as medical, except Behavioural Sciences (as on the campaign page). */
export const streamOf = (slug: string, cluster: string): Stream =>
  cluster === "health" && slug !== "bhs" ? "medical" : "non-medical";

/* ── About ─────────────────────────────────────────────────────────── */
export const about = {
  title: "About SGT University, Gurugram",
  paras: [
    "Established in 2013, SGT University earned NAAC A+ accreditation on its very first attempt. Learning here follows the idea of learning by doing: practical exposure, hands-on work and real-world projects from the first year.",
    "Research facilities, specialised laboratories and centres such as the National Reference Simulation Centre (NRSC), the Atal Community Innovation Centre (ACIC) and the Medical Cobotics Centre (MCC) support research, innovation and entrepreneurship. Several faculty members are on Stanford University's list of the world's top 2% scientists.",
  ],
  figures: [
    { value: "19", label: "Faculties" },
    { value: "200+", label: "Programmes" },
    { value: "275+", label: "Recruiters" },
    { value: "₹42 LPA", label: "Highest package" },
    { value: "100+", label: "Startups incubated" },
    { value: "6", label: "Libraries" },
  ],
};

/* ── Placements ────────────────────────────────────────────────────── */
export const placements = [
  { value: "100%", label: "Placement support" },
  { value: "275+", label: "Recruiters" },
  { value: "₹42 LPA", label: "Highest package" },
];

/* ── Why SGT ───────────────────────────────────────────────────────── */
export const reasons = [
  { tag: "Accreditation", title: "Youngest NAAC A+ university", text: "One of India's youngest multidisciplinary universities to hold a NAAC A+ accreditation.", icon: "award", hue: "cyan" },
  { tag: "Industry partnerships", title: "Industry-partnered labs", text: "Labs set up with Apple, IBM, SAP, Oracle, SMC India, the UNESCO Bioethics chair and others.", icon: "building", hue: "magenta" },
  { tag: "Research leadership", title: "Stanford top 2% scientists", text: "Several faculty members are on Stanford University's global list of the top 2% scientists.", icon: "flask", hue: "mint" },
  { tag: "Startups", title: "Government-supported incubation", text: "Students build and scale their own startups: more than 100 have been incubated so far.", icon: "rocket", hue: "gold" },
  { tag: "AI & robotics", title: "Cobotics centre with IIT Delhi", text: "A joint venture with IIT Delhi in surgical robotics, AI and clinical research.", icon: "sparkles", hue: "sky" },
  { tag: "Healthcare simulation", title: "National Reference Simulation Centre", text: "Simulation-based training for doctors, nurses and allied health professionals.", icon: "hospital", hue: "purple" },
  { tag: "Research", title: "Research and innovation", text: "₹13 crore+ in extramural grants, 10,000+ publications and 600+ patents.", icon: "book-open", hue: "sweet" },
  { tag: "Technology", title: "Synergy techno-fest", text: "One of North India's largest innovation and technology festivals, held on campus every year.", icon: "tools", hue: "blue" },
  { tag: "Alumni", title: "15,000+ alumni", text: "Graduates working across India, the US, the UK, Canada, Dubai, Kuwait and beyond.", icon: "globe", hue: "cyan" },
];

/* ── Admission process ─────────────────────────────────────────────── */
export const steps = [
  { title: "Enquire", text: "Fill in the enquiry form or call the toll-free number." },
  { title: "Get counselling", text: "A counsellor talks you through programmes, eligibility, fees and scholarships." },
  { title: "Apply", text: "Fill in the application form online, or on campus at the Admission Cell." },
  { title: "Personal interview", text: "Meet the faculty. Some programmes also use JEE Main, CAT/MAT, NEET or the university's entrance test." },
  { title: "Reserve your seat", text: "Pay the seat reservation fee to confirm your place." },
  { title: "Submit documents", text: "Complete document verification and you are ready to join." },
];

/* ── FAQs ──────────────────────────────────────────────────────────── */
export const faqs = [
  { q: "Is SGT University NAAC accredited?", a: "Yes. SGT University is accredited with an A+ grade by NAAC (National Assessment and Accreditation Council)." },
  { q: "Where is SGT University?", a: `The campus is on ${site.address[0]}, ${site.address[1]}, in Delhi NCR.` },
  { q: "What courses does SGT University offer?", a: "200+ programmes across 19 faculties, including MBBS, BDS, BAMS, B.Sc. Nursing, BPT, B.Pharm, B.Tech, BCA, BBA, MBA, BA LLB, BJMC, B.Sc. Agriculture and B.Ed, with postgraduate and Ph.D. programmes." },
  { q: "How do I get admission to MBBS or BDS?", a: "Admission to MBBS and BDS is through NEET UG and the applicable state or national counselling. You need Class 12 with Physics, Chemistry and Biology. A counsellor can guide you through each step." },
  { q: "What is the admission process for other courses?", a: "Enquire, get counselling, fill in the application form online or on campus, attend a personal interview, reserve your seat and complete your documents. Some programmes also consider JEE Main (B.Tech), CAT/MAT (MBA) or the university's entrance test." },
  { q: "Does SGT University offer scholarships?", a: "Yes, under the scholarship policy for each academic year. Your counsellor can tell you which merit or category scholarships you may qualify for." },
  { q: "What are placements like?", a: "Students get 100% placement support, with 275+ recruiters and a highest package of ₹42 LPA. Recruiters include Amazon, Google, Deloitte, Infosys, TCS, EY, Fortis and Medanta." },
  { q: "Are there separate hostels for boys and girls?", a: "Yes. Separate hostels with Wi-Fi, 24/7 security and recreation areas." },
];
