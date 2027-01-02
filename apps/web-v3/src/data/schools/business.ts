/**
 * School of Commerce and Management, /cm.
 *
 * Checked 28 Dec 2026 against the school's own pages, sgtuniversity.ac.in/cm (home,
 * about, all 16 programmes, faculty, journal, news), its 2026 undergraduate brochure
 * and, for the MBAs, the MBA brochure its pages link to. The live site also has an SGT
 * Global Business School (/gbs, the same four MBAs); this page does not speak for it.
 * Reworded for the web; facts unchanged. INTERIM items need the school's sign-off:
 * - Dean: /cm names Dr. Birajit Mohanty and prints this introduction where a message
 *   would be. Prof. Nikhil Monga, here before, now has a dean's page only under /gbs.
 * - Prof. Tanushri Purohit is on the /gbs faculty page and in the school's journal, but
 *   not on the /cm faculty page.
 * - MBA entry: the four MBA pages ask for 55% in graduation and admit on merit, which is what we
 *   say. The MBA brochure asks for 50% and a CAT, MAT, XAT or CMAT score.
 * - No placement figures are published, so the page shows companies, not numbers.
 *   Companies: the 24 logos on the school's home page, the brochures' recruiters, and where the
 *   brochures' alumni work. Left out: the seal of the University of California, which the home page
 *   shows among the companies.
 * - Akshay Mattas: the 2026 brochure says Consultant, MeitY; the alumni page says Genpact. We use the brochure.
 * - Partners, checked 29 Dec 2026. The first four are the school's own; the others are SGT University's, from the
 *   partners shown on sgtuniversity.ac.in/office-of-external-affairs and the agreements in force in its register,
 *   iqac1.sgtuniversity.ac.in/mou.html. The second group is countries it knows only through people, each from a page of
 *   the official site. Deloitte, KPMG in India and SGT Hospital, who shape the MBAs, are in the hero and in "Learn it at work". Left out: agreements that have ended with nothing after them (Turkey, Ukraine), and
 *   the National Academy of Art, Sofia, whose logo the School of Design's page shows without saying why.
 *   Israel, the Czech Republic, the UAE and the Philippines rest on the partners page alone: the register has no
 *   agreement in force with those universities. The four without a logo here (France, Canada, Ghana, Benin) and the
 *   companies in Singapore, Mauritius and Thailand are in the register.
 */
import { live as fromCms } from "@/lib/cms";
import hero from "@/media/schools/business/mba-students.jpg";
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
import { alumniUrl, placementsUrl } from "@/data/admissions";
import keele from "@/media/partners/keele-university.webp";
import iirf from "@/media/schools/design/accreditations/iirf.webp";
import ugc from "@/media/schools/design/accreditations/ugc.webp";
import haryana from "@/media/schools/design/accreditations/government-of-haryana.webp";
import iso from "@/media/schools/design/accreditations/iso.webp";
import aiu from "@/media/schools/design/accreditations/aiu.webp";
import qsIGauge from "@/media/schools/design/accreditations/qs-i-gauge.webp";

const cm = (p: string) => live(`/cm/${p}`);
const img = (p: string) => asset(`/assets/images/faculty/commerce-&-management/${p}`);
const face = (file: string, alt: string) => ({ src: img(`about-us/professors/${file}`), alt });

