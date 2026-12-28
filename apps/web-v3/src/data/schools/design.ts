/**
 * School of Design microsite (design.sgtuniversity.ac.in).
 *
 * Source: sgtuniversity.ac.in/fashion (home, about, meet the dean, placements,
 * news and events), read 28 Dec 2026, and the school's own FAQ document
 * (web-v2/src/data/faqs.json). Reworded for the web; facts unchanged. The
 * faculty's slug in data/programmes.ts and data/site.ts is still "fashion".
 * Photos are the school's own, copied into src/media/schools/design.
 * INTERIM items need the school's sign-off before launch:
 * - The dean's quote is verbatim, but it talks about fashion only; the school now teaches five design subjects.
 * - Dr. Singh is "Officiating Dean" on the live site. Update the role when a dean is confirmed.
 * - No placement figures are published, so the careers block shows graduates and recruiters, not numbers.
 * - "Navugam" is read from a logo on the placements page: confirm the company's name.
 */
import type { School } from "./types";
import { live } from "@/data/site";
import { placementsUrl } from "@/data/admissions";
import hero from "@/media/schools/design/hero-fitting.jpg";
import patternCutting from "@/media/schools/design/pattern-cutting.jpg";
import runway from "@/media/schools/design/runway-lineup.jpg";
import textileWork from "@/media/schools/design/textile-work.jpg";
import tieDye from "@/media/schools/design/tie-dye.jpg";
import garmentLab from "@/media/design-garment-lab.jpg";
import cad from "@/media/schools/design/lab-cad.jpg";
import avgc from "@/media/schools/design/lab-avgc.jpg";
import entrepreneur from "@/media/schools/design/lab-entrepreneur.jpg";
import merchandising from "@/media/schools/design/lab-visual-merchandising.jpg";
import lifestyle from "@/media/schools/design/lab-lifestyle.jpg";
import designForLife from "@/media/schools/design/design-for-life.jpg";
import naturalDyeing from "@/media/schools/design/news-natural-dyeing.jpg";
import paridhanam from "@/media/schools/design/news-paridhanam-2026.jpg";
import handloom from "@/media/schools/design/news-handloom-day.jpg";
import sketching from "@/media/schools/design/news-sketching.jpg";
import sukhvir from "@/media/schools/design/sukhvir-singh.jpg";
import pooja from "@/media/schools/design/pooja-gaba-adlakha.jpg";
import harwinder from "@/media/schools/design/harwinder-singh-sandhu.jpg";
import anand from "@/media/schools/design/anand-kumar-choudhary.jpg";
import ayushi from "@/media/schools/design/ayushi-kulshreshtha.jpg";
import geetanjali from "@/media/schools/design/geetanjali-solanki.jpg";
import swati from "@/media/schools/design/swati-sharma.jpg";
import tamanna from "@/media/schools/design/tamanna-sharma.jpg";
import vaani from "@/media/schools/design/vaani-walecha.jpg";
import prakriti from "@/media/schools/design/alum-prakriti.jpg";
import khushi from "@/media/schools/design/alum-khushi.jpg";
import isha from "@/media/schools/design/alum-isha.jpg";
import sweety from "@/media/schools/design/alum-sweety.jpg";
import iirf from "@/media/schools/design/accreditations/iirf.webp";
import ugc from "@/media/schools/design/accreditations/ugc.webp";
import haryana from "@/media/schools/design/accreditations/government-of-haryana.webp";
import iso from "@/media/schools/design/accreditations/iso.webp";
import aiu from "@/media/schools/design/accreditations/aiu.webp";
import qsIGauge from "@/media/schools/design/accreditations/qs-i-gauge.webp";

const design = (p: string) => live(`/fashion/${p}`);

