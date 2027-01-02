/**
 * School of Design microsite (design.sgtuniversity.ac.in).
 *
 * Source: sgtuniversity.ac.in/fashion (home, about, meet the dean, placements,
 * news and events), read 28 and 29 Dec 2026, and the school's own FAQ document
 * (web-v2/src/data/faqs.json). Reworded for the web; facts unchanged. The
 * faculty's slug in data/programmes.ts and data/site.ts is still "fashion".
 * Photos are the school's own, copied into src/media/schools/design. The events
 * are in design-events.ts.
 * INTERIM items need the school's sign-off before launch:
 * - The dean's quote is verbatim, but it talks about fashion only; the school now teaches five design subjects.
 * - Dr. Singh is "Officiating Dean" on the live site. Update the role when a dean is confirmed.
 * - No placement figures are published, so the careers block shows graduates and recruiters, not numbers.
 * - "Navugam" is read from a logo on the placements page; a poster there says "Navugam Interio". Confirm the company's name.
 * - Mohit Mehta is listed as "B.Design" on the live site, but his words are about an MBA: confirm which.
 * - The advisers' jobs are as the live site gives them, with its "Limite" read as "Limited" and its dashes as commas: confirm Mr. Bhattacharjee's.
 * - The three organisations are off the page for now. The live site doesn't say what they are to the school (fdci.org lists it as a
 *   member): confirm before they come back. Sharper copies of their logos come from fdci.org, nha.bg and silkmarkindia.com.
 */
