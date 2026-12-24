/**
 * SGT Global Business School microsite (business.sgtuniversity.ac.in).
 *
 * One microsite for everything the live site splits between /gbs (the four
 * MBAs) and /cm (BBA, B.Com., integrated BBA-MBA, Ph.D.): applicants see one
 * business school. Source: both sites, their tabs and the 2026 brochure, read
 * 9 Dec 2026. Reworded for the web; facts unchanged. INTERIM items need the
 * school's sign-off before launch:
 * - The live /gbs home page shows two deans (Prof. Nikhil Monga and Dr. Birajit Mohanty).
 *   We follow the "Meet the Dean" page (Prof. Monga) until the school confirms.
 * - The dean's quote is condensed from his published message: the dean's office to approve the wording.
 * - No placement figures are published, so the careers block shows recruiters and alumni, not numbers.
 * - Akshay Mattas: the 2026 brochure says Consultant, MeitY; the alumni page says Genpact. We use the brochure.
 */
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
import { alumniUrl, placementsUrl } from "@/data/admissions";
import hero from "@/media/management-discussion.jpg";
import kent from "@/media/partners/university-of-kent.webp";
import keele from "@/media/partners/keele-university.webp";

const gbs = (p: string) => live(`/gbs/${p}`);
const cm = (p: string) => live(`/cm/${p}`);
const img = (p: string) => asset(`/assets/images/faculty/commerce-&-management/${p}`);

