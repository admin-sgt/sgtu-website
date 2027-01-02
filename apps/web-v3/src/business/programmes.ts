/**
 * What each programme page says. Keyed by id in data/programmes.ts, which gives the degree, subject and address.
 *
 * Sources, read 29 Dec 2026:
 * - Each programme's page, sgtuniversity.ac.in/cm/programmes/. Facts unchanged; the text is shortened. Its market forecasts are left out.
 * - Subjects by semester: the syllabus PDFs those pages link to. BBA in Business Analytics, Health Care, Entrepreneurship and Digital
 *   Marketing, 2025-26; BBA in Logistics; the integrated programme's structure, 2025-26; the MBA scheme "2022-23 onwards".
 *   The other programmes have none published, so theirs are the areas their own page names.
 * - Scholarship Policy 2026-27, version 1.0, valid from 4 Dec 2025, and the admission procedure 2026-27.
 *
 * To confirm with the school:
 * - BFSI: the page asks for 55% under Eligibility and for 50% in its questions. We say 55%, and leave that question out.
 * - The integrated programme takes five years on its page and is called "Four-Year, 2025-2029" in its structure PDF. We say five.
 * - Logistics and Entrepreneurship take three years on their pages, but their syllabuses go on to a fourth, Honours year. We say three.
 * - Ph.D.: ₹1,50,000 is "per annum" in one place and "per semester" in another. We say a year, as the fee structure does.
 * - B.Com. (International Accounting): what the extra ₹40,000 in the first year is for.
 */
import { words, wordsOfEach } from "@/lib/cms";
import type { ImageMetadata } from "astro";
import type { FaqBlock } from "@/data/schools/types";
import { programmes } from "@/data/programmes-live";
import { article } from "./articles";
import accounting from "@/media/schools/business/programmes/accounting.webp";
import analytics from "@/media/schools/business/programmes/analytics.webp";
import bcom from "@/media/schools/business/programmes/b-com.webp";
import bba from "@/media/schools/business/programmes/bba.webp";
import bfsi from "@/media/schools/business/programmes/bfsi.webp";
import digitalMarketing from "@/media/schools/business/programmes/digital-marketing.webp";
import fintech from "@/media/schools/business/programmes/fintech.webp";
import integrated from "@/media/schools/business/programmes/integrated.webp";
import logistics from "@/media/schools/business/programmes/logistics.webp";
import mba from "@/media/schools/business/programmes/mba.webp";
import mbaAnalytics from "@/media/schools/business/programmes/mba-analytics.webp";
import mbaHealthcare from "@/media/schools/business/programmes/mba-healthcare.webp";
import phd from "@/media/schools/business/programmes/phd.webp";
import brand from "@/media/schools/business/events/brand-the-unbranded.webp";
import cpr from "@/media/schools/business/events/cpr2.webp";
import dubai from "@/media/schools/business/events/dubai.webp";

type Named = { term: string; text: string };
export type Work = { title: string; text: string; photo: ImageMetadata; href: string; label: string };
type Page = {
  name: string; overview: string; photo: { src: ImageMetadata; alt: string };
  length: string; /** Years it takes, and the year that is optional. */ years: number; maybe?: number;
  fee: string; feePer: string; /** The rest of the account, line by line; the last ones are totals. */ account: { term: string; sum: string; total?: boolean }[]; extra?: string;
  studyTitle: string; study: string;
  /** Subjects semester by semester, where the school publishes them, or else the areas its page names. */
  terms?: string[][]; termsNote?: string; areas?: string[]; electives?: { name: string; papers: string[] }[];
  tools?: string[]; outcomes: string[]; work: Work[];
  entry: string; apply: string[]; scale: "bachelor" | "master" | "phd";
  careers: string[]; faq: FaqBlock["items"]; stages?: Named[]; steps?: Named[];
};

const event = (slug: string, title: string, text: string): Work => {
  const a = article(slug);
  return { title, text, photo: a.photo, href: a.href, label: "Read the story" };
};
const ACCA = "unlocking-global-qualification-with-acca", UPSTOX = "interactive-session-on-basics-of-investing-and-riding-the-market-rollercoaster", BUDGET = "from-job-seekers-to-job-creators", FINTECH = "sgt-university-launches-industry-led-mba-fintech-program", NEURO = "expert-talk-on-the-culture-of-neuromarketing", CONCLAVE = "inspiring-young-minds-towards-innovation-and-leadership", SYNERGY = "synergy-2024-showcasing-creativity-innovation-and-sustainability", META = "hands-on-learning-with-meta-business-suite", INDUCTION = "induction-orientation-program-deeksharambh-2025";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
/** The fee of a bachelor's degree, from what one semester costs. `once` is paid in the first year on top of it. */
const bachelor = (semester: number, four = true, once = 0) => ({
  years: four ? 4 : 3, maybe: four ? 1 : undefined, length: four ? "3 or 4 years" : "3 years, 6 semesters",
  fee: inr(semester), feePer: "a semester", scale: "bachelor" as const,
  account: [
    { term: "A year, two semesters", sum: inr(2 * semester) },
    ...(once ? [{ term: "In the first year only", sum: inr(once) }] : []),
    { term: "Three years", sum: inr(6 * semester + once), total: true },
    ...(four ? [{ term: "Four years, with Honours", sum: inr(8 * semester + once), total: true }] : []),
  ],
  entry: "10+2, any stream, 60%", apply: ["10+2 from a recognised board", "60% in aggregate", "English as one of the main subjects"],
});
/** Master's fees are published by the year. */
const master = (year: number) => ({
  years: 2, length: "2 years, 4 semesters", fee: inr(year), feePer: "a year", scale: "master" as const,
  account: [{ term: "Two years", sum: inr(2 * year), total: true }],
  entry: "Any degree, 55%", apply: ["A bachelor’s degree in any subject", "55% in graduation", "Admission on merit, with a personal interview. CAT, MAT, XAT and CMAT scores are accepted."],
});
const COMMON = "Each semester also has courses you choose from the university’s own lists: multidisciplinary, ability enhancement and value-added courses.";
const MINOR = "Each semester also has a minor and, in the first two years, courses you choose from the university’s own lists: multidisciplinary, ability enhancement and value-added courses.";
const SUMMER = " Summer internships follow the second and fourth semesters.";
const mbaFaq = [
  { q: "Do I need a business degree to apply?", a: "No. A bachelor’s degree in any subject with 55% marks is enough." },
  { q: "Is there an entrance test?", a: "Admission is merit-based and includes a personal interview. CAT, MAT, XAT and CMAT scores are accepted." },
];