import { live as fromCms } from "@/lib/cms";
import type { School } from "./types";
import { events } from "./design-events";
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
import sukhvir from "@/media/schools/design/sukhvir-singh.jpg";
import pooja from "@/media/schools/design/pooja-gaba-adlakha.jpg";
import harwinder from "@/media/schools/design/harwinder-singh-sandhu.jpg";
import anand from "@/media/schools/design/anand-kumar-choudhary.jpg";
import ayushi from "@/media/schools/design/ayushi-kulshreshtha.jpg";
import geetanjali from "@/media/schools/design/geetanjali-solanki.jpg";
import swati from "@/media/schools/design/swati-sharma.jpg";
import tamanna from "@/media/schools/design/tamanna-sharma.jpg";
import vaani from "@/media/schools/design/vaani-walecha.jpg";
import robin from "@/media/schools/design/teachers/robin-singh.jpg";
import sonakshi from "@/media/schools/design/teachers/sonakshi-pundir.jpg";
import ruby from "@/media/schools/design/teachers/ruby.jpg";
import prakriti from "@/media/schools/design/alum-prakriti.jpg";
import khushi from "@/media/schools/design/alum-khushi.jpg";
import isha from "@/media/schools/design/alum-isha.jpg";
import sweety from "@/media/schools/design/alum-sweety.jpg";
import sanjivaniGrad from "@/media/schools/design/graduates/sanjivani-soni.webp";
import vanshika from "@/media/schools/design/graduates/vanshika-kaloniya.webp";
import kirtiBhardwaj from "@/media/schools/design/graduates/kirti-bhardwaj.webp";
import jyoti from "@/media/schools/design/graduates/jyoti-chugh.webp";
import vaaniGrad from "@/media/schools/design/graduates/vaani-walecha.webp";
import kirtiJangra from "@/media/schools/design/graduates/kirti-jangra.webp";
import mahimaGauba from "@/media/schools/design/graduates/mahima-gauba.webp";
import soumya from "@/media/schools/design/graduates/soumya-garg.webp";
import komal from "@/media/schools/design/graduates/komal-chauhan.webp";
import sneha from "@/media/schools/design/graduates/sneha-mahiwal.webp";
import latasha from "@/media/schools/design/graduates/latasha-nayak.webp";
import shruti from "@/media/schools/design/graduates/shruti.webp";
import khorong from "@/media/schools/design/graduates/khorong-rumundoi-chiru.webp";
import bhawna from "@/media/schools/design/graduates/bhawna.webp";
import muskan from "@/media/schools/design/graduates/muskan.webp";
import arpita from "@/media/schools/design/graduates/arpita.jpg";
import mehak from "@/media/schools/design/graduates/mehak-mittal.png";
import mahima from "@/media/schools/design/graduates/mahima.webp";
import tanya from "@/media/schools/design/graduates/tanya.webp";
import sameeksha from "@/media/schools/design/graduates/sameeksha.webp";
import pratibha from "@/media/schools/design/graduates/pratibha.webp";
import iirf from "@/media/schools/design/accreditations/iirf.webp";
import ugc from "@/media/schools/design/accreditations/ugc.webp";
import haryana from "@/media/schools/design/accreditations/government-of-haryana.webp";
import iso from "@/media/schools/design/accreditations/iso.webp";
import aiu from "@/media/schools/design/accreditations/aiu.webp";
import qsIGauge from "@/media/schools/design/accreditations/qs-i-gauge.webp";
import sanjivaniFace from "@/media/schools/design/alumni/sanjivani-soni.webp";
import sweetyFace from "@/media/schools/design/alumni/sweety.webp";
import kirtiFace from "@/media/schools/design/alumni/kirti-jangra.webp";
import poorvaFace from "@/media/schools/design/alumni/poorva-saini.webp";
import ritikaFace from "@/media/schools/design/alumni/ritika-jaiswal.webp";
import savitaFace from "@/media/schools/design/alumni/savita-ruhil.webp";
import madhuFace from "@/media/schools/design/alumni/madhu-dwivedi.webp";
import mohitFace from "@/media/schools/design/alumni/mohit-mehta.webp";
import sachinFace from "@/media/schools/design/alumni/sachin-rohilla.webp";
import yashFace from "@/media/schools/design/alumni/yash-bhambhu.webp";
import niteshMittal from "@/media/schools/design/advisory-board/nitesh-mittal.webp";
import rikhilNagpal from "@/media/schools/design/advisory-board/rikhil-nagpal.jpg";
import mansviPal from "@/media/schools/design/advisory-board/mansvi-pal.jpg";
import navdeepKumar from "@/media/schools/design/advisory-board/navdeep-kumar.jpg";
import victorBhattacharjee from "@/media/schools/design/advisory-board/victor-bhattacharjee.jpg";
import vikasBhargava from "@/media/schools/design/advisory-board/vikas-bhargava.jpg";
import vineetSuri from "@/media/schools/design/advisory-board/vineet-kumar-suri.jpg";
import pratikBiswas from "@/media/schools/design/advisory-board/pratik-biswas.jpg";
import rishiRajKapoor from "@/media/schools/design/advisory-board/rishi-rajkapoor.jpg";
import apurvaBharti from "@/media/schools/design/advisory-board/apurva-bharti.jpg";
import fdci from "@/media/schools/design/organisations/fdci.png";
import sofia from "@/media/schools/design/organisations/national-academy-of-art-sofia.png";
import silkMark from "@/media/schools/design/organisations/silk-mark.png";

const design = (p: string) => live(`/fashion/${p}`);