export const businessSchool: School = {
  slug: "business",
  name: "SGT Global Business School",
  shortName: "Business",
  legacyPath: "/gbs/index",
  hue: "gold",
  hero: {
    title: "Lead with *judgement*.",
    text: "BBA, B.Com., MBA and Ph.D. in Gurugram, with MBAs shaped by Deloitte, KPMG in India and SGT Hospital, and exchanges with universities in the UK, the US and Malaysia.",
    photo: { src: hero, alt: "Management students in a group discussion" },
    badges: ["MBAs with Deloitte and KPMG in India", "Partner universities in 3 countries", "NAAC A+ university"],
  },
  sections: [
    {
      kind: "intro",
      id: "about",
      nav: "About",
      kicker: "About the school",
      title: "Business, learned by *doing*.",
      paragraphs: [
        "SGT Global Business School began with undergraduate commerce and management in 2013-14 and added master's and doctoral programmes in 2015. Today it teaches BBA, B.Com., MBA and Ph.D. in Gurugram, one of India's busiest corporate cities.",
        "Classes run on Harvard case studies and business simulations, live projects and workshops with practitioners, and every student has a mentor and a personal development plan.",
        "Because the school sits among 18 other faculties, you can take a healthcare MBA beside a teaching hospital, or pair analytics with engineers and data scientists.",
      ],
      stats: [
        { value: "16", label: "Programmes", note: "BBA, B.Com., integrated BBA-MBA, MBA and Ph.D." },
        { value: "4", label: "MBA tracks", note: "Dual specialisation, FinTech, Business Analytics, Healthcare" },
        { value: "4", label: "Partner universities", note: "In the UK, the US and Malaysia" },
        { value: "100%", label: "Top merit scholarship", note: "On Class 12 marks, CUET or sports" },
      ],
      photo: { src: img("about-us/image-2.webp"), alt: "Students in a round-table discussion" },
    },
    {
      kind: "programmes",
      id: "study",
      nav: "Study",
      kicker: "Programmes",
      title: "What you can *study*.",
      text: "Start with a BBA or B.Com. after school, go straight through to an MBA in five years, or join an MBA after any degree.",
      schools: ["cm"],
      levelNotes: {
        ug: "Three- or four-year BBA and B.Com. degrees after Class 12, eight BBA programmes, and a five-year integrated BBA-MBA.",
        pg: "Two-year MBAs. Apply with a graduation score of 50-55% and a CAT, MAT, XAT or CMAT score; selection is by interview.",
        phd: "Doctoral research in commerce and management, under UGC norms.",
      },
      links: [
        { label: "Brochure 2026 (PDF)", href: live("/assets/brochures-2026/gbs.pdf") },
        { label: "Fees and scholarships", href: "/admissions#money-title" },
      ],
    },
    {
      kind: "chapters",
      id: "learning",
      nav: "How you learn",
      kicker: "How you'll learn",
      title: "Learn it at *work*.",
      text: "Cases, simulations and live projects from the first term, with partners who know what employers need.",
      items: [
        {
          kicker: "Industry-designed MBAs",
          title: "Taught with the firms that hire",
          text: "The MBA in FinTech is built with Deloitte, the MBA in Business Analytics with KPMG in India, and the MBA in Healthcare Management with SGT Hospital, a tertiary-care hospital on campus. You learn their tools, take their projects and meet their people.",
          points: ["SQL, Tableau, Power BI, advanced Excel and machine learning in Business Analytics", "Mandatory internships and live projects in FinTech"],
          photo: { src: img("home/cm-event5.webp"), alt: "SGT University and Deloitte at the MoU signing" },
          link: { label: "Compare the MBAs", href: gbs("programmes/index") },
          hue: "gold",
        },
        {
          kicker: "Learning by doing",
          title: "Cases, simulations and live projects",
          text: "Harvard cases and simulations, design thinking and negotiation sit beside hands-on workshops: financial modelling, GST, the Meta Business Suite and HR live projects in 2025 alone. A Leadership Lab and psychometric profiling help you see how you lead.",
          points: ["A mentor and an individual development plan for every student", "AI-ready CVs, mock interviews and group discussions before placements"],
          photo: { src: img("home/cm-event3.webp"), alt: "An HR meet on re-envisioning HR in the era of AI" },
          link: { label: "News from the school", href: cm("news-and-events/index.html") },
          hue: "magenta",
        },
        {
          kicker: "Global immersion",
          title: "See business beyond India",
          text: "Exchanges with the University of Kent and Keele University in the UK, Utah Tech University in the US and Universiti Teknologi Malaysia, and study visits abroad: students toured businesses and universities in Dubai in 2024.",
          points: ["Exchange routes in the MBA (Dual Specialisation)", "Industry visits closer to home, including the Bombay Stock Exchange"],
          photo: { src: img("news-and-events/dubai.webp"), alt: "Students on the educational and industrial visit to Dubai" },
          hue: "sky",
        },
      ],
    },
    {
      kind: "leader",
      id: "dean",
      title: "A message from the dean",
      name: "Prof. (Dr.) Nikhil Monga",
      role: "Professor and Dean, SGT Global Business School",
      photo: { src: img("about-us/professors/nikhil-monga.webp"), alt: "Prof. (Dr.) Nikhil Monga" },
      quote: "Management education is about character as much as competence. We want to graduate leaders who think critically, act ethically and serve society.",
      paragraphs: [
        "Prof. Monga has taught and researched international business, digital marketing, consumer behaviour and sustainability for over 15 years, with more than 40 papers and 19 doctoral scholars guided.",
      ],
      link: { label: "Meet the dean", href: gbs("meet-the-dean") },
    },
    {
      kind: "cards",
      id: "life",
      nav: "Student life",
      kicker: "Beyond the classroom",
      title: "Conclaves, clubs and a *fest*.",
      text: "Debate the Union Budget with economists, pitch at the Entrepreneurship Conclave, run a club or put on AURA, the school's own fest.",
      items: [
        { photo: { src: img("home/cm-event.webp"), alt: "" }, meta: "Fest", title: "AURA", text: "The commerce and management fest: IPL auction, a fashion show, street theatre and more." },
        { photo: { src: asset("/assets/images/life-at-sgt/news-and-events/job-seekers2.webp"), alt: "" }, meta: "February 2026", title: "Union Budget Conclave", text: "From job seekers to job creators: the 2026 Budget and Viksit Bharat@2047.", href: live("/life-at-sgt/news-and-events/from-job-seekers-to-job-creators") },
        { photo: { src: img("home/cm-event7.webp"), alt: "" }, meta: "Industry visits", title: "Markets up close", text: "Visits to the Bombay Stock Exchange and companies across the NCR." },
        { photo: { src: img("news-and-events/unlocking.jpg"), alt: "" }, meta: "March 2026", title: "Global qualifications", text: "Sessions on ACCA and other professional certifications.", href: cm("news-and-events/unlocking-global-qualification-with-acca.html") },
        { icon: "users", title: "Clubs and the Corporate Connect Centre", text: "A finance club, HR meets and industry talks, run with students." },
        { icon: "newspaper", title: "Journal of Management Insights", text: "The school's peer-reviewed journal, published twice a year.", href: gbs("journal_of_management_insights.html") },
      ],
    },
    {
      kind: "people",
      id: "people",
      nav: "People",
      kicker: "Faculty",
      title: "Teachers who have *managed*.",
      text: "Faculty hold doctorates and bring an average of ten years' work experience to class.",
      people: [
        { name: "Prof. (Dr.) Nikhil Monga", role: "Professor and Dean", area: "International business, marketing, sustainability", photo: { src: img("about-us/professors/nikhil-monga.webp"), alt: "Prof. (Dr.) Nikhil Monga" } },
        { name: "Dr. Chand Prakash Saini", role: "Associate Dean" },
        { name: "Prof. Suman Vij", role: "Professor; Director, IQAC" },
        { name: "Prof. Tanushri Purohit", role: "Professor", area: "Editor-in-chief, Journal of Management Insights" },
        { name: "Dr. Yogesh Mehta", role: "Professor" },
        { name: "Dr. Rakhi Ahuja", role: "Associate Professor and Head of Department" },
        { name: "Dr. Niyati Chaudhary", role: "Associate Professor and Head of Department" },
        { name: "Dr. Amita Arora", role: "Associate Professor; Deputy Dean, Academics" },
      ],
      links: [{ label: "All faculty", href: gbs("about") }],
    },
    {
      kind: "careers",
      id: "careers",
      nav: "Careers",
      kicker: "Careers",
      title: "Where our graduates *go*.",
      text: "Placement bootcamps, mock interviews and internships prepare you; recruiters come from consulting, banking, healthcare, technology and retail.",
      alumni: [
        { name: "Akshay Mattas", role: "Consultant", org: "Ministry of Electronics & IT", batch: "MBA" },
        { name: "Harshit Mishra", role: "Credit Manager", org: "Khatabook" },
        { name: "Priyancy Dhingra", role: "Director", org: "PROS Healthcare" },
        { name: "Pooja Tanwar", role: "Senior Executive, HR", org: "Experion" },
      ],
      recruiters: ["Deloitte", "IBM", "HCL", "Wipro", "DLF", "Max Healthcare", "Medanta", "KPMG", "Grant Thornton", "IDFC First Bank", "Paytm", "Nagarro"],
      links: [
        { label: "Corporate Resource Centre", href: placementsUrl },
        { label: "Alumni network", href: alumniUrl },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      nav: "Partners",
      kicker: "Partners",
      title: "Partners in *three* countries.",
      groups: [
        {
          title: "Partner universities",
          items: [
            { name: "University of Kent", note: "United Kingdom", logo: kent },
            { name: "Keele University", note: "United Kingdom", logo: keele },
            { name: "Utah Tech University", note: "United States" },
            { name: "Universiti Teknologi Malaysia", note: "Malaysia" },
          ],
        },
        {
          title: "Knowledge partners",
          items: [
            { name: "Deloitte", note: "MBA in FinTech" },
            { name: "KPMG in India", note: "MBA in Business Analytics" },
            { name: "SGT Hospital", note: "MBA in Healthcare Management" },
          ],
        },
      ],
    },
    {
      kind: "news",
      id: "news",
      nav: "News",
      kicker: "News and events",
      title: "Lately at the *school*.",
      items: [
        { title: "Unlocking global qualifications with ACCA", date: "2026-03-21", tag: "Event", href: cm("news-and-events/unlocking-global-qualification-with-acca.html"), photo: { src: img("news-and-events/unlocking.jpg"), alt: "" } },
        { title: "From job seekers to job creators: the Union Budget Conclave 2026", date: "2026-02-11", tag: "Event", href: live("/life-at-sgt/news-and-events/from-job-seekers-to-job-creators"), photo: { src: asset("/assets/images/life-at-sgt/news-and-events/job-seekers2.webp"), alt: "" } },
        { title: "CPR 2025: life skills for tomorrow", date: "2025-11-19", tag: "Event", href: cm("news-and-events/cpr-2025-life-skills-for-tomorrow.html"), photo: { src: img("news-and-events/cpr.webp"), alt: "" } },
        { title: "An industry-led MBA in FinTech, with Deloitte", date: "2025-05-02", tag: "News", href: cm("news-and-events/sgt-university-launches-industry-led-mba-finTech-program.html"), photo: { src: img("news-and-events/deloitte-mou.webp"), alt: "" } },
      ],
      links: [{ label: "All news and events", href: cm("news-and-events/index.html") }],
    },
    {
      kind: "faq",
      id: "faq",
      kicker: "Questions",
      title: "Before you *apply*.",
      items: [
        { q: "Which MBA is right for me?", a: "Choose the Dual Specialisation MBA to combine two of marketing, finance, HR, operations, entrepreneurship and international business. Choose FinTech, Business Analytics or Healthcare Management if you already know your sector." },
        { q: "What do I need to apply for an MBA?", a: "A bachelor's degree in any subject (50% for the Dual Specialisation MBA, 55% for the others) and a CAT, MAT, XAT or CMAT score. Selection includes a personal interview." },
        { q: "BBA or B.Com.?", a: "A BBA builds management skills, in eight flavours, from analytics to digital marketing. A B.Com. goes deeper into accounting and finance, including an international accounting track." },
        { q: "Are there scholarships?", a: "Merit scholarships of up to 100% are available, based on your marks, CUET percentile or sports." },
      ],
    },
  ],
  contact: {
    title: "Talk to the Business School",
    text: "Questions about a programme, the entrance test or scholarships? Our admissions team will help, or visit for a counselling session.",
    email: "dean.fcam@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
    coordinator: "SGT Global Business School's web coordinator",
  },
  updated: "9 Dec 2026",
  seo: {
    title: "SGT Global Business School",
    description: "BBA, B.Com., MBA and Ph.D. at SGT Global Business School, Gurugram: MBAs with Deloitte, KPMG in India and SGT Hospital, and partner universities in the UK, US and Malaysia.",
  },
};