const pages: Record<string, Page> = wordsOfEach("business/programmes", {
  "cm-b-com-honours": {
    ...bachelor(75000),
    name: "Bachelor of Commerce",
    overview: "Accounting, finance and business law, with newer subjects such as digital finance, forensic accounting and financial analytics. It leads to work, or on to an MBA, CA, CS, CMA, CFA or CPA.",
    photo: { src: bcom, alt: "A student in a blazer presents current assets to the class" },
    studyTitle: "The books, and what they tell you",
    study: "Tally and Advanced Excel certifications are part of the curriculum, with internships and workshops led by people from commerce and finance.",
    areas: ["Accounting and economics", "Business and corporate law", "Cost accounting", "Taxation", "Banking operations", "Financial management", "Digital finance", "Forensic accounting", "Financial analytics", "Financial modelling"],
    tools: ["Tally", "Advanced Excel"],
    outcomes: ["Build core knowledge in accounting, economics, business principles and communication.", "Understand business laws, corporate governance, financial analysis and reporting.", "Apply cost accounting methods and managerial decision-making techniques.", "Learn taxation frameworks, banking operations and international business strategies.", "Develop financial analysis, business analytics and digital finance skills.", "Bring strategy, leadership and professional preparation together for a career or further study."],
    work: [
      event("cost-accounting-concept-calculation", "What a thing really costs", "Mr. Manish Kandpal, Vice Chairman of NIRC ICMAI, on cost accounting in real businesses."),
      event("workshop-on-gst-2-in-action", "GST, as it is filed", "A company secretary on compliance and the new reforms, with case studies."),
      event("financial-modelling-session", "A model in Excel, step by step", "Valuation, mergers and forecasting with a working financial analyst."),
    ],
    careers: ["Tax Consultant", "Risk Manager", "Corporate Auditor", "Business Analyst", "Equity Research Analyst", "Cost Accountant", "Financial Planner", "Financial Analyst", "E-Commerce Manager", "Finance Manager", "Chartered Accountant", "Company Secretary", "Investment Banker", "Financial Risk Manager", "Management Consultant"],
    faq: [
      { q: "What placement opportunities are available?", a: "Top recruiters include Infosys, Deloitte, IndusInd Bank, IDFC First Bank, Oracle, Perfios, S&P Global Market Intelligence and Concentrix." },
      { q: "Does SGT University offer internship opportunities during the B.Com. programme?", a: "Yes, SGT University emphasises internships and research projects to provide practical exposure and real-world industry experience." },
      { q: "How does the programme prepare students?", a: "Through academic excellence, industry exposure, and a focus on innovation." },
      { q: "Can I study abroad for part of it?", a: "The university has ties for international student exchange with, among others, Utah Tech University and Keele University." },
    ],
  },
  "cm-bcom-hons-international-accounting": {
    ...bachelor(87500, true, 40000),
    name: "Bachelor of Commerce (Hons.) with International Accounting and Finance",
    overview: "A B.Com. (Hons.) together with the global ACCA qualification. It covers IFRS, auditing, taxation and financial reporting, and gives exemptions from up to nine ACCA papers.",
    photo: { src: accounting, alt: "A student in the library with a book on business law" },
    studyTitle: "Two qualifications, one course",
    study: "You prepare for the ACCA papers that remain while you complete the degree.",
    areas: ["Financial accounting", "Business law", "Management accounting", "Financial management", "Taxation", "Auditing and assurance", "Performance management", "IFRS and financial reporting", "Risk management", "Financial analytics", "Strategic leadership"],
    outcomes: ["Build a strong foundation in commerce, financial accounting and business communication.", "Develop knowledge of business law, management accounting and basic financial management.", "Apply intermediate skills in taxation, auditing and performance management.", "Gain advanced understanding of IFRS, financial reporting and risk management.", "Master audit, assurance, financial analytics and practical financial decision-making.", "Demonstrate strategic leadership, complete ACCA preparation and take part in industry placements."],
    work: [
      event(ACCA, "The route to ACCA, explained", "Two managers from ISDC on what the qualification covers and where it takes you."),
      event("cost-accounting-concept-calculation", "Costs, and a career in them", "The Vice Chairman of NIRC ICMAI on cost accounting and careers in it."),
      event("panel-discussion-on-analysis-of-union-budget-2025", "The Budget, line by line", "Chartered accountants and industry leaders on tax reform and GST in the Union Budget 2025."),
    ],
    careers: ["Tax Consultant", "Risk Manager", "Corporate Auditor", "Business Analyst", "Equity Research Analyst", "Cost Accountant", "Financial Planner", "Financial Analyst", "E-Commerce Manager", "Finance Manager", "Chartered Accountant", "Company Secretary", "Investment Banker", "Financial Risk Manager", "Management Consultant"],
    faq: [
      { q: "What is the B.Com. (International Accounting and Finance) programme at SGT University?", a: "It’s a dual qualification programme combining a B.Com. degree with ACCA certification, preparing students for global careers in accounting and finance." },
      { q: "How many ACCA exemptions are offered?", a: "Students can avail themselves of up to 9 paper exemptions, allowing them to fast-track their ACCA qualification." },
      { q: "What are the placement opportunities after the programme?", a: "Students have placement opportunities with top companies such as Deloitte, EY, PwC, KPMG, Perfios, and other leading firms." },
      { q: "Which industries hire graduates of this programme?", a: "Graduates find roles across sectors such as banking, consulting, FMCG, technology, manufacturing, and multinational corporations." },
    ],
  },
  "cm-bba-general": {
    ...bachelor(125000),
    name: "Bachelor of Business Administration",
    overview: "A foundation in management, marketing, finance and entrepreneurship, with business analytics and digital tools beside them. For those who want to see the whole of a business before choosing a part of it.",
    photo: { src: bba, alt: "Two students at a library table, one of them working at a laptop" },
    studyTitle: "Every part of a business",
    study: "You can specialise in Marketing, Finance or Human Resource Management.",
    areas: ["Management principles", "Marketing", "Finance", "Human resource management", "Entrepreneurship", "Business analytics", "Digital tools", "Leadership and communication"],
    outcomes: ["A strong foundation in core business areas like management, finance and marketing.", "The ability to analyse problems and make data-driven decisions.", "Leadership, teamwork and effective communication skills.", "Global exposure and digital proficiency for modern business challenges."],
    work: [
      event("brand-the-unbranded", "Make a brand, then sell it", "Students launched brands of their own at the Marketing Club’s full-day event, before a jury from industry."),
      event(SYNERGY, "Ideas on a stall", "From an investment challenge to a line of herbal products: student projects at Synergy 2024."),
      event("session-on-sensible-leaderships", "Two days on leading people", "A session on sensible leadership, then a workshop on recruiting with AI."),
    ],
    careers: ["Business Analyst", "Marketing Executive", "Financial Advisor", "Operations Manager", "HR Executive", "Entrepreneur", "Management Trainee", "Brand Manager", "Financial Analyst", "Business Development Executive", "Event Manager", "Account Manager", "Human Resources Manager"],
    faq: [
      { q: "What specialisations are available in the BBA programme at SGT University?", a: "SGT University offers specialisations like Marketing, Finance, and Human Resource Management." },
      { q: "Is there any industry exposure during the course?", a: "Yes, students gain industry exposure through internships, live projects, guest lectures, seminars, and industry visits." },
      { q: "What placement support is provided?", a: "The university has a dedicated placement cell that provides training, career counselling, and placement opportunities with reputable companies." },
      { q: "Are scholarships available for BBA students?", a: "Yes, SGT University offers merit-based and need-based scholarships to eligible students." },
    ],
  },
  "cm-bba-bfsi": {
    ...bachelor(175000),
    entry: "10+2, any stream, 55%", apply: ["10+2 from a recognised board", "55% in aggregate", "English as one of the main subjects"],
    name: "Bachelor of Business Administration in Banking, Financial Services and Insurance",
    overview: "Banking, finance, insurance, fintech and risk management, taught through a partnership with Grant Thornton. Internships, live projects and simulations run alongside.",
    photo: { src: bfsi, alt: "A student at her desk in class looks towards the camera" },
    studyTitle: "How money moves, and who looks after it",
    study: "International case studies and ties with Utah Tech University and the University of Kent add a view from outside India.",
    areas: ["Business, accounting and management", "The Indian financial and banking system", "Core banking operations", "Financial services", "Insurance", "Risk management", "Digital finance", "Investment strategies", "Credit management", "Fintech"],
    outcomes: ["Build foundational knowledge in business, accounting and management principles.", "Understand the structure and functioning of the Indian financial and banking system.", "Gain practical insights into core banking operations and financial services.", "Develop skills in risk management, insurance and digital finance technologies.", "Analyse and apply investment strategies and credit management techniques.", "Demonstrate industry readiness through internships and capstone projects."],
    work: [
      event(UPSTOX, "First steps in the market", "A senior research manager from Upstox on investing with discipline."),
      event("money-matters-learning-securities-and-smart-investing", "Securities, explained", "Dr. Mukul Jain on securities, financial markets and planning an investment."),
      event("workshop-on-stock-market-an-ocean-of-opportunity", "Trade without the risk", "Students opened demo accounts and practised equity and derivative trading on virtual platforms."),
    ],
    careers: ["Bank Officer", "Financial Analyst", "Investment Banker", "Risk Manager", "Insurance Underwriter", "Credit Analyst", "Relationship Manager", "Fintech Specialist"],
    faq: [
      { q: "Does the university offer placement support for BBA (BFSI) students?", a: "Yes, SGT University provides strong placement support, with students placed in top companies like HDFC Bank, IndusInd Bank, and S&P Global." },
      { q: "Are internships a part of the curriculum?", a: "Yes, internships and industry projects are integrated into the curriculum to provide hands-on experience in the BFSI sector." },
      { q: "What kind of career opportunities are available after completing this programme?", a: "Graduates can work in roles such as Financial Analyst, Investment Banker, Risk Manager, Relationship Manager, and more in banks, fintech firms, and insurance companies." },
    ],
  },
  "cm-bba-in-analytics": {
    ...bachelor(125000),
    name: "Bachelor of Business Administration in Business Analytics",
    overview: "Business strategy and technology together: how to gather data, read it and act on it. It starts from the beginning, so you need no technical background.",
    photo: { src: analytics, alt: "Students gather round a teacher working at a laptop in the library" },
    studyTitle: "From spreadsheets to machine learning",
    study: "Real-world case studies, internships and live projects run through the course.",
    terms: [
      ["Smart Business Decisions with Data, AI and GenAI", "Business Economics", "Financial Accounting", "Soft Skills for Managers"],
      ["Data Analysis using Python", "Principles of Marketing", "Business Statistics", "Digital Fluency"],
      ["Statistics and Computational Data Analysis", "Data Analytics and Visualization: Tools and Techniques", "Management Concepts and Organizational Behaviour", "Foundation of Spreadsheet", "Internship I"],
      ["Predictive Business Analytics with Generative AI", "Marketing Analytics and Generative AI for Business Impact", "Operations Management", "Human Resource Management"],
      ["Financial Management", "Supply Chain Management", "HR Analytics and Generative AI for People-Centric Decisions", "Generative AI in Finance: Learn, Analyze, Decide", "Data Visualization", "Internship II"],
      ["Risk and Fraud Analytics", "R Programming", "Project and Case Studies", "Machine Learning for Business", "Strategic Management"],
      ["Application of Business Research Methods", "Negotiation Skills", "Digital and Social Media Marketing", "International Business", "Business Ethics and Corporate Governance"],
      ["Change Management", "Big Data and Decisions", "Consumer Behaviour Analytics", "Advance Analytics Projects", "Analytics for Business Decision Making", "Or, with Research: Econometrics and a dissertation"],
    ],
    termsNote: `Syllabus for 2025-26. In the first two years you also choose from the university’s own lists: multidisciplinary, ability enhancement and value-added courses.${SUMMER}`,
    tools: ["SPSS", "Power BI", "Tableau", "Advanced Excel", "Python"],
    outcomes: ["Analyse complex business data with statistical, predictive and data visualisation tools.", "Gain a strong foundation in marketing, finance, operations and management, integrated with analytics.", "Interpret data insights and apply them to real-world business challenges.", "Present data clearly through reports, dashboards and storytelling.", "Understand the ethical use of data: privacy, compliance and responsible decision-making."],
    work: [
      event("data-preparation-workshop", "Clean the data first", "Outliers, pivot tables and conditional formatting: a workshop by the school’s Analytics Association."),
      event("financial-modelling-session", "Numbers that decide", "Building financial models in Excel with an analyst from Gallagher & Mohan."),
      event(META, "Read a live campaign", "Hands-on work with the Meta Business Suite, from setting up ads to following how they do."),
    ],
    careers: ["Data Analyst", "Business Analyst", "Market Research Analyst", "Operations Analyst", "Consultant"],
    faq: [
      { q: "What tools and technologies will I learn during the programme?", a: "Students receive hands-on training in industry-standard tools like SPSS, Power BI, Tableau, Microsoft Excel (Advanced), and introductory exposure to Python for data analysis, along with statistical and predictive modelling techniques." },
      { q: "Is this programme suitable for students without a technical background?", a: "Absolutely. The programme is designed for students from non-technical backgrounds. It introduces technical concepts progressively and focuses on business problem-solving using analytics tools and data-driven strategies." },
      { q: "Does the programme offer internship or live project opportunities?", a: "Yes. SGT University has strong industry collaborations that provide students with internships, live projects, and industrial visits." },
      { q: "What kind of companies hire graduates from this programme?", a: "Firms in IT, finance, e-commerce, consulting, and healthcare. Some of the top recruiters include Deloitte, Infosys, Virtusa, S&P Global Market Intelligence, and Luxoft." },
    ],
  },
  "cm-bba-global-business-management": {
    ...bachelor(100000),
    name: "Bachelor of Business Administration in Global Business Management",
    overview: "Managing across borders: trade policy, global markets and working with people of other cultures. It prepares you for international markets, or for further study abroad.",
    photo: { src: dubai, alt: "Students outside a school of business on the study visit to Dubai" },
    studyTitle: "Business without borders",
    study: "Ties with Utah Tech University, Keele University and the University of Kent are used for exchange, study tours and joint projects.",
    areas: ["International trade policy", "Global markets", "Cross-cultural business strategy", "Leading multicultural teams", "International operations and logistics", "Partnerships across borders"],
    outcomes: ["Understand international trade policies, global markets and cross-cultural business strategies.", "Apply analytical and decision-making skills to real-world global business challenges.", "Lead multicultural teams and communicate across cultural and corporate settings.", "Use hands-on experience from global internships, projects and exchange programmes.", "Manage operations, logistics and partnerships across international boundaries."],
    work: [
      event("dubai-educational-and-industrial-visit", "Business in Dubai, up close", "Universities, a dairy and other industry, on the school’s study visit in 2024."),
      event(NEURO, "A professor from Switzerland", "Prof. Bart F. Norré of the University of Applied Sciences and Arts, Western Switzerland, on neuromarketing."),
      event(ACCA, "Qualifications that travel", "What ACCA is, and where in the world it is recognised."),
    ],
    careers: ["International Business Analyst", "Export-Import Manager", "Global Supply Chain Specialist", "Business Development Manager", "Market Research Analyst"],
    faq: [
      { q: "What is the duration of the BBA (Global Business Management) programme?", a: "The programme is offered for a duration of 3 or 4 years (6 or 8 semesters), depending on the academic path chosen." },
      { q: "What kind of international exposure will I get during the programme?", a: "Students benefit from academic tie-ups with universities like Utah Tech, Keele, and Kent for exchange programmes, study tours, and collaborative projects." },
      { q: "Does the university offer scholarships for this course?", a: "Yes, merit-based scholarships of up to 100% are available based on academic performance, CUET percentile, and achievements in sports." },
    ],
  },
  "cm-bba-logistics-supply-chain-management": {
    ...bachelor(100000, false),
    name: "Bachelor of Business Administration in Logistics and Supply Chain Management",
    overview: "How goods get where they are needed: warehousing, freight, forecasting and trade. Offered with the Logistics Sector Skill Council, with most of the final year spent as an apprentice.",
    photo: { src: logistics, alt: "Three students read a textbook together in the library" },
    studyTitle: "From the warehouse to the port",
    study: "Two years of courses, then a year in which you work and learn at the same time.",
    terms: [
      ["Fundamentals of Logistics", "Materials Management", "Warehousing and Distribution Centre Operations", "Soft Skills for Managers"],
      ["Freight Forwarding (Ocean and Air Cargo)", "Forecasting and Inventory Management", "Surface Transportation", "Digital Fluency"],
      ["MIS for Logistics", "Retail Logistics and E-Commerce", "Liner Logistics", "Foundation of Spreadsheet", "Internship I"],
      ["Port Terminal Logistics", "Specialization module, two courses", "Cost and Management Accounting"],
      ["Apprenticeship I", "One of: Logistics 4.0, Export and Import Documentation, Inland Waterways and Coastal Shipping"],
      ["Apprenticeship II", "One of: Courier, Express and Parcel Services, Multimodal Transportation"],
    ],
    termsNote: "In the first two years you also choose from the university’s own lists: multidisciplinary, ability enhancement and value-added courses.",
    outcomes: ["Apply key principles of logistics, procurement, warehousing and distribution.", "Develop insights into international logistics, trade compliance and cross-border supply chains.", "Use data analytics and forecasting tools to make informed decisions.", "Learn sustainable supply chain practices and ethical frameworks.", "Build practical skills through internships, industry projects, simulations and case studies."],
    work: [
      event("dubai-educational-and-industrial-visit", "See an industry from inside", "Students visited the dairy and industrial sectors in Dubai in 2024."),
      event("cost-accounting-concept-calculation", "Know what it costs to move", "An expert talk on cost control, with cases from many industries."),
      event("viksit-bharat", "Where the country is heading", "An industry meet on growth and skills with, among others, a director of NITI Aayog."),
    ],
    careers: ["Logistics Manager", "Supply Chain Analyst", "Procurement Specialist", "Operations Manager", "Transportation Planner", "Inventory Control Manager"],
    faq: [
      { q: "Does the university offer campus placements in logistics and supply chain companies?", a: "Yes, SGT University offers excellent placement support. Top recruiters include DHL, Delhivery, Blue Dart, Amazon, Flipkart." },
      { q: "Does the programme offer internship opportunities?", a: "Yes, students are encouraged to undertake industry internships to gain real-world experience. The university assists in securing internships with top logistics and supply chain firms." },
      { q: "Is there any relaxation in marks?", a: "Relaxation is applicable as per university norms." },
    ],
  },
  "cm-bba-entrepreneurship-family-business": {
    ...bachelor(100000, false),
    name: "Bachelor of Business Administration in Entrepreneurship and Family Business Management",
    overview: "For those who want to start a business, and those who will take one over. You learn to build a business model, raise and budget money, and plan who comes next in a family firm.",
    photo: { src: brand, alt: "Students behind the tea stall they set up for Brand the Unbranded" },
    studyTitle: "Start one, or carry one on",
    study: "Mentorship and access to incubators help you to develop and launch a venture during the course.",
    terms: [
      ["Introduction to Entrepreneurship", "Business Economics", "Soft Skills for Managers"],
      ["Introduction to Creativity and Innovation", "Principles of Marketing", "Digital Fluency"],
      ["New Venture Planning", "Management Concepts and Organizational Behavior", "Foundation of Spreadsheet", "Internship I"],
      ["Cost and Management Accounting", "Enterprise Beyond Profits", "Human Resource Management"],
      ["Financial Management", "Operations Management", "Sales and Distribution Management", "Managing Family Business Operations", "Internship II"],
      ["Growth Strategies for SMEs", "Advertising and Public Relations", "Succession Planning", "Strategic Management of the Enterprise"],
    ],
    termsNote: `Syllabus for 2025-26. ${MINOR}`,
    outcomes: ["Create and evaluate comprehensive business models.", "Launch and manage entrepreneurial ventures effectively.", "Lead teams and drive innovation in dynamic environments.", "Understand succession planning and family dynamics.", "Gain skills in budgeting, funding and financial decision-making.", "Apply strategic tools to grow and sustain businesses."],
    work: [
      event(CONCLAVE, "Founders in the room", "Founders from Fun2Do Labs, Justbaat AI and Pizza Galleria at the Entrepreneurship Conclave 2025."),
      event("brand-the-unbranded", "Your first customers", "Students pitched and sold their own products for a day, judged by people from industry."),
      event("expert-talk-on-how-entrepreneurship-is-thriving-in-the-new-millennium", "How an opportunity looks", "The CEO of VNS Accessories on spotting an opening and acting on it."),
    ],
    careers: ["Entrepreneur", "Business Consultant", "Startup Founder", "Family Business Manager"],
    faq: [
      { q: "Who should apply for this programme?", a: "This programme is ideal for aspiring entrepreneurs, students from business families, or anyone interested in launching or managing a venture." },
      { q: "Does the programme support launching a startup during the course?", a: "Yes, students receive mentorship, access to incubators, and practical support to develop and launch their own startups as part of the curriculum." },
      { q: "Can I join even if I don’t come from a business background?", a: "Absolutely. The programme is designed to build entrepreneurial and business skills from the ground up, regardless of your background." },
      { q: "Are there internship opportunities during the programme?", a: "Yes, the programme provides opportunities for internships with startups, incubators, and family-run enterprises to gain real-world experience." },
    ],
  },
  "cm-bba-digital-marketing": {
    ...bachelor(100000),
    name: "Bachelor of Business Administration in Digital Marketing",
    overview: "Business management first, with search, social media, content and advertising built on it. You learn the channels, the tools and how to tell whether a campaign has worked.",
    photo: { src: digitalMarketing, alt: "A student takes a marketing textbook from a library shelf" },
    studyTitle: "Be found, be read, be chosen",
    study: "Internships, industry visits and live projects run through the course.",
    terms: [
      ["Introduction to Digital Marketing", "Business Economics", "Soft Skills for Managers"],
      ["Search Engine Optimization", "Principles of Marketing", "Digital Fluency"],
      ["Performance Marketing", "Management Concepts and Organizational Behaviour", "Foundation of Spreadsheet", "Internship I"],
      ["Cost and Management Accounting", "Digital Advertising", "Human Resource Management"],
      ["Financial Management", "Supply Chain Management", "Content and Video Marketing", "Email, Mobile and Affiliate Marketing", "Internship II"],
      ["Social Media Management and Community Building", "ROI Analytics", "Martech and CRM Automation Platforms", "Strategic Management"],
      ["Application of Business Research Methods", "Negotiation Skills", "Web and Mobile Analytics", "Artificial Intelligence in Digital Marketing"],
      ["Change Management", "Big Data and Decisions", "UX/UI Design for Digital Products", "E-commerce Business Strategy", "Or the option with Research"],
    ],
    termsNote: `Syllabus for 2025-26. ${MINOR}${SUMMER}`,
    tools: ["Google Analytics", "Google Ads", "HubSpot", "Canva"],
    outcomes: ["Plan and carry out SEO, SEM and social media strategies.", "Use tools like Google Analytics to drive data-informed decisions.", "Develop engaging content for digital platforms and brand storytelling.", "Gain hands-on experience with tools like Google Ads, HubSpot and Canva.", "Understand global trends and apply digital marketing to help a business grow."],
    work: [
      event(META, "Run a campaign yourself", "Advertising with the Meta Business Suite, led by a digital marketing manager."),
      event("agile-branding-and-social-media-by-vikas-nain", "Your own name is a brand", "The co-founder of The TRIAD on LinkedIn, branding and AI tools."),
      event(NEURO, "Why people buy", "Two days on consumer psychology and what goes on below the surface of a decision."),
    ],
    careers: ["Digital Marketing Manager", "SEO Specialist", "Content Marketer", "Social Media Manager", "PPC Specialist", "Email Marketing Specialist", "Data Analyst", "E-commerce Manager"],
    faq: [
      { q: "Is there industry exposure during the course?", a: "Yes, students participate in internships, industry visits, and live projects with reputed companies." },
      { q: "Are scholarships available for BBA (Digital Marketing) students?", a: "Yes, SGT University offers merit-based and need-based scholarships for eligible students." },
      { q: "Is placement assistance provided after graduation?", a: "Yes, SGT University has a dedicated placement cell that assists students with training and interviews." },
    ],
  },
  "cm-bba-health-care-management": {
    ...bachelor(75000),
    name: "Bachelor of Business Administration in Health Care Management",
    overview: "How hospitals and health systems are run: operations, patient care, policy, quality and digital health, on the same campus as SGT Hospital.",
    photo: { src: cpr, alt: "Students practise CPR on training manikins at a workshop" },
    studyTitle: "Running the place that heals",
    study: "Internships and live projects take you into hospitals, healthcare providers and NGOs.",
    terms: [
      ["Human Biology and Medical Terminology", "Business Economics", "Soft Skills for Managers"],
      ["Introduction to Health Administration", "Principles of Marketing", "Digital Fluency"],
      ["Introduction to Epidemiology and Community Health", "Management Concepts and Organizational Behaviour", "Foundation of Spreadsheet", "Internship I"],
      ["Cost and Management Accounting", "Medical Record Management", "Human Resource Management"],
      ["Financial Management", "Supply Chain Management", "Service Marketing in Health Care", "Health Insurance and Medical Tourism", "Internship II"],
      ["Telemedicine and Digital Health", "Healthcare Policy and Programs", "Healthcare Quality Management", "Strategic Management"],
      ["Application of Business Research Methods", "Healthcare Laws", "Material Planning and Management in Healthcare", "Healthcare Finance and Budgeting"],
      ["Change Management", "Big Data and Decisions", "Global Healthcare", "Disaster Management", "Or, with Research: Global Healthcare and a dissertation"],
    ],
    termsNote: `Syllabus for 2025-26. ${MINOR}${SUMMER}`,
    outcomes: ["Understand the structure and dynamics of healthcare systems and hospital operations.", "Apply business administration principles in a healthcare setting.", "Analyse healthcare policies, quality standards and legal frameworks.", "Integrate technology and digital tools to improve healthcare delivery."],
    work: [
      event("cpr-2025-life-skills-for-tomorrow", "First, the skill that saves a life", "More than 300 students from non-medical schools learned CPR in November 2025."),
      event("future-ready-hr", "Staff a whole organisation", "Two days on an HR system: departments, recruitment, shifts and leave, set up from nothing."),
      event(INDUCTION, "A graduate returns as a director", "Priyanshi Dhingra, director of PROS Healthcare Services, spoke to new students at Deeksharambh 2025."),
    ],
    careers: ["Hospital Management", "Healthcare IT", "Government Health Programmes", "Medical Tourism", "Pharmaceutical Management and Consulting"],
    faq: [
      { q: "Is there any entrance exam required?", a: "Admission is based on 10+2 marks or CUET scores." },
      { q: "Are internships included in the programme?", a: "Yes, internships and live projects with hospitals, NGOs, and healthcare firms are integral to the course." },
      { q: "What are the career options after this course?", a: "Careers in hospital management, healthcare IT, medical tourism, government health programmes, and pharma consulting." },
    ],
  },
  "cm-integrated-mba": {
    name: "Integrated BBA-MBA",
    overview: "A bachelor’s and a master’s degree in five years, without a second admission. You receive the BBA after three years, and both degrees after five.",
    photo: { src: integrated, alt: "Two students in blazers work at a laptop in the library" },
    years: 5, length: "5 years, 10 semesters",
    fee: "₹2,75,000", feePer: "a year", account: [{ term: "Three years, to the BBA", sum: inr(3 * 275000), total: true }, { term: "Five years, to both degrees", sum: inr(5 * 275000), total: true }],
    entry: "10+2, any stream, 60%", apply: ["10+2 from a recognised board", "60% in aggregate", "English as one of the subjects", "Admission on merit"], scale: "bachelor",
    studyTitle: "One path, two degrees",
    study: "Internships, live projects and mentors from industry run beside the courses.",
    terms: [
      ["Managerial Economics", "Management Concepts", "Financial Accounting", "Basic Business Mathematics", "Basics of Entrepreneurship", "Professional Skills I"],
      ["Marketing Management I", "Business Law", "Organizational Behaviour", "Business Environment", "Spreadsheet Modelling", "Business Statistics", "Entrepreneurial Strategy", "Professional Skills II"],
      ["Human Resource Management", "Marketing Management II", "Financial Management", "Production and Operations Management", "Economic Analysis for Business Decisions", "Summer Internship I"],
      ["Operations and Supply Chain Management", "Business Analytics", "International Business", "Business Research Methods", "Intellectual Property Rights and Competition Law", "Banking, Financial Services and Insurance", "Managerial Accounting for Business Decisions"],
    ],
    termsNote: "These are the four semesters the school has published so far, for students who joined in 2025.",
    outcomes: ["Business fundamentals and advanced management in one continuous course.", "Leadership, business ethics and management strategy, practised on live cases and industry projects.", "Experience from internships and from mentors in industry.", "A wider view of business, from exchange programmes and study tours."],
    work: [
      event(INDUCTION, "A first week with industry", "A deputy director at PepsiCo and a graduate turned director spoke at Deeksharambh 2025."),
      event(CONCLAVE, "Hear it from founders", "The Entrepreneurship Conclave 2025, with a panel on technology, AI and starting up."),
      event("placement-bootcamp", "Ready before the interviews", "Résumés, communication and team exercises at the Placement Bootcamp."),
    ],
    careers: ["Business Consultant", "Marketing Manager", "Operations Manager", "Entrepreneur", "Financial Analyst", "Sales Manager", "Brand Manager", "Human Resources Manager", "Supply Chain Manager"],
    faq: [
      { q: "Can I leave after three years?", a: "You are awarded the bachelor’s degree after successfully completing three years, and both the bachelor’s and the master’s degree after five." },
      { q: "How are students admitted?", a: "On merit, with 60% in aggregate in 10+2 and English as one of the subjects." },
      { q: "Which companies recruit from the programme?", a: "Amazon, Deloitte, Infosys, TCS, Accenture, Glenmark, HDFC Bank, ICICI Bank, Bank of America, Cognizant and KPMG, among others." },
    ],
  },
  "cm-mba-general": {
    ...master(500000),
    name: "Master of Business Administration, with two specialisations",
    overview: "The whole of management in the first year, then two fields of your own in the second. For those who want range as well as depth.",
    photo: { src: mba, alt: "Students stand round a colleague working at a laptop in the library" },
    studyTitle: "A year for the whole, a year for your two",
    study: "Case studies, internships, live projects and industry collaborations run through both years.",
    terms: [
      ["Accounting for Managers", "Marketing Management", "Organisational Behaviour", "Managerial Economics", "Business Law", "Corporate Communication", "Business Statistics", "Principles of Management"],
      ["Financial Management", "International Business", "Human Resource Management", "Business Research Methods", "Operations Management", "Operations Research", "Corporate Governance and CSR", "Human Values and Professional Ethics"],
      ["Summer Internship Report", "Business Analytics", "Supply Chain Management", "Electives in your two specialisations"],
      ["Strategic Management", "Entrepreneurship Development", "Dissertation", "Electives in your two specialisations"],
    ],
    termsNote: "From the scheme for students who joined from 2022-23.",
    electives: [
      { name: "Marketing", papers: ["Consumer Behaviour", "Sales and Distribution Management", "Retail Management", "Service Marketing", "Digital and Social Media Marketing", "Customer Relationship Management", "Product and Brand Management", "Integrated Marketing Communication"] },
      { name: "Finance", papers: ["Tax Laws and Planning", "Digital Banking", "Financial Institutions and Services", "Security Analysis and Portfolio Management", "Derivatives Market", "Financial Research Analysis", "Project Finance", "Insurance and Risk Management"] },
      { name: "Human Resources", papers: ["Industrial Relations and Labour Law", "Strategic Human Resource Management", "Talent Acquisition and Management", "HR Audit", "Competency Based Training and Development", "Performance and Compensation Management", "Social Psychology", "Organizational Change and Development"] },
      { name: "Operations", papers: ["Quality Management and Business Excellence", "World Class Manufacturing", "Service Operation Management", "Production Planning Control", "Digital Operations", "Logistics and Transportation Management", "Advanced Operations Management", "Six Sigma and Lean Management"] },
      { name: "International Business", papers: ["Legal Dimensions of International Business", "International Human Resource Management", "International Supply Chain Management and Logistics", "Regional Trade Blocs", "Export and Import Documentation", "International Business Finance", "International Marketing", "International Business Environment and Trade"] },
      { name: "Entrepreneurship", papers: ["Entrepreneurial Strategy", "Lean Start-Up", "Management of Intellectual Property Rights", "Creativity and Innovation", "Entrepreneurial Finance", "Social Entrepreneurship", "Innovation Technology Management", "Project Management"] },
      { name: "Analytics", papers: ["Marketing Analytics", "HR Analytics", "Analytics for Supply Chain", "Artificial Intelligence and Machine Learning", "Business Applications of Blockchain Technologies", "Social Media and Web Analytics", "Healthcare Analytics", "Financial and Credit Risk Analytics"] },
    ],
    outcomes: ["A rounded view of finance, marketing, entrepreneurship, human resources and operations.", "Leadership, communication and decision-making skills.", "Expertise in two areas, which makes you versatile.", "International exposure, through exchange with Utah Tech University, Keele University and others."],
    work: [
      event("future-ready-hr", "A company set up in two days", "Structure, recruitment and leave, on a working HR system with Zimyo."),
      event("what-happens-when-ai-meets-hr", "The people who hire, on stage", "HR leaders from KPMG India, Grant Thornton Bharat, Lumax and Cvent at the HR Meet 2025."),
      event(BUDGET, "Policy, from those who shape it", "The Union Budget Conclave 2026, with the Federation of Indian Industry."),
    ],
    careers: ["Management Consultant", "Financial Analyst", "Marketing Manager", "Human Resources Manager", "Operations Manager", "Business Development Manager", "Data Analyst", "Project Manager", "Brand Manager"],
    faq: [
      ...mbaFaq,
      { q: "Which specialisations can I combine?", a: "Two of marketing, finance, human resources, operations, international business, entrepreneurship and analytics. Ask the school which are running in your year." },
      { q: "Where do graduates work?", a: "In technology, retail, consulting, manufacturing and trading. Recruiters the programme names include Infosys, Cognizant, Wipro, Amazon, Deloitte and Urban Company." },
    ],
  },
  "cm-mba-finance-fintech": {
    ...master(600000),
    name: "Master of Business Administration in FinTech",
    overview: "Finance and the technology that is changing it, designed with Zell Education and with Deloitte as knowledge partner. Live cases, live projects and mandatory internships.",
    photo: { src: fintech, alt: "A student presents the total assets turnover ratio to her class" },
    studyTitle: "Finance, and the code beneath it",
    study: "The curriculum is designed by academics together with specialists from industry.",
    areas: ["Financial markets", "Financial management", "Risk management", "Financial modelling", "Digital banking and neobanking", "Blockchain", "Artificial intelligence in finance", "RegTech", "Financial data analytics"],
    outcomes: ["Join core finance with a working knowledge of financial technology.", "Become proficient in financial modelling, data analytics and FinTech tools.", "Add industry certifications to the degree.", "Understand how digital finance is developing around the world."],
    work: [
      event(FINTECH, "Signed with Deloitte", "How the programme came about, and what Zell Education and Deloitte bring to it."),
      event("financial-modelling-session", "Models that hold up", "Valuation, mergers and forecasting in Excel, with a financial analyst."),
      event(UPSTOX, "Markets, from a broker’s side", "Upstox’s senior manager for research on how to start investing."),
    ],
    careers: ["Financial Analyst", "Investment Banker", "FinTech Consultant", "Financial Advisor", "Risk Manager", "Project Manager", "Private Equity Analyst", "FinTech Business Analyst", "Product Manager (FinTech)", "Credit Risk Analyst"],
    faq: [
      ...mbaFaq,
      { q: "What does Deloitte do in the programme?", a: "Deloitte is its knowledge partner. The programme was designed in partnership with Zell Education." },
      { q: "Who recruits from it?", a: "IndusInd Bank, IDFC First Bank, Perfios, S&P Global Market Intelligence and Deloitte, among others." },
    ],
  },
  "cm-mba-business-analytics": {
    ...master(450000),
    name: "Master of Business Administration in Business Analytics",
    overview: "Business fundamentals and analytics, co-delivered with KPMG in India. You work with SQL, Tableau and Power BI on problems that real businesses have.",
    photo: { src: mbaAnalytics, alt: "Students and a teacher read together round a library table" },
    studyTitle: "Ask better questions of the data",
    study: "Projects, guest lectures and internships come through the academic partnership with KPMG in India.",
    areas: ["Business fundamentals", "Big data", "Machine learning", "Predictive analytics", "Data visualisation", "Blockchain"],
    tools: ["SQL", "Tableau", "Power BI", "Advanced Excel"],
    outcomes: ["Join analytical expertise with leadership skills.", "Use advanced analytics tools with confidence.", "Take on real-world business challenges through projects.", "Guide an organisation towards decisions based on data."],
    work: [
      event("data-preparation-workshop", "Start with clean data", "The school’s Analytics Association on getting raw data ready to use."),
      event("what-happens-when-ai-meets-hr", "AI, and the people it is about", "HR leaders from KPMG India and others at the HR Meet 2025."),
      event(META, "From clicks to conclusions", "Setting up and reading campaigns on the Meta Business Suite."),
    ],
    careers: ["Data Scientist", "Business Analyst", "Strategy Consultant", "Analytics Manager", "Operations Manager"],
    faq: [
      ...mbaFaq,
      { q: "What does KPMG do in the programme?", a: "KPMG in India is the academic partner. The programme is co-delivered with it, with hands-on projects, guest lectures and internships." },
      { q: "Is there international exposure?", a: "The programme offers exposure to global business hubs like Dubai, Singapore, and Malaysia." },
      { q: "Who recruits from it?", a: "S&P Global Market Intelligence, Virtusa, Hexaware, Infosys and Deloitte, among others." },
    ],
  },
  "cm-mba-health-care-management": {
    ...master(350000),
    name: "Master of Business Administration in Health Care Management",
    overview: "Management for hospitals, pharmaceutical companies, insurers and public health, taught beside SGT Hospital. You learn how care is paid for, organised and improved.",
    photo: { src: mbaHealthcare, alt: "Seven students in a meeting round a table with laptops" },
    studyTitle: "The business side of care",
    study: "Internships, live projects and work with hospitals, healthcare providers and NGOs give you experience of the sector.",
    areas: ["Healthcare strategy", "Healthcare finance", "Hospital operations", "Health policy", "Leadership and decision-making", "Emerging trends in healthcare"],
    outcomes: ["A foundation in both healthcare and business management.", "Leadership and decision-making skills for health organisations.", "Experience from hospitals, healthcare providers and NGOs.", "A view of healthcare elsewhere, through exchange and study tours."],
    work: [
      event("cpr-2025-life-skills-for-tomorrow", "Learn what the wards know", "A hands-on CPR workshop with more than 300 students from non-medical schools."),
      event("future-ready-hr", "Shifts, leave and staffing", "Two days setting up an organisation’s HR system from nothing."),
      event(BUDGET, "Health, in the national budget", "Biotechnology and biopharma were among the themes of the Union Budget Conclave 2026."),
    ],
    careers: ["Healthcare Administrator", "Healthcare Consultant", "Pharmaceutical Manager", "Health Policy Analyst", "Health Informatics Manager", "Health Insurance Advisor", "Telemedicine Specialist", "Medical Tourism Manager"],
    faq: [
      ...mbaFaq,
      { q: "Do I need a medical background?", a: "No. Any graduate with 55% marks can apply." },
      { q: "Who recruits from it?", a: "Medanta, BLK-MAX, Max Healthcare, Aakash Healthcare, Cipla and Ozone Pharmaceuticals, among others." },
    ],
  },
  "cm-phd-in-commerce-and-management": {
    name: "Doctor of Philosophy in Management",
    overview: "Independent research in management, with course work first and a supervisor throughout. For those who want to teach, advise or lead with evidence.",
    photo: { src: phd, alt: "Students look at a laptop together at a round table" },
    years: 6, maybe: 3, length: "Typically 3 to 6 years", fee: "₹1,50,000", feePer: "a year", account: [{ term: "Three years", sum: inr(450000), total: true }], scale: "phd",
    studyTitle: "Fields you can research",
    study: "You have the digital library, journals and research software, and a member of the faculty as your guide.",
    areas: ["Marketing", "Finance", "Human Resource Management", "International Business", "Operations Management", "Entrepreneurship"],
    outcomes: ["Develop deep theoretical and practical knowledge in your chosen field of management.", "Gain advanced research skills, including design, data analysis and critical evaluation.", "Contribute original research to the global body of management knowledge.", "Prepare for roles in academia, consulting, policy-making or corporate research."],
    work: [
      event(NEURO, "Research from another continent", "Prof. Bart F. Norré on consumer psychology and subconscious decisions."),
      event("panel-discussion-on-analysis-of-union-budget-2025", "Policy, argued in public", "Industry leaders and academics on the Union Budget 2025."),
      event("session-on-sensible-leaderships", "Leadership as a subject", "A session on wisdom and empathy in leading, and a workshop on AI in recruitment."),
    ],
    entry: "A relevant master’s degree, 55%",
    apply: ["A postgraduate degree in a relevant field", "55% in aggregate", "English as one of the main subjects", "The entrance test or the university’s selection process"],
    careers: ["Professor", "Management Consultant", "Research Analyst", "Corporate Trainer", "Data Scientist", "Policy Analyst", "Entrepreneur"],
    steps: [
      { term: "Apply", text: "Applications close on the second Saturday of July for one batch and of December for the other." },
      { term: "Entrance test", text: "70 multiple-choice questions, half on your subject and half on research methodology. You need 50% to be called for interview. NET, JRF, SLET and M.Phil. holders are exempt." },
      { term: "Interview", text: "Present your research interest to the Research Advisory Committee. The test counts for 70% of the merit list and the interview for 30%." },
      { term: "Counselling", text: "Bring original marksheets, degrees and certificates, and a no-objection certificate if you are employed." },
    ],
    stages: [
      { term: "Course work", text: "At least one semester, 12 credits: research methodology and publication ethics, statistics and computing, and a subject paper." },
      { term: "A plan and a supervisor", text: "Submit your research plan within a month of finishing. The committee confirms your supervisor." },
      { term: "Research", text: "A progress report every six months, and training in teaching." },
      { term: "Pre-Ph.D. seminar", text: "Present the finished work, and correct the thesis in the light of what you hear." },
      { term: "Thesis and viva", text: "Your supervisor and at least two outside examiners read the thesis. You then defend it in public." },
    ],
    faq: [
      { q: "What is the duration of the Ph.D. in Management programme?", a: "The typical duration is 3 to 6 years, depending on the progress of the candidate’s research work and completion of all academic requirements." },
      { q: "What kind of support is provided for research?", a: "SGT offers access to digital libraries, journals, research software, and faculty mentorship." },
      { q: "Are scholarships or assistantships available?", a: "Yes, merit-based scholarships and research assistantships are offered to eligible candidates." },
      { q: "What career opportunities are available after completing the Ph.D.?", a: "Graduates can pursue careers as university faculty, research analysts, policy advisors, consultants, or senior corporate strategists, both in India and abroad." },
    ],
  },
}, (_, id) => id, (p) => p.name);