export const designSchool: School = fromCms({
  slug: "design",
  name: "School of Design",
  shortName: "Design",
  legacyPath: "/fashion/index.html",
  hue: "magenta",
  hero: {
    title: "Draw it, *make* it, show it.",
    text: "Degrees in fashion, interiors, products, communication and animation, taught in working studios in Gurugram.",
    photo: { src: hero, alt: "Two design students measuring and fitting a white dress on a stand" },
    badges: ["Five B.Des. (Hons.) degrees", "Any Class 12 stream"],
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
        pg: "Two years. M.Des. after a design or related degree with 55%; MBA Fashion Management after any degree with 55%.",
        phd: "After a relevant master's degree with 55%, through the university's entrance test and an interview.",
      },
      links: [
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
          link: { label: "Visiting experts", href: "/fashion/visiting-experts" },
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
      links: [{ label: "See all ten rooms", href: "/fashion/labs" }],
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
      // All twelve under "Meet Your Professors" on the live site's about page, in its order.
      people: [
        { name: "Dr. Sukhvir Singh", role: "Professor and Officiating Dean", photo: { src: sukhvir, alt: "" } },
        { name: "Dr. Pooja Gaba Adlakha", role: "Associate Professor and Associate Dean", photo: { src: pooja, alt: "" } },
        { name: "Dr. Harwinder Singh Sandhu", role: "Associate Professor", photo: { src: harwinder, alt: "" } },
        { name: "Mr. Anand Kumar Choudhary", role: "Associate Professor", photo: { src: anand, alt: "" } },
        { name: "Dr. Ayushi Kulshreshtha", role: "Assistant Professor and Head of Department", photo: { src: ayushi, alt: "" } },
        { name: "Ms. Geetanjali Solanki", role: "Assistant Professor", photo: { src: geetanjali, alt: "" } },
        { name: "Ar. Swati Sharma", role: "Assistant Professor", photo: { src: swati, alt: "" } },
        { name: "Ms. Tamanna Sharma", role: "Assistant Professor", photo: { src: tamanna, alt: "" } },
        { name: "Ms. Vaani Walecha", role: "Assistant Professor", photo: { src: vaani, alt: "" } },
        { name: "Mr. Robin Singh", role: "Assistant Professor", photo: { src: robin, alt: "" } },
        { name: "Ms. Sonakshi Pundir", role: "Assistant Professor", photo: { src: sonakshi, alt: "" } },
        { name: "Ms. Ruby", role: "Guest Faculty", photo: { src: ruby, alt: "" } },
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
      // Everyone on the live site's placements page: its 21 graduates, mixed so that one company's people are not side by side,
      // then the four interns on its congratulation posters, whose portraits are cut from those posters. Arpita's and Mehak
      // Mittal's jobs are not given there, only their companies.
      alumni: [
        { name: "Prakriti Adhikari", role: "Designing", org: "Biba Apparels", batch: "2021-25", photo: { src: prakriti, alt: "" } },
        { name: "Isha", role: "Designing", org: "Dhruv Kapoor Designs", batch: "2023-25", photo: { src: isha, alt: "" } },
        { name: "Khushi Maan", role: "Designing", org: "PDS Ltd", batch: "2022-26", photo: { src: khushi, alt: "" } },
        { name: "Sweety", role: "Assistant Designer", org: "Richa Global Exports", batch: "2020-24", photo: { src: sweety, alt: "" } },
        { name: "Soumya Garg", role: "Merchandising", org: "Newtimes Development", batch: "2023-25", photo: { src: soumya, alt: "" } },
        { name: "Vanshika Kaloniya", role: "Fashion Associate", org: "Flixstock India", batch: "2020-24", photo: { src: vanshika, alt: "" } },
        { name: "Latasha Nayak", role: "Merchandising", org: "PDS Ltd", batch: "2022-26", photo: { src: latasha, alt: "" } },
        { name: "Komal Chauhan", role: "Designing", org: "Infinity Designs", batch: "2021-25", photo: { src: komal, alt: "" } },
        { name: "Kirti Jangra", role: "Digital Marketing", org: "SGT University", batch: "2023-25", photo: { src: kirtiJangra, alt: "" } },
        { name: "Sanjivani Soni", role: "Assistant Merchandiser", org: "Richa Global Exports", batch: "2022-24", photo: { src: sanjivaniGrad, alt: "" } },
        { name: "Jyoti Chugh", role: "PD Merchant", org: "Ravels Apparels", batch: "2020-24", photo: { src: jyoti, alt: "" } },
        { name: "Khorong Rumundoi Chiru", role: "Merchandising", org: "PDS Ltd", batch: "2022-26", photo: { src: khorong, alt: "" } },
        { name: "Vaani Walecha", role: "Merchandising", org: "Concept Clothing", batch: "2023-25", photo: { src: vaaniGrad, alt: "" } },
        { name: "Arpita", role: "", org: "Amara & Co", batch: "2024-25", photo: { src: arpita, alt: "" } },
        { name: "Kirti Bhardwaj", role: "Fashion Associate", org: "Flixstock India", batch: "2020-24", photo: { src: kirtiBhardwaj, alt: "" } },
        { name: "Sneha Mahiwal", role: "Designing", org: "PDS Ltd", batch: "2022-26", photo: { src: sneha, alt: "" } },
        { name: "Bhawna", role: "Admissions and Marketing", org: "SGT University", batch: "2022-26", photo: { src: bhawna, alt: "" } },
        { name: "Mahima Gauba", role: "Designing", org: "Richa Global Exports", batch: "2023-25", photo: { src: mahimaGauba, alt: "" } },
        { name: "Mehak Mittal", role: "", org: "ORNAMAAS & Ojasvita Clothing", batch: "2024-25", photo: { src: mehak, alt: "" } },
        { name: "Shruti", role: "Merchandising", org: "PDS Ltd", batch: "2022-26", photo: { src: shruti, alt: "" } },
        { name: "Muskan", role: "Marketing", org: "SGT University", batch: "2022-26", photo: { src: muskan, alt: "" } },
        { name: "Mahima", role: "Internship, Furniture & Interior Design", org: "Navugam Interio", photo: { src: mahima, alt: "" } },
        { name: "Tanya", role: "Internship, Fashion Design", org: "Reliance Ritu Kumar", photo: { src: tanya, alt: "" } },
        { name: "Sameeksha", role: "Internship, Fashion Management", org: "SK Overseas", photo: { src: sameeksha, alt: "" } },
        { name: "Pratibha", role: "Internship, Fashion Design", org: "Reliance Ritu Kumar", photo: { src: pratibha, alt: "" } },
      ],
      /** Largest company first (its own yearly revenue, looked up in December 2026; small private firms by estimate). The row under the hero shows them in this order. */
      recruiters: ["Inditex", "Zara", "PDS", "Newtimes Group", "Richa Global", "Asmara", "Biba", "Reliance Ritu Kumar", "Flixstock", "Dhruv Kapoor", "Navugam", "Concept Clothing"],
      links: [
        { label: "Placements and training", href: design("placements.html") },
        { label: "Corporate Resource Centre", href: placementsUrl },
      ],
    },
    {
      // "Hear from our Alumni" on sgtuniversity.ac.in/fashion, word for word. `hue` is the colour each person wears.
      kind: "cards",
      id: "alumni",
      title: "Hear from our *Alumni*",
      items: [
        { title: "Sanjivani Soni", meta: "MBA (Fashion Management), SGT University", hue: "purple", photo: { src: sanjivaniFace, alt: "" }, text: "I am deeply indebted to my faculty at SGT University, whose guidance and support throughout the course helped me groom myself for the job I am passionate about." },
        { title: "Sweety", meta: "B.Design, SGT University", hue: "sweet", photo: { src: sweetyFace, alt: "" }, text: "SGT University has truly shaped my career journey. The faculty's guidance and the Placement Bootcamp were invaluable in preparing me for the real world. Their unwavering support helped me secure a job in design field, and I couldn’t be more grateful." },
        { title: "Kirti Jangra", meta: "B.Design, SGT University", hue: "sky", photo: { src: kirtiFace, alt: "" }, text: "I am grateful to the School of Design at SGT University for their guidance during my Bachelor of Design, inspiring me to pursue an MBA in Fashion Management. I am also gaining valuable experience as a social media intern in their Digital Marketing department, making this journey truly transformative." },
        { title: "Poorva Saini", meta: "B.Design, SGT University", hue: "gold", photo: { src: poorvaFace, alt: "" }, text: "My experience in SGT University was very good. I completed my degree in Fashion Design with a great score and good placement." },
        { title: "Ritika Jaiswal", meta: "B.Design, SGT University", hue: "mint", photo: { src: ritikaFace, alt: "" }, text: "My experience of the college was very good, I think it was the best college for me, I have learned so many things from here and whatever I am today is because of it." },
        { title: "Savita Ruhil", meta: "B.Design, SGT University", hue: "magenta", photo: { src: savitaFace, alt: "" }, text: "It was a good experience in Fashion department in SGT university, I enhanced my knowledge and learned so many things during my graduation." },
        { title: "Madhu Dwivedi", meta: "B.Design, SGT University", hue: "sweet", photo: { src: madhuFace, alt: "" }, text: "I am very happy to be a part of this university. I had done my fashion design degree with great enthusiasm. I loved all the cultural activities that happened in the university." },
        { title: "Mohit Mehta", meta: "B.Design, SGT University", hue: "gold", photo: { src: mohitFace, alt: "" }, text: "I did my MBA in Fashion from SGT University. It was a great experience to learn with creativity on both the platform online as well as offline. I enjoyed a lot during my project time, I have great bonding with this university." },
        { title: "Sachin Rohilla", meta: "B.Design (Fashion Design), SGT University", hue: "magenta", photo: { src: sachinFace, alt: "" }, text: "I have a lot of good memories with this university. One of the best memories I have is of our industrial visit in Jaipur in which we learnt so many things and enjoyed a lot." },
        { title: "Yash Bhambhu", meta: "B.Design (Fashion Design), SGT University", hue: "cyan", photo: { src: yashFace, alt: "" }, text: "I completed my fashion design degree from SGT University. My experience from this University was good as I learned so many things with great passion for fashion." },
      ],
    },
    {
      // "Industry Advisory Board" on sgtuniversity.ac.in/fashion: the same ten people, jobs and photos, in the same order.
      kind: "people",
      id: "industry",
      nav: "Industry",
      kicker: "Advised by people who do it.",
      title: "Industry Advisory Board",
      text: "The Industry Advisory Board helps shape the curriculum, and partners bring projects and workshops to campus.",
      links: [{ label: "What the board asked for", href: "/fashion/industry-advisory-board" }],
      people: [
        { name: "Mr. Nitesh Mittal", role: "Founder and CEO at Brawntex Industries Pvt Ltd", photo: { src: niteshMittal, alt: "" } },
        { name: "Mr. Rikhil Nagpal", role: "Founder and Design Evangelist, LWRN Studio, Sirsa", photo: { src: rikhilNagpal, alt: "" } },
        { name: "Mr. Mansvi Pal", role: "Associate Vice President, Xebia", photo: { src: mansviPal, alt: "" } },
        { name: "Mr. Navdeep Kumar", role: "General Manager, Plant Technical Head, BMD Pvt Ltd (LNJ Bhilwara Group)", photo: { src: navdeepKumar, alt: "" } },
        { name: "Mr. Victor Bhattacharjee", role: "Vice President, Strategic Initiatives, EVALUATE (by Trendsetters Skill Assessors Pvt Ltd)", photo: { src: victorBhattacharjee, alt: "" } },
        { name: "Mr. Vikas Bhargava", role: "Senior Consultant, Shree Siddhivinayak Apparel", photo: { src: vikasBhargava, alt: "" } },
        { name: "Mr. Vineet Kumar Suri", role: "Managing Director, Wall Art Private Limited", photo: { src: vineetSuri, alt: "" } },
        { name: "Mr. Pratik Biswas", role: "Senior Product Designer, Coursera", photo: { src: pratikBiswas, alt: "" } },
        { name: "Dr. (Ar.) Rishi RajKapoor", role: "Director AIA, Axis Colleges Kanpur, UP", photo: { src: rishiRajKapoor, alt: "" } },
        { name: "Ms. Apurva Bharti", role: "Founder & Creative Head, Mulbery Colours", photo: { src: apurvaBharti, alt: "" } },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      title: "Partners",
      groups: [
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
      // The three logos under the alumni on sgtuniversity.ac.in/fashion, where they have no heading. Take out `hidden` to show them.
      kind: "partners",
      id: "organisations",
      hidden: true,
      title: "Organisations",
      groups: [
        {
          title: "Organisations",
          items: [
            { name: "Fashion Design Council of India", logo: fdci },
            { name: "National Academy of Art, Sofia", logo: sofia },
            { name: "Silk Mark India", logo: silkMark },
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
      items: events,
      links: [{ label: "All news and events", href: design("news-and-events/index.html") }, { label: "Paridhanam, the fashion show", href: "/fashion/paridhanam" }],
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
  updated: "29 Dec 2026",
  seo: {
    title: "School of Design",
    description: "B.Des. (Hons.), M.Des., MBA Fashion Management and Ph.D. at SGT University's School of Design, Gurugram: fashion, interiors, products, communication and animation.",
  },
});
