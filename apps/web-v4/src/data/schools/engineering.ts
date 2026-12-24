/**
 * School of Engineering & Technology microsite (engineering.sgtuniversity.ac.in).
 *
 * Source: sgtuniversity.ac.in/engineering and every tab under it, read 9 Dec 2026.
 * Reworded for the web; facts unchanged. INTERIM items need the school's
 * sign-off before launch:
 * - Founding year: the home page says 2015, the Civil page 2010, and alumni batches go back to 2008. Left out until confirmed.
 * - No placement percentage or median salary is published; the figures below are the 2024 placement fair and one alumni offer.
 * - The dean's quote is condensed from his published message: the dean's office to approve the wording.
 */
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
import hero from "@/media/engineering-rover.jpg";
import aiLab from "@/media/engineering-ai-lab.jpg";

const eng = (p: string) => live(`/engineering/${p}`);
const img = (p: string) => asset(`/assets/images/faculty/engineering-&-technology/${p}`);

export const engineeringSchool: School = {
  slug: "engineering",
  name: "School of Engineering & Technology",
  shortName: "Engineering",
  legacyPath: "/engineering/index.html",
  hue: "sky",
  hero: {
    title: "Build what comes *next*.",
    text: "B.Tech., BCA, M.Tech., MCA and Ph.D. in five departments, with labs funded by Forvia Hella, Mankind Pharma, UltraTech and the Government of India.",
    photo: { src: hero, alt: "Engineering students testing a rover they built" },
    badges: ["₹235 lakh+ in industry-funded labs", "Degrees with Microsoft, Xebia and HCL GUVI", "NAAC A+ university"],
  },
  sections: [
    {
      kind: "intro",
      id: "about",
      nav: "About",
      kicker: "About the school",
      title: "Engineering you can *touch*.",
      paragraphs: [
        "The School of Engineering & Technology teaches computer science, computer applications, electronics, civil and mechanical engineering on SGT University's campus in Gurugram, at the heart of India's tech and automotive belt.",
        "Industry doesn't just visit: it builds labs here. Forvia Hella funds an automotive lab, Mankind Pharma a hydrogen-generation prototype, UltraTech Cement a centre for sustainable building materials, and the Ministry of Electronics and IT a VLSI design lab.",
        "A slot-based timetable gives you a say in how your week is built, and the year is full of site visits, hackathons and the Pradarshan tech fest.",
      ],
      stats: [
        { value: "5", label: "Departments", note: "CSE, Computer Applications, ECE, Civil, Mechanical" },
        { value: "24", label: "Programmes", note: "B.Tech., BCA, M.Tech., MCA and Ph.D." },
        { value: "₹235 L+", label: "Industry-funded labs", note: "As published by the school" },
        { value: "66", label: "Faculty", note: "Across the five departments" },
      ],
      photo: { src: aiLab, alt: "Students at work in the AI lab" },
    },
    {
      kind: "programmes",
      id: "study",
      nav: "Study",
      kicker: "Programmes",
      title: "What you can *study*.",
      text: "Core engineering, AI and data degrees, and five B.Tech. CSE degrees designed with industry partners. Merit scholarships of up to 100%.",
      schools: ["engineering"],
      levelNotes: {
        ug: "Four-year B.Tech. after Class 12 with Physics and Maths (45%, Mechanical 60%), or a three- or four-year BCA. Lateral entry for diploma holders.",
        pg: "Two-year M.Tech. and MCA, in AI and data, structures, VLSI, green energy and more.",
        phd: "Research in all five departments, under UGC and AICTE norms.",
      },
      links: [
        { label: "Brochure 2026 (PDF)", href: live("/assets/brochures-2026/eng-brochure-i.pdf") },
        { label: "Departments", href: eng("departments/index.html") },
        { label: "Fees and scholarships", href: "/admissions#money-title" },
      ],
    },
    {
      kind: "chapters",
      id: "learning",
      nav: "How you learn",
      kicker: "How you'll learn",
      title: "Learn it in the *lab*.",
      text: "Every department teaches through its labs, many of them paid for and equipped by the companies that will hire you.",
      items: [
        {
          kicker: "Mobility and manufacturing",
          title: "Electric vehicles, robots and hydrogen",
          text: "Mechanical engineers work in the Forvia Hella automotive lab, the EV and robotics labs and an advanced-manufacturing lab with 3D printing. A ₹35 lakh grant from Mankind Pharma funds a lab-scale hydrogen-generation plant.",
          points: ["B.Tech. Mechanical in Robotics, Electric Vehicles or Digital Manufacturing", "Visits to the Forvia Hella and Amber Enterprises plants"],
          photo: { src: img("labs/EV-Lab.webp"), alt: "Students in the electric vehicle lab" },
          link: { label: "Mechanical Engineering", href: eng("departments/mechanical-engineering.html") },
          hue: "sky",
        },
        {
          kicker: "Computing and AI",
          title: "Code with the companies that ship it",
          text: "Five B.Tech. CSE degrees are taught with industry partners: AI & ML with Microsoft, Data Science and DevOps with Xebia, Full Stack with HCL GUVI and Cyber Security with Wissenhive. A work-integrated degree with Kalvium puts you on real software products.",
          points: ["Labs for AI, cloud, cyber security, data science and iOS", "Pradarshan tech fest and the 36-hour Code Sangam hackathon"],
          photo: { src: img("labs/Artificial-Intelligence-Lab.webp"), alt: "Students in the artificial intelligence lab" },
          link: { label: "Computer Science & Engineering", href: eng("departments/computer-science.html") },
          hue: "purple",
        },
        {
          kicker: "Chips and sustainable cities",
          title: "From silicon to concrete",
          text: "The VLSI Design Lab, set up under the Government of India's Chips to Startup programme, opened in November 2025. Civil engineers build with UltraTech Cement's new Centre of Excellence for sustainable building materials and visit Delhi Metro and airport sites.",
          points: ["B.Tech. ECE in VLSI", "B.Tech. Civil in Green Technology, Construction Technology or Structures"],
          photo: { src: img("news-and-events/event-1411.jpg"), alt: "Inauguration of the VLSI Design Lab, November 2025" },
          link: { label: "Electronics & Communication Engineering", href: eng("departments/electronics-and-communications.html") },
          hue: "mint",
        },
      ],
    },
    {
      kind: "leader",
      id: "dean",
      title: "A message from the dean",
      name: "Prof. (Dr.) Vivek Srivastava",
      role: "Dean, School of Engineering & Technology; Forvia Hella Chair Professor",
      photo: { src: img("about/dean.jpeg"), alt: "Prof. (Dr.) Vivek Srivastava" },
      quote: "Education should change the person, not just their CV. We teach engineering by doing, and we expect our graduates to be the change they want to see.",
      paragraphs: [
        "Over 20 years in industry, teaching and research, Prof. Srivastava has led centres of excellence in electric vehicles, hydrogen, additive manufacturing and AI-driven design, and brought the Forvia Hella and Mankind Pharma labs to campus.",
      ],
      link: { label: "Meet the dean", href: eng("meet-the-dean.html") },
    },
    {
      kind: "cards",
      id: "research",
      nav: "Research",
      kicker: "Centres and labs",
      title: "Where industry *invests*.",
      text: "Centres of excellence and industry-funded labs, each tied to a department.",
      items: [
        { photo: { src: img("labs/Robotics-Labs.webp"), alt: "" }, meta: "Mechanical · 2024", title: "Forvia Hella automotive lab", text: "Funded through Forvia Hella's CSR programme; the dean holds the Forvia Hella Chair.", href: eng("news-and-events/sgt-university-forvia-hella-forge-signed-mou.html") },
        { photo: { src: img("labs/Concrete-Technology-Lab.webp"), alt: "" }, meta: "Civil · 2026", title: "UltraTech Centre of Excellence", text: "Advanced building materials and sustainable development, with UltraTech Cement.", href: eng("news-and-events/sgt-university-ultratech-cement-mou-centre-of-excellence.html") },
        { photo: { src: img("labs/sustainable-innovation.webp"), alt: "" }, meta: "Mechanical · 2025", title: "Hydrogen generation prototype", text: "A lab-scale plant, built with a ₹35 lakh grant from Mankind Pharma.", href: eng("departments/mechanical-engineering.html") },
        { photo: { src: img("labs/3D-Printing-Lab.webp"), alt: "" }, meta: "Mechanical", title: "Advanced manufacturing lab", text: "3D printing and digital manufacturing for prototypes and research.", href: eng("departments/mechanical-engineering.html") },
        { photo: { src: img("news-and-events/ishine-2025.webp"), alt: "" }, meta: "CSE · 2025", title: "ISHINE AI 2025", text: "An international summit on artificial intelligence for a developed India, hosted on campus.", href: eng("news-and-events/sgt-university-hosts-historic-ishine-ai-2025.html") },
        { photo: { src: img("news-and-events/code-sangam-24-1.webp"), alt: "" }, meta: "Innovation", title: "Atal Community Innovation Centre", text: "Startups, hackathons and fellowships, from Code Sangam to the MSME Idea Hackathon.", href: live("/research/projects.html") },
      ],
    },
    {
      kind: "people",
      id: "people",
      nav: "People",
      kicker: "Faculty",
      title: "Engineers who have *built* things.",
      text: "Faculty with industry careers behind them, and advisory boards of CEOs and CTOs who review what we teach.",
      stats: [
        { value: "66", label: "faculty" },
        { value: "5", label: "departments" },
        { value: "2", label: "industry advisory boards" },
      ],
      people: [
        { name: "Prof. (Dr.) Vivek Srivastava", role: "Dean", area: "Additive manufacturing, composites, hydrogen", photo: { src: img("about/dean.jpeg"), alt: "Prof. (Dr.) Vivek Srivastava" } },
        { name: "Dr. Vinod Kumar", role: "Head, Computer Science & Engineering" },
        { name: "Mr. Manpreet Singh Bajwa", role: "Head, Computer Applications" },
        { name: "Dr. Seema", role: "Head, Electronics & Communication Engineering" },
        { name: "Dr. Neeraj Saini", role: "Head, Civil Engineering", area: "Ph.D., IIT Roorkee" },
        { name: "Prof. Dinesh Deshwal", role: "Head, Mechanical Engineering" },
        { name: "Dr. Susanta Kundu", role: "Professor, Computer Science & Engineering" },
        { name: "Dr. S. P. Singh", role: "Professor, ECE; leads Training & Placement" },
      ],
      links: [{ label: "All faculty", href: eng("about.html") }],
    },
    {
      kind: "careers",
      id: "careers",
      nav: "Careers",
      kicker: "Careers",
      title: "Where our engineers *go*.",
      text: "The Training & Placement Office has a coordinator in every department, and runs AVASAR, the school's placement and internship fair.",
      stats: [
        { value: "40+", label: "Companies at AVASAR", note: "Placement and internship fair, June 2024" },
        { value: "65+", label: "Offers on the day", note: "AVASAR, June 2024" },
        { value: "₹30 LPA", label: "Offer from SMEC", note: "An M.Tech. Civil graduate (alumni story)" },
        { value: "8", label: "Placement coordinators", note: "At least one in each department" },
      ],
      recruiters: ["Amazon", "Accenture", "TCS", "Infosys", "Wipro", "HCL", "IBM", "Deloitte", "American Express", "Maruti Suzuki", "L&T", "NHAI"],
      links: [{ label: "Training and placements", href: eng("training-and-placement.html") }],
    },
    {
      kind: "partners",
      id: "partners",
      nav: "Partners",
      kicker: "Industry partners",
      title: "Built with *industry*.",
      groups: [
        {
          title: "Labs and centres",
          items: [
            { name: "Forvia Hella", note: "Automotive lab and chair professorship, 2024" },
            { name: "Mankind Pharma", note: "Hydrogen-generation prototype, 2025" },
            { name: "UltraTech Cement", note: "Centre of Excellence, 2026" },
            { name: "MeitY Chips to Startup", note: "VLSI Design Lab, 2025" },
          ],
        },
        {
          title: "Degree partners",
          items: [
            { name: "Microsoft and byteXL", note: "B.Tech. CSE in AI & ML" },
            { name: "Xebia", note: "B.Tech. CSE in Data Science and in DevOps" },
            { name: "HCL GUVI", note: "B.Tech. CSE in Full Stack Web Development" },
            { name: "Wissenhive", note: "B.Tech. CSE in Cyber Security" },
            { name: "Kalvium", note: "B.Tech. CSE in Software Product Engineering" },
          ],
        },
        {
          title: "Other MoUs",
          items: [
            { name: "OctoDo Solutions", note: "AI in civil engineering, 2025" },
            { name: "IBM, ICT Academy, IET, UiPath, Celonis", note: "Training and certification partners" },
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
        { title: "Engineers' Day 2026", date: "2026-09-15", tag: "Event", href: eng("news-and-events/engineers-day-2026.html"), photo: { src: img("news-and-events/engineering-day.jpg"), alt: "" } },
        { title: "An MoU with UltraTech Cement for a Centre of Excellence", date: "2026-07-29", tag: "News", href: eng("news-and-events/sgt-university-ultratech-cement-mou-centre-of-excellence.html"), photo: { src: img("news-and-events/event-mou-ultratech.jpg"), alt: "" } },
        { title: "A new VLSI Design Lab opens", date: "2025-11-14", tag: "Research", href: eng("news-and-events/inauguration-of-state-of-the-art-vlsi-design-lab.html"), photo: { src: img("news-and-events/event-1411.jpg"), alt: "" } },
        { title: "Pradarshan 4.0: tech meets talent", date: "2025-03-29", tag: "Event", href: eng("news-and-events/pradarshan-4.0.html"), photo: { src: img("news-and-events/pradarshan.webp"), alt: "" } },
      ],
      links: [{ label: "All news and events", href: eng("news-and-events/index.html") }],
    },
    {
      kind: "faq",
      id: "faq",
      kicker: "Questions",
      title: "Before you *apply*.",
      items: [
        { q: "What's the difference between B.Tech. CSE and the industry-partner degrees?", a: "All are four-year B.Tech. degrees in Computer Science & Engineering. The partner degrees add a specialisation taught with the partner company's own curriculum, tools and trainers." },
        { q: "Can I join B.Tech. in the second year?", a: "Yes. Diploma holders and B.Sc. graduates can join through lateral entry." },
        { q: "What do I need to apply for B.Tech.?", a: "Class 12 with Physics and Mathematics and 45% overall (40% for reserved categories). Mechanical Engineering asks for 60% (55%)." },
        { q: "Are there scholarships?", a: "Merit scholarships of up to 100% are available, based on your Class 12 marks, CUET percentile or sports." },
      ],
    },
  ],
  contact: {
    title: "Talk to the School of Engineering",
    text: "Questions about a branch, eligibility or scholarships? Our admissions team will help, or visit and see the labs for yourself.",
    email: "dean.feat@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
    coordinator: "the School of Engineering & Technology's web coordinator",
  },
  updated: "9 Dec 2026",
  seo: {
    title: "School of Engineering & Technology",
    description: "B.Tech., BCA, M.Tech., MCA and Ph.D. at SGT University, Gurugram: industry-funded labs with Forvia Hella, UltraTech and MeitY, and degrees with Microsoft, Xebia and HCL GUVI.",
  },
};