export const businessSchool: School = fromCms({
  slug: "business",
  name: "School of Commerce and Management",
  shortName: "Commerce & Management",
  legacyPath: "/cm/index.html",
  hue: "gold",
  hero: {
    title: "Lead with *judgement*.",
    text: "BBA, B.Com., MBA and Ph.D. in Gurugram, with MBAs shaped by Deloitte, KPMG in India and SGT Hospital, and exchanges with universities in the UK, the US and Malaysia.",
    // From the official MBA brochure (gbs.pdf), which the school's own MBA pages link to and the Global Business School shares.
    photo: { src: hero, alt: "Eight students in SGT blazers smile at the camera, two of them with laptops in their arms" },
    badges: ["MBAs with Deloitte and KPMG in India"],
  },
  sections: [
    {
      kind: "intro",
      id: "about",
      nav: "About",
      kicker: "About the school",
      title: "Business, learned by *doing*.",
      paragraphs: [
        "The School of Commerce and Management began with undergraduate programmes in 2013-14 and added master's and doctoral programmes in 2015. Today it teaches BBA, B.Com., MBA and Ph.D. in Gurugram, one of India's busiest corporate cities.",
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
        pg: "Two-year MBAs. Apply with at least 55% in graduation. Admission is merit-based, with a personal interview; CAT, MAT, XAT and CMAT scores are accepted.",
        phd: "Doctoral research in commerce and management, under UGC norms.",
      },
      links: [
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
          link: { label: "Compare the MBAs", href: cm("programmes/index.html") },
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
      title: "Meet the dean",
      name: "Dr. Birajit Mohanty",
      role: "Dean, School of Commerce and Management",
      photo: { src: img("about-us/professors/dean-cm.jpg"), alt: "Dr. Birajit Mohanty" },
      quote: "",
      paragraphs: [
        "Dr. Birajit Mohanty is a Professor of Accounting and Finance, academic administrator, corporate trainer, and management consultant with approximately 27 years of experience in higher education, academic administration, training, research, and consultancy.",
        "He has served with reputed institutions, including Manipal University Jaipur, Amity University, and KIIT University, Bhubaneswar.",
      ],
      link: { label: "About our dean", href: cm("professors/dr-birajit-mohanty.html") },
    },
    {
      kind: "cards",
      id: "life",
      nav: "Student life",
      kicker: "Beyond the classroom",
      title: "Conclaves, clubs and a *fest*.",
      text: "Debate the Union Budget with economists, meet founders at the Entrepreneurship Conclave, run a club or put on AURA, the school's own fest.",
      items: [
        { photo: { src: asset("/assets/images/life-at-sgt/news-and-events/job-seekers2.webp"), alt: "" }, meta: "February 2026", title: "Union Budget Conclave", text: "From job seekers to job creators: the 2026 Budget and Viksit Bharat@2047.", href: live("/life-at-sgt/news-and-events/from-job-seekers-to-job-creators") },
        {
          // A session of the centre on investing, September 2025, and the Marketing Club's "Brand the Unbranded", November 2024.
          icon: "users", title: "Clubs and the Corporate Connect Centre", text: "A finance club, HR meets and industry talks, run with students.",
          photo: { src: img("news-and-events/rollercoaster3.webp"), alt: "A speaker talks to a hall full of students" },
          more: [{ src: img("news-and-events/brand-the-unbranded.webp"), alt: "Students at the tea stall they set up for the Marketing Club" }],
        },
        {
          // The street play is at AURA 2025: the stalls behind it are the sponsors named on the fest's banner, which is in the second photo.
          meta: "Fest", title: "AURA", text: "The commerce and management fest: IPL auction, a fashion show, street theatre and more.",
          photo: { src: img("home/cm-event1.webp"), alt: "Students perform a street play in the atrium" },
          more: [{ src: img("home/cm-event.webp"), alt: "Two students dance on the stage of AURA 2025" }],
        },
        { photo: { src: img("news-and-events/unlocking.jpg"), alt: "" }, meta: "March 2026", title: "Global qualifications", text: "Sessions on ACCA and other professional certifications.", href: cm("news-and-events/unlocking-global-qualification-with-acca.html") },
        { icon: "newspaper", title: "Journal of Management Insights", text: "The school's peer-reviewed journal, published twice a year.", href: cm("journal_of_management_insights.html") },
        { photo: { src: img("home/cm-event7.webp"), alt: "" }, meta: "Industry visits", title: "Markets up close", text: "Visits to the Bombay Stock Exchange and companies across the NCR." },
      ],
    },
    {
      kind: "people",
      id: "people",
      nav: "People",
      kicker: "Faculty",
      title: "Teachers who have *managed*.",
      text: "Most of our faculty hold doctorates, and they bring an average of ten years' work experience to class.",
      people: [
        { name: "Dr. Birajit Mohanty", role: "Dean", area: "Accounting and finance", photo: face("dean-cm.jpg", "Dr. Birajit Mohanty"), href: cm("professors/dr-birajit-mohanty.html") },
        { name: "Dr. Chand Prakash Saini", role: "Associate Dean", photo: face("dr-chand-saini.webp", "Dr. Chand Prakash Saini"), href: cm("professors/dr-chand-prakash-saini.html") },
        { name: "Prof. (Dr.) Suman Vij", role: "Professor; Director, IQAC", photo: face("Director_IQAC_2.jpg", "Prof. (Dr.) Suman Vij"), href: cm("professors/prof-suman-vij.html") },
        { name: "Prof. Tanushri Purohit", role: "Professor", area: "Editor-in-chief, Journal of Management Insights", photo: face("tanu.webp", "Prof. Tanushri Purohit") },
        { name: "Dr. Sunil Kumar Verma", role: "Associate Professor", photo: face("Dr-Sunil-Kumar-Verma.webp", "Dr. Sunil Kumar Verma"), href: cm("professors/dr-sunil-kumar-verma.html") },
        { name: "Prof. Bart F. Norré", role: "Visiting Professor", photo: face("bart-norre.webp", "Prof. Bart F. Norré"), href: cm("professors/bart-norre.html") },
        { name: "Mitin Krishan Kumar", role: "Professor of Practice", photo: face("Mitin-Krishna-Kumar.jpg", "Mitin Krishan Kumar"), href: cm("professors/mitin-krishna-kumar.html") },
        { name: "Dr. Yogesh Mehta", role: "Professor", photo: face("Dr-Yogesh-Mehta.webp", "Dr. Yogesh Mehta"), href: cm("professors/dr-yogesh-mehta.html") },
        { name: "Dr. Rakhi Ahuja", role: "Associate Professor and Head of Department", photo: face("dr-rakhi-ahuja.webp", "Dr. Rakhi Ahuja"), href: cm("professors/dr-rakhi-ahuja.html") },
        { name: "Dr. Niyati Chaudhary", role: "Associate Professor and Head of Department", photo: face("DrNiyati.webp", "Dr. Niyati Chaudhary"), href: cm("professors/dr-niyati-chaudhary.html") },
        { name: "Dr. Amita Arora", role: "Associate Professor; Deputy Dean, Academics", photo: face("amita-arora.webp", "Dr. Amita Arora"), href: cm("professors/dr-amita-arora.html") },
        { name: "Dr. Tanu Manocha", role: "Associate Professor", photo: face("dr-tanu-manocha.webp", "Dr. Tanu Manocha"), href: cm("professors/dr-tanu-manocha.html") },
        { name: "Dr. Mohan", role: "Assistant Professor", photo: face("Mr-Mohan.webp", "Dr. Mohan"), href: cm("professors/dr-mohan.html") },
        { name: "Dr. Anjana Dash", role: "Assistant Professor", photo: face("Dr-Anjana-Dash.webp", "Dr. Anjana Dash"), href: cm("professors/dr-anjana-dash.html") },
        { name: "Dr. Shipra Kumari", role: "Assistant Professor", photo: face("Ms-Shipra-Kumari.webp", "Dr. Shipra Kumari"), href: cm("professors/dr-shipra-kumari.html") },
        { name: "Dr. Rajesh Poonia", role: "Assistant Professor", photo: face("rajesh-pooniya.jpg", "Dr. Rajesh Poonia"), href: cm("professors/rajesh-poonia.html") },
        { name: "Ms. Namrata Yadav", role: "Assistant Professor", photo: face("Ms-Namrata-Yadav.webp", "Ms. Namrata Yadav"), href: cm("professors/ms-namrata-yadav.html") },
        { name: "Dr. Manju Dagar", role: "Assistant Professor", photo: face("Dr-Manju-Dagar.webp", "Dr. Manju Dagar"), href: cm("professors/dr-manju-dagar.html") },
        { name: "Dr. Priyadeep", role: "Assistant Professor", photo: face("dr-priyadeep.webp", "Dr. Priyadeep"), href: cm("professors/dr-priyadeep.html") },
        { name: "Dr. Preeti Rustagi", role: "Assistant Professor", photo: face("dr-preeti-rustagi.webp", "Dr. Preeti Rustagi"), href: cm("professors/dr-preeti-rustagi.html") },
        { name: "Dr. Nisha Chahal", role: "Assistant Professor", photo: face("dr-nisha-chahal.webp", "Dr. Nisha Chahal"), href: cm("professors/dr-nisha-chahal.html") },
        { name: "Dr. Nidhi", role: "Assistant Professor", photo: face("dr-nidhi.webp", "Dr. Nidhi"), href: cm("professors/dr-nidhi.html") },
        { name: "Dr. Nikhat Mushir", role: "Assistant Professor", photo: face("nikhat.jpg", "Dr. Nikhat Mushir"), href: cm("professors/dr-nikhat-mushir.html") },
        { name: "Dr. Jyoti Chauhan", role: "Assistant Professor", photo: face("dr-jyoti-chauhan1.webp", "Dr. Jyoti Chauhan"), href: cm("professors/dr-jyoti-chauhan.html") },
        { name: "Dr. Geetika Gahlot", role: "Assistant Professor", photo: face("geetika-gahlot.webp", "Dr. Geetika Gahlot"), href: cm("professors/dr-geetika-gahlot.html") },
        { name: "Dr. Kapil Ahuja", role: "Assistant Professor", photo: face("mr-kapil-ahuja.webp", "Dr. Kapil Ahuja"), href: cm("professors/mr-kapil-ahuja.html") },
        { name: "Dr. Priti Saini", role: "Assistant Professor", photo: face("mam.jpg", "Dr. Priti Saini"), href: cm("professors/dr-priti-saini.html") },
        { name: "Dr. Manisha Kulshrestha", role: "Assistant Professor", photo: face("dr-manisha-kulshrestha.webp", "Dr. Manisha Kulshrestha"), href: cm("professors/dr-manisha-kulshrestha.html") },
        { name: "Ms. Jyoti", role: "Assistant Professor", photo: face("mrs-jyoti.webp", "Ms. Jyoti"), href: cm("professors/ms-jyoti.html") },
        { name: "Dr. Ankita", role: "Assistant Professor", photo: face("ankita.jpeg", "Dr. Ankita"), href: cm("professors/dr-ankita.html") },
        { name: "Prof. Hemant Kaushik", role: "Professor of Practice", photo: face("hemant sir.jpg", "Prof. Hemant Kaushik"), href: cm("professors/hemant.html") },
        { name: "Prof. (Dr.) Ankur Arora", role: "Professor", photo: face("Ankur Arora.jpg", "Prof. (Dr.) Ankur Arora"), href: cm("professors/ankur.html") },
      ],
      links: [{ label: "All faculty", href: cm("about.html") }],
    },
    {
      kind: "careers",
      id: "careers",
      nav: "Careers",
      kicker: "Careers",
      title: "Where our students have been *placed or trained*",
      text: "Placement bootcamps, mock interviews and internships prepare you; recruiters come from consulting, banking, healthcare, technology and retail.",
      alumni: [
        { name: "Akshay Mattas", role: "Consultant", org: "Ministry of Electronics & IT", batch: "MBA" },
        { name: "Harshit Mishra", role: "Credit Manager", org: "Khatabook" },
        { name: "Priyancy Dhingra", role: "Director", org: "PROS Healthcare" },
        { name: "Pooja Tanwar", role: "Senior Executive, HR", org: "Experion" },
        { name: "Sarvesh Yadav", role: "Co-founder and Director", org: "True Asset Consultancy" },
        { name: "Abhishek", role: "Deputy Manager", org: "Max Healthcare" },
      ],
      /** Largest company first (its own yearly revenue, looked up in December 2026; small private firms by estimate). The row under the hero shows them in this order. The companies our alumni work for are in it too. */
      recruiters: [
        "Amazon", "Deloitte", "Accenture", "IBM", "KPMG", "TCS", "vivo", "HCL",
        "Wipro", "Concentrix", "Grant Thornton", "Tech Mahindra", "IDFC First Bank", "Cipla", "CK Birla Group", "Berger Paints",
        "Max Healthcare", "Nagarro", "Fortis", "Paytm", "DLF", "Indiabulls", "Cvent", "Medanta",
        "NSIC", "M3M", "SMC", "Park Hospital", "Paras Health", "IndiaMART", "Urban Company", "Artemis Hospitals",
        "BYJU'S", "Ministry of Electronics & IT", "Experion", "Rivigo", "QRG Health City", "Khatabook", "Kohinoor Hospital", "Learning Routes",
        "HikeEdu", "PROS Healthcare", "Lido", "SRVA Education", "True Asset Consultancy",
      ],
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
      // The number is the countries named in the notes below: 23 with a partner and 10 more.
      title: "Connected to *33* countries.",
      text: "SGT University has partner universities and organisations in 23 countries. Placements, advisers, speakers and visitors link it with ten more.",
      groups: [
        {
          // The school's own four first, then SGT University's. One with a logo is shown by it; the others are on the map, by country.
          title: "Partners",
          items: [
            { name: "University of Kent", note: "United Kingdom" },
            { name: "Keele University", note: "United Kingdom", logo: keele },
            { name: "Utah Tech University", note: "United States" },
            { name: "Universiti Teknologi Malaysia", note: "Malaysia" },
            { name: "University of York", note: "United Kingdom" },
            { name: "Griffith University", note: "Australia" },
            { name: "Polonia University", note: "Poland" },
            { name: "University of Sheffield", note: "United Kingdom" },
            { name: "Ajman University", note: "United Arab Emirates" },
            { name: "Brusov State University", note: "Armenia" },
            { name: "University of Applied Management Studies, Mannheim", note: "Germany" },
            { name: "The University of Queensland", note: "Australia" },
            { name: "Oregon Health & Science University", note: "United States" },
            { name: "The Hebrew University of Jerusalem", note: "Israel" },
            { name: "Samarkand State University, Kattakurgan branch", note: "Uzbekistan" },
            { name: "University of Plymouth", note: "United Kingdom" },
            { name: "Budapest Metropolitan University", note: "Hungary" },
            { name: "Holy Angel University", note: "Philippines" },
            { name: "Asia Pacific University of Technology & Innovation", note: "Malaysia" },
            { name: "Vilnius Tech", note: "Lithuania" },
            { name: "Hungarian University of Fine Arts", note: "Hungary" },
            { name: "Universitas Hindu Negeri I Gusti Bagus Sugriwa", note: "Indonesia" },
            { name: "University of Wollongong", note: "Australia" },
            { name: "Universiti Sains Malaysia", note: "Malaysia" },
            { name: "Palestra College of Physical Education and Sport", note: "Czech Republic" },
            { name: "Laerdal Medical", note: "Norway" },
            { name: "Manipal University College Malaysia", note: "Malaysia" },
            { name: "OTH Regensburg", note: "Germany" },
            { name: "Association Europe Ayurveda Academy", note: "France" },
            { name: "Public Incubator", note: "Canada" },
            { name: "Nyarkotey University College of Holistic Medicine & Technology", note: "Ghana" },
            { name: "Centre Polytechnique EWE-MEDJI", note: "Benin" },
            { name: "PAX Mauritius", note: "Mauritius" },
            { name: "TruPAX Singapore", note: "Singapore" },
            { name: "OsseoLabs", note: "Thailand" },
            { name: "Universiti Teknologi MARA", note: "Malaysia" },
            { name: "AIMST University", note: "Malaysia" },
            { name: "Universitas Airlangga", note: "Indonesia" },
            { name: "Universitas Hindu Indonesia", note: "Indonesia" },
            { name: "Binawan University", note: "Indonesia" },
          ],
        },
        {
          // No partner here, so no logos: the map marks these countries with a ring.
          title: "more through placements, advisers, speakers and visitors",
          items: [
            { name: "Visiting professor from the University of Applied Sciences and Arts, Western Switzerland", note: "Switzerland" },
            { name: "Exchange and internships with the Indo-Japan Chamber of Commerce", note: "Japan" },
            { name: "Hotel management placements", note: "Kuwait" },
            { name: "Adviser in education from King Abdulaziz University", note: "Saudi Arabia" },
            { name: "Keynote speaker at the 2025 AI conference", note: "Qatar" },
            { name: "Speaker from the University of Colombo, 2025", note: "Sri Lanka" },
            { name: "Speaker at the 2024 science conference; visitors at the 2025 International Kho Kho Course", note: "South Korea" },
            { name: "Speaker at the 2024 science conference", note: "South Africa" },
            { name: "Visitors at the 2025 International Kho Kho Course", note: "Bangladesh" },
            { name: "Visitors at the 2025 International Kho Kho Course", note: "Iran" },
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
        { q: "What do I need to apply for an MBA?", a: "A bachelor's degree in any subject with at least 55% marks. Admission is merit-based and includes a personal interview. CAT, MAT, XAT and CMAT scores are accepted." },
        { q: "BBA or B.Com.?", a: "A BBA builds management skills, in eight flavours, from analytics to digital marketing. A B.Com. goes deeper into accounting and finance, including an international accounting track." },
        { q: "Are there scholarships?", a: "Merit scholarships of up to 100% are available, based on your marks, CUET percentile or sports." },
      ],
    },
    {
      // The six marks under "Our Accreditations, For Commerce & Management" on sgtuniversity.ac.in/cm, in the same order. The files are the School of Design's.
      kind: "partners",
      id: "accreditations",
      nav: "Accreditations",
      title: "Our *Accreditations*",
      groups: [
        {
          title: "For Commerce and Management",
          items: [
            { name: "IIRF University Ranking", logo: iirf },
            { name: "University Grants Commission", logo: ugc },
            { name: "Government of Haryana", logo: haryana },
            { name: "ISO certification", logo: iso },
            { name: "Association of Indian Universities", logo: aiu },
            { name: "QS I-GAUGE Diamond rating", logo: qsIGauge },
          ],
        },
      ],
      links: [{ label: "Accreditation and rankings", href: live("/about/accreditations-ranking.html") }],
    },
  ],
  contact: {
    title: "Talk to the School of Commerce and Management",
    text: "Questions about a programme, the entrance test or scholarships? Our admissions team will help, or visit for a counselling session.",
    email: "dean.fcam@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
    coordinator: "the School of Commerce and Management's web coordinator",
  },
  updated: "28 Dec 2026",
  seo: {
    title: "School of Commerce and Management",
    description: "BBA, B.Com., MBA and Ph.D. at the School of Commerce and Management, SGT University, Gurugram: MBAs with Deloitte, KPMG in India and SGT Hospital, and partner universities in the UK, US and Malaysia.",
  },
});
