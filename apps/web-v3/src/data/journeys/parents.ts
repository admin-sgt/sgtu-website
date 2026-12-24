/**
 * The Parents & Guardians journey: three questions about the child and the
 * family's concerns, a family plan built from the answers, then one decision
 * page: plan the cost, prepare the visit, and book it.
 *
 *   /for/parents          your child → their interest → your concerns → family plan
 *   /for/parents/decide   cost planner → visit checklist → Book a Campus Visit
 *
 * Every fact below is already published on the site (data/admissions.ts,
 * data/site.ts and the home page's proof band); nothing is new. The visit
 * questions are prompts for the family to ask, not claims.
 *
 * INTERIM (confirm with admissions before launch):
 *  - There is no visit-booking system yet, so "Book a Campus Visit" opens
 *    WhatsApp with a ready-written message to the admissions number.
 *  - The cost planner takes the family's own figures from the fee PDFs; it
 *    can prefill them once per-programme fees are published as data.
 */
import { live, site } from "../site";
import { accommodationUrl, applicationFee, contact, scholarshipPolicyUrl, transportUrl } from "../admissions";
import { interests, stages } from "./future-students";

export const parentsPath = "/for/parents";
export const parentsDecidePath = "/for/parents/decide";

/* Question 1: the child's stage. Same ids as the Future Students journey, so a plan can be handed over. */
const childLabels: Record<string, string> = {
  ug: "Finishing Class 12",
  pg: "Has a bachelor's degree",
  phd: "Wants to do research",
  short: "Looking at a short course",
};
export const childStages = stages.map((s) => ({ ...s, label: childLabels[s.id] }));

/* Question 2: what the child enjoys. Same list as Future Students. */
export const childInterests = interests;

export type Concern = {
  id: string;
  label: string;
  hint: string;
  icon: string;
  /** Heading on the family plan. */
  title: string;
  /** Published facts only. */
  facts: string[];
  links: { label: string; href: string }[];
  /** Sent to Erika AI. */
  ask: string;
  /** For the campus visit checklist. */
  questions: string[];
};