const steps: Named[] = words("business/programmes/all", "All programmes: how to apply, scholarships", [
  { term: "Register", text: "Fill in the form on the admission portal, or at the admission cell on campus, and pay the ₹1,500 registration fee." },
  { term: "Interview", text: "A personal interview, over Zoom if you applied online or at the university if you applied in person." },
  { term: "Provisional admission", text: "If you are eligible, you get an offer. Pay the acceptance fee by the date in the offer letter." },
  { term: "Documents", text: "Bring original marksheets, degrees and certificates for verification." },
]);

export type Scale = { by: string; slabs: { marks: string; waiver: number }[]; note: string; others?: Named[] };
const once: Named[] = [
  { term: "50%", text: "National-level achievement in sport, music, dance, theatre or the arts" },
  { term: "35%", text: "One of two siblings studying at SGT" },
  { term: "25%", text: "State-level achievement in sport or the arts" },
  { term: "25%", text: "In each later year, for 75% marks, every subject passed first time and 80% attendance" },
  { term: "5%", text: "Women, and children of defence and paramilitary personnel" },
  { term: "5%", text: "Every year, for students from north-eastern, southern and specified hill states" },
];
const limits = "It applies to tuition only, and it is reviewed every semester.";
const scales: Record<Page["scale"], Scale> = words("business/programmes/all", "All programmes: how to apply, scholarships", {
  bachelor: {
    by: "Your Class 12 or CUET marks",
    slabs: [{ marks: "90% and above", waiver: 100 }, { marks: "80 to 89.99%", waiver: 50 }, { marks: "70 to 79.99%", waiver: 25 }],
    note: `The waiver is a total for the course, and half of it comes in the first year. ${limits}`,
    others: once,
  },
  master: {
    by: "Your percentile in CAT or MAT",
    slabs: [{ marks: "95 and above", waiver: 50 }, { marks: "90 to 94.99", waiver: 30 }, { marks: "80 to 89.99", waiver: 20 }, { marks: "70 to 79.99", waiver: 10 }],
    note: `This is the policy’s scale for business school programmes. The waiver is a total for the course, half in each year. ${limits}`,
    others: once,
  },
  phd: {
    by: "Under the Ph.D. regulations",
    slabs: [{ marks: "Staff of SGT University", waiver: 50 }, { marks: "Bachelor’s and master’s degrees both from SGT", waiver: 25 }, { marks: "Master’s degree from SGT", waiver: 20 }],
    note: "The scholarship policy sets no merit waivers for the Ph.D. Ask admissions what is open this year.",
  },
});

export const programmePages = programmes.filter((p) => pages[p.id]).map((p) => {
  const page = pages[p.id], slug = p.href.split("/").pop()!.replace(/\.html$/, "");
  return { ...page, id: p.id, slug, href: `/cm/programmes/${slug}`, degree: p.degree, subject: p.subject, level: p.level, duration: p.duration, tags: p.tags, steps: page.steps ?? steps, scholarship: scales[page.scale] };
});
export type Programme = (typeof programmePages)[number];