export const designSchool: School = {
  slug: "design",
  name: "School of Design",
  shortName: "Design",
  legacyPath: "/fashion/index.html",
  hue: "magenta",
  hero: {
    title: "Draw it, *make* it, show it.",
    text: "Degrees in fashion, interiors, products, communication and animation, taught in working studios in Gurugram.",
    photo: { src: hero, alt: "Two design students measuring and fitting a white dress on a stand" },
    badges: ["Five B.Des. (Hons.) degrees", "Any Class 12 stream", "NAAC A+ university"],
  },
  sections: [
    {
      kind: "intro",
      id: "about",
      nav: "About",
      kicker: "About the school",
      title: "Design, learned by *making*.",
      paragraphs: [
        "The School of Design teaches five design subjects on SGT University's campus in Gurugram, close to Delhi NCR's design and apparel industry: fashion, furniture and interiors, products, communication, and animation and VFX.",
        "You learn by project. Four-year bachelor's degrees start with drawing and design foundations, then move into studios, CAD labs and live briefs, with internships as part of the course.",
        "Your work gets seen, too: on the runway at Paridhanam, the school's annual fashion show, and at events such as India International Designer Week.",
      ],
      stats: [
        { value: "5", label: "Design subjects", note: "Each with its own B.Des. (Hons.)" },
        { value: "9", label: "Programmes", note: "Bachelor's, master's and Ph.D." },
        { value: "7", label: "Labs", note: "From garment construction to animation" },
        { value: "10", label: "Industry advisers", note: "On the school's Industry Advisory Board" },
      ],
      photo: { src: patternCutting, alt: "A teacher and three students working on paper patterns" },
    },
    {
      // The six marks under "Our Accreditations, For Design" on sgtuniversity.ac.in/fashion, in the same order.
      kind: "partners",
      id: "accreditations",
      nav: "Accreditations",
      title: "Our Accreditations",
      groups: [
        {
          title: "For Design",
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
    {
      kind: "programmes",
      id: "study",
      nav: "Study",
      kicker: "Programmes",
      title: "What you can *study*.",
      text: "Choose your subject from the first year, then go further with a master's degree or a Ph.D. Merit and sports scholarships are available.",
      schools: ["fashion"],
      levelNotes: {
        ug: "Four years, after Class 12 in any stream with 50% and English.",
        pg: "Two years. M.Des. after a design or related degree with 50%; MBA Fashion Management after any degree with 50%.",
        phd: "After a relevant master's degree with 55%, through the university's entrance test and an interview.",
      },
      links: [
        { label: "Brochure 2026 (PDF)", href: live("/assets/brochures-2026/design.pdf") },
        { label: "Fee structure (PDF)", href: live("/assets/docs/fees/fashion-design.pdf") },
        { label: "Scholarships", href: "/admissions#money-title" },
      ],
    },
    {
      kind: "chapters",
      id: "learning",
      nav: "How you learn",
      kicker: "How you'll learn",
      title: "From first sketch to *finished* piece.",
      text: "Every subject follows the same path: an idea, a material, a prototype, and an audience.",
      items: [
        {
          kicker: "Fashion",
          title: "Put your collection on the runway",
          text: "Final-year students design, cut and sew their own collections for Paridhanam, the annual fashion show. In August 2025, five of them also showed at India International Designer Week in New Delhi, with themes from ethnic wear to detachable office clothes.",
          points: ["Illustration, pattern-making, draping and garment construction", "Live projects through the in-house brand, Design for Life"],
          photo: { src: runway, alt: "Models in student designs lined up on the runway at a School of Design fashion show" },
          link: { label: "Paridhanam 2026", href: design("news-and-events/paridhanam-2026-annual-fashion-show.html") },
          hue: "magenta",
        },
        {
          kicker: "Craft and sustainability",
          title: "Learn from the loom and the dye pot",
          text: "Handloom weaving, block printing and tie-dye are taught by hand, next to upcycling and zero-waste cutting. One student team dyed fabric with marigold, tea leaves and beetroot peel, turned it into garments, and won a special award at Synergy 2026.",
          points: ["Visits to mills, craft fairs and the National Crafts Museum", "A textile workshop shared with visiting students from Keele University, UK"],
          photo: { src: textileWork, alt: "Four students working on lengths of fabric, with dressed mannequins behind them" },
          link: { label: "The natural dyeing project", href: design("news-and-events/colors-of-nature-natural-dyeing-project-synergy-2026.html") },
          hue: "mint",
        },
        {
          kicker: "Screens, spaces and products",
          title: "Work in the software studios use",
          text: "Interior students model rooms in AutoCAD, SketchUp and Revit. Product designers prototype in Rhino and SolidWorks. Communication designers work in Adobe Creative Suite and Figma, and animators in Maya, Blender and Nuke.",
          points: ["CAD lab and a video, gaming and comics lab", "Portfolio sessions with the University of the Arts London and Leeds Arts University"],
          photo: { src: cad, alt: "Students working at computers in the CAD lab" },
          hue: "sky",
        },
      ],
    },
    {
      kind: "cards",
      id: "studios",
      nav: "Studios",
      kicker: "Studios and labs",
      title: "Rooms made for *work*.",
      text: "Seven labs, and a brand of our own to design for.",
      layout: "compact",
      items: [
        { photo: { src: garmentLab, alt: "" }, title: "Garment Construction Lab", text: "Industrial sewing machines for cutting, stitching and finishing." },
        { photo: { src: tieDye, alt: "" }, title: "Tie & Dye Lab", text: "Colour, resist and print techniques on fabric." },
        { photo: { src: merchandising, alt: "" }, title: "Visual Merchandising Lab", text: "Styling and displaying garments the way a store does." },
        { photo: { src: cad, alt: "" }, title: "CAD Lab", text: "Digital drawing, pattern and 3D modelling software." },
        { photo: { src: avgc, alt: "" }, title: "Animation, Video & Gaming Lab", text: "Workstations for animation, video, gaming and comics." },
        { photo: { src: lifestyle, alt: "" }, title: "Lifestyle Products Lab", text: "Where accessories and lifestyle products are made." },
        { photo: { src: entrepreneur, alt: "" }, title: "Entrepreneur Lab", text: "Space for students to produce work of their own." },
        { photo: { src: designForLife, alt: "" }, title: "Design for Life", text: "The school's in-house brand, with live projects for students." },
      ],
    },
    {
      kind: "leader",
      id: "dean",
      title: "A message from the dean",
      name: "Dr. Sukhvir Singh",
      role: "Professor and Officiating Dean, School of Design",
      photo: { src: sukhvir, alt: "Dr. Sukhvir Singh" },
      quote: "From virtual runway shows to augmented reality dressing rooms, our students are exploring the endless possibilities this realm offers, pushing boundaries and redefining the fashion landscape.",
      paragraphs: [
        "Dr. Singh holds a master's degree and a Ph.D. from NIT Jalandhar and has taught design for more than 11 years. His work covers technical textiles, fashion merchandising and computer-aided fashion design.",
      ],
      link: { label: "Meet the dean", href: design("meet-the-dean.html") },
    },
    {
      kind: "people",
      id: "people",
      nav: "People",
      kicker: "Faculty",
      title: "Taught by designers and *makers*.",
      text: "Our teachers work across textiles, fashion, interiors and architecture.",
      people: [
        { name: "Dr. Pooja Gaba Adlakha", role: "Associate Professor and Associate Dean", photo: { src: pooja, alt: "" } },
        { name: "Dr. Harwinder Singh Sandhu", role: "Associate Professor", photo: { src: harwinder, alt: "" } },
        { name: "Mr. Anand Kumar Choudhary", role: "Associate Professor", photo: { src: anand, alt: "" } },
        { name: "Dr. Ayushi Kulshreshtha", role: "Assistant Professor and Head of Department", photo: { src: ayushi, alt: "" } },
        { name: "Ms. Geetanjali Solanki", role: "Assistant Professor", photo: { src: geetanjali, alt: "" } },
        { name: "Ar. Swati Sharma", role: "Assistant Professor", photo: { src: swati, alt: "" } },
        { name: "Ms. Tamanna Sharma", role: "Assistant Professor", photo: { src: tamanna, alt: "" } },
        { name: "Ms. Vaani Walecha", role: "Assistant Professor", photo: { src: vaani, alt: "" } },
      ],
      links: [{ label: "Everyone who teaches here", href: design("about.html") }],
    },
    {
      kind: "careers",
      id: "careers",
      nav: "Careers",
      kicker: "Careers",
      title: "Where our designers *work*.",
      text: "Internships are part of every bachelor's degree, and good ones often lead to a job offer. Recent graduates design and merchandise for fashion labels, exporters and retail groups.",
      alumni: [
        { name: "Prakriti Adhikari", role: "Designing", org: "Biba Apparels", batch: "2021-25", photo: { src: prakriti, alt: "" } },
        { name: "Isha", role: "Designing", org: "Dhruv Kapoor Designs", batch: "2023-25", photo: { src: isha, alt: "" } },
        { name: "Khushi Maan", role: "Designing", org: "PDS Ltd", batch: "2022-26", photo: { src: khushi, alt: "" } },
        { name: "Sweety", role: "Assistant Designer", org: "Richa Global Exports", batch: "2020-24", photo: { src: sweety, alt: "" } },
      ],
      recruiters: ["Zara", "Inditex", "Reliance Ritu Kumar", "Biba", "Asmara", "Richa Global", "PDS", "Newtimes Group", "Flixstock", "Navugam", "Dhruv Kapoor", "Concept Clothing"],
      links: [
        { label: "More graduates and where they work", href: design("placements.html") },
        { label: "Corporate Resource Centre", href: placementsUrl },
      ],
    },
    {
      kind: "partners",
      id: "industry",
      nav: "Industry",
      kicker: "Industry",
      title: "Advised by people who *do* it.",
      text: "The Industry Advisory Board helps shape the curriculum, and partners bring projects and workshops to campus.",
      groups: [
        {
          title: "Advisory board: fashion and textiles",
          items: [
            { name: "Mr. Nitesh Mittal", note: "Founder and CEO, Brawntex Industries" },
            { name: "Mr. Navdeep Kumar", note: "General Manager, BMD (LNJ Bhilwara Group)" },
            { name: "Mr. Vikas Bhargava", note: "Senior Consultant, Shree Siddhivinayak Apparel" },
            { name: "Mr. Victor Bhattacharjee", note: "Vice President, Trendsetters Skill Assessors" },
          ],
        },
        {
          title: "Advisory board: design and digital",
          items: [
            { name: "Mr. Pratik Biswas", note: "Senior Product Designer, Coursera" },
            { name: "Mr. Mansvi Pal", note: "Associate Vice President, Xebia" },
            { name: "Mr. Rikhil Nagpal", note: "Founder and Design Evangelist, LWRN Studio" },
            { name: "Ms. Apurva Bharti", note: "Founder and Creative Head, Mulbery Colours" },
            { name: "Dr. (Ar.) Rishi RajKapoor", note: "Director AIA, Axis Colleges, Kanpur" },
          ],
        },
        {
          title: "Partners",
          items: [
            { name: "Wall Art Pvt. Ltd.", note: "MoU, March 2025. Managing Director Mr. Vineet Kumar Suri also sits on the advisory board" },
            { name: "Keele University, UK", note: "Cultural immersion programme, August 2026" },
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
        { title: "Colors of Nature: natural dyeing project wins a special award at Synergy 2026", date: "2026-11-20", tag: "Achievement", href: design("news-and-events/colors-of-nature-natural-dyeing-project-synergy-2026.html"), photo: { src: naturalDyeing, alt: "" } },
        { title: "Paridhanam 2026: fashion beyond boundaries", date: "2026-09-28", tag: "Event", href: design("news-and-events/paridhanam-2026-annual-fashion-show.html"), photo: { src: paridhanam, alt: "" } },
        { title: "Threads of Innovation: National Handloom Day", date: "2026-08-12", tag: "Event", href: design("news-and-events/threads-of-innovation-reimagining-indias-handloom-heritage.html"), photo: { src: handloom, alt: "" } },
        { title: "Lines to Life: a beginner's sketching journey", date: "2026-01-30", tag: "Event", href: design("news-and-events/lines-to-life-beginners-sketching-journey.html"), photo: { src: sketching, alt: "" } },
      ],
      links: [{ label: "All news and events", href: design("news-and-events/index.html") }],
    },
    {
      kind: "faq",
      id: "faq",
      kicker: "Questions",
      title: "Before you *apply*.",
      items: [
        { q: "Do I need an art background?", a: "No. The B.Des. degrees are open to students from any Class 12 stream, with 50% and English as a subject." },
        { q: "Do I need a portfolio?", a: "Not for a bachelor's degree, but it strengthens your application. Sketches, paintings, craftwork, digital illustrations or photographs of your projects all count. For an M.Des., we look at your portfolio and interview you." },
        { q: "How do admissions work?", a: "Apply online through the admissions portal and upload your documents. You may be asked to take a design aptitude test or show a portfolio." },
        { q: "Are internships part of the course?", a: "Yes, in every bachelor's degree. Students work with design studios, apparel companies, agencies or production houses, depending on their subject." },
        { q: "What can I do after a B.Des.?", a: "Work as a designer in your subject, start your own label or studio, or carry on with an M.Des. or the MBA in Fashion Management." },
      ],
    },
  ],
  contact: {
    title: "Talk to the School of Design",
    text: "Questions about a subject, your portfolio or scholarships? Our admissions team will help, or visit and see the studios at work.",
    place: "SGT University, Budhera, Gurugram",
    coordinator: "the School of Design's web coordinator",
  },
  updated: "28 Dec 2026",
  seo: {
    title: "School of Design",
    description: "B.Des. (Hons.), M.Des., MBA Fashion Management and Ph.D. at SGT University's School of Design, Gurugram: fashion, interiors, products, communication and animation.",
  },
};