/* Question 3: what the family worries about (choose any). */
export const concerns: Concern[] = [
  {
    id: "cost", label: "Fees and scholarships", hint: "What it costs, and how to pay less", icon: "award",
    title: "What it costs, and what helps",
    facts: [
      "Merit scholarships of up to 100%, plus CUET-based, sports and merit-cum-means scholarships.",
      "25% of seats are reserved for Haryana-domiciled students, with fee concessions on a merit-cum-means basis.",
      "Tuition and hostel fees are paid in full each time, not in instalments: online through the ERP portal or by demand draft.",
      `The application fee is ${applicationFee}.`,
    ],
    links: [{ label: "Scholarships", href: "/admissions#fees" }, { label: "Scholarship policy (PDF)", href: scholarshipPolicyUrl }],
    ask: "As a parent, what scholarships and fee concessions could my child get at SGT University, and how are fees paid?",
    questions: [
      "What is the full first-year cost: tuition, hostel, mess, deposits and exam fees?",
      "Which scholarship could my child qualify for, and how is it renewed each year?",
      "Do fees change from year to year?",
      "How is the security deposit refunded?",
    ],
  },
  {
    id: "safety", label: "Safety and wellbeing", hint: "Security, support, ragging", icon: "heart",
    title: "Safety and support",
    facts: [
      "Hostels are guarded 24/7, with security round the clock.",
      "Separate hostels for men and women, on campus.",
      "The Student Welfare Centre supports students, and the university publishes its anti-ragging and grievance procedures.",
      "SGT Hospital, the university's own teaching hospital, is part of the university.",
    ],
    links: [
      { label: "Student Welfare Centre", href: live("/life-at-sgt/student-welfare-centre.html") },
      { label: "Anti-ragging (PDF)", href: live("/assets/docs/website-homepage-antiragging-information-II.pdf") },
      { label: "Grievances", href: live("/grievance-complaints.html") },
    ],
    ask: "As a parent, how does SGT University keep students safe, and what support is there if my child needs help?",
    questions: [
      "Who does my child go to first if something is wrong, day or night?",
      "How are the hostels secured, and what are the in and out timings?",
      "How does the anti-ragging committee work, and how are parents told?",
      "What medical help is there on campus?",
    ],
  },
  {
    id: "living", label: "Hostels and food", hint: "Rooms, mess, day scholars", icon: "building",
    title: "Where your child will live",
    facts: [
      "Separate hostels for men and women on campus, with furnished rooms and air-conditioning if you want it.",
      "Meals in the mess are hygienic and balanced, for every diet, and mess charges are included in the hostel fee.",
      "Staying in the hostel is not compulsory: day scholars can use the university buses.",
    ],
    links: [{ label: "Accommodation", href: accommodationUrl }, { label: "Hostel or day scholar?", href: live("/life-at-sgt/blogs/hostel-vs-day-scholar-cost-wellbeing.html") }],
    ask: "As a parent, what are the hostels and mess like at SGT University, and should my child live on campus?",
    questions: [
      "Can we see a room in the hostel our child would stay in?",
      "How many students share a room, and is AC optional?",
      "What does the mess serve, and how are special diets handled?",
      "How is laundry, Wi-Fi and cleaning arranged?",
    ],
  },
  {
    id: "travel", label: "Getting there", hint: "Buses, distance, visits home", icon: "bus",
    title: "Getting to and from campus",
    facts: [
      "56 bus routes across Delhi, Gurugram and Haryana, 48 of them air-conditioned.",
      "After admission, students choose a route in the ERP portal and get a pass for six months or a year.",
      "The campus is 18 km from IGI Airport.",
    ],
    links: [{ label: "Transport and routes", href: transportUrl }, { label: "Directions", href: site.directionsUrl }],
    ask: "As a parent, which bus routes does SGT University run, and how does my child get a bus pass?",
    questions: [
      "Is there a route near our home, and what time does it leave?",
      "What does the bus pass cost for six months and for a year?",
      "How do students get home on weekends and holidays?",
    ],
  },
  {
    id: "quality", label: "Recognition and quality", hint: "Accreditation, rankings", icon: "check-circle",
    title: "A recognised, accredited university",
    facts: [
      "NAAC A+ accredited.",
      "Recognised by the UGC; approved by the NMC, DCI and INC.",
      "61st in the world for Good Health and Well-being in the Times Higher Education Impact Rankings 2026.",
      "19 faculties and 200+ programmes, from diploma to doctoral.",
    ],
    links: [{ label: "Awards and ranking", href: live("/about/accreditations-ranking.html") }, { label: "Public self-disclosure", href: live("/public-self-disclosure") }],
    ask: "As a parent, which approvals and accreditations does my child's programme at SGT University have?",
    questions: [
      "Which regulator approves this programme, and is that approval current?",
      "Who will teach my child, and how many students are in a class?",
      "How are students mentored and how is attendance shared with parents?",
    ],
  },
  {
    id: "careers", label: "Jobs after the degree", hint: "Placements, internships", icon: "arrow-up-right",
    title: "Where it leads",
    facts: [
      "15,000+ alumni: clinicians, engineers, lawyers and founders.",
      "Placements are run by the Corporate Resource Centre.",
    ],
    links: [{ label: "Career paths", href: "/admissions#careers" }, { label: "Placements", href: live("/corporate-resource-center.html") }],
    ask: "As a parent, what placement and internship support does SGT University give, and where do graduates work?",
    questions: [
      "What were last year's placement figures for this programme, and how are they counted?",
      "Which companies recruit from this programme?",
      "Are internships part of the course, and who arranges them?",
    ],
  },
  {
    id: "admission", label: "The admission process", hint: "Eligibility, documents, dates", icon: "file",
    title: "How admission works",
    facts: [
      "Your child can apply before final results and get a provisional offer.",
      "Medical and dental seats (MBBS, BDS, BAMS, MD, MS, MDS) are filled through NEET counselling.",
      `The Admission Cell is open ${contact.hours}, and walk-ins are welcome.`,
      "Original documents are needed to confirm the seat.",
    ],
    links: [{ label: "Routes into SGTU", href: "/admissions#routes" }, { label: "Documents to bring", href: "/admissions#documents" }],
    ask: "As a parent, how does admission to SGT University work, and which documents does my child need?",
    questions: [
      "What is the eligibility for this programme, and is there an entrance test?",
      "What are the deadlines for this intake?",
      "Which original documents should we bring to confirm the seat?",
    ],
  },
];

/* The cost planner on the decision page. Amounts are the family's own, from the fee PDFs. */
export const costFields = [
  { id: "tuition", label: "Tuition per year", hint: "From the fee structure", yearly: true },
  { id: "hostel", label: "Hostel and mess per year", hint: "0 for a day scholar", yearly: true },
  { id: "transport", label: "Bus pass per year", hint: "If your child travels daily", yearly: true },
  { id: "other", label: "Books, uniform and personal costs per year", hint: "Your estimate", yearly: true },
  { id: "once", label: "One-time charges", hint: "Deposits, admission charges", yearly: false },
];

/** How each interest is named in the visit message. */
export const visitFields: Record<string, string> = {
  care: "health sciences", build: "engineering", ai: "AI and data science", science: "science and agriculture", business: "business and hospitality",
  society: "law, humanities and psychology", create: "media and design", teach: "education",
};

/** WhatsApp message for booking a visit: no personal details, just the field. */
export const visitMessage = (field?: string) =>
  `Hello, we would like to visit SGT University with our child${field ? ` to learn about ${field} programmes` : ""}. Which days and times can we come?`;
export const whatsappLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
