/**
 * Faculty of Medicine & Health Sciences, /medical.
 *
 * Read 29 Dec 2026 on the faculty's own pages, sgtuniversity.ac.in/medical (home, about, 34 programmes, 21 departments, 32 news reports,
 * NMC information, Dean), and on sgthospital.org. The 34 programmes are in medicine-programmes.ts, the 306 teachers in medicine-people.ts,
 * the news in medicine-stories.ts, departments, hospital and NMC documents in medicine-details.ts. Links are the official addresses: `here()`
 * in src/medicine/pages.ts turns them into our own pages under /medical/ where there is one.
 *
 * For the faculty to settle. Nothing here has been guessed:
 * - The brochure (assets/brochures-2026/fmhs.pdf) gives a 404, so the page leads to the enquiry form instead.
 * - NMC page: "Status of Recognition of all courses" and "NMC Staff Attendance" have no document behind them.
 * - "Why FMHS" says "approved by the Medical Council of India", which the National Medical Commission replaced in 2020. Left out.
 * - MBBS is called a "five-year integrated" course in one place and 4.5 years with a year of internship in the table. The table is used.
 * - MD Emergency Medicine: "3 Years / 4 Semesters" and a fee per semester. 3 years and the fee are shown as printed.
 * - MS General Surgery prints another programme's name as its admission process; MD General Medicine links the syllabus as its scheme.
 * - MD Biochemistry, Pharmacology and Respiratory Medicine are "As per UGC norms" in the list and 3 years on their own pages.
 * - The Department of Biochemistry dates itself to 2009, the college to 2010.
 * - Several departments' texts name heads whom the directory no longer lists as such.
 * - There is no advisory board on the official pages, so that section is left out, and no partner of the faculty's own: the partners below
 *   are the university's. The recruiters are the healthcare names on the university's own graphic of its recruiters.
 */
import { live as fromCms } from "@/lib/cms";
import type { School } from "./types";
import { faculty } from "./medicine-people";
import { live } from "@/data/site";
import hero from "@/media/schools/medicine/photos/newborn-manikin.webp";
import lecture from "@/media/schools/medicine/photos/biochemistry-class.webp";
import laboratory from "@/media/schools/medicine/photos/microscopy-lab.webp";
import skills from "@/media/schools/medicine/photos/cpr-simulation.webp";
import round from "@/media/schools/medicine/photos/ward-round.webp";
import theatre from "@/media/schools/medicine/photos/operating-theatre.webp";
import research from "@/media/schools/medicine/photos/safety-cabinet.webp";
import dean from "@/media/schools/medicine/faculty/dr-satya-vrat-arya.webp";
import iirf from "@/media/schools/medicine/accreditations/iirf.webp";
import ugc from "@/media/schools/medicine/accreditations/ugc.webp";
import haryana from "@/media/schools/medicine/accreditations/haryana.webp";
import iso from "@/media/schools/medicine/accreditations/iso.webp";
import aiu from "@/media/schools/medicine/accreditations/aiu.webp";
import qs from "@/media/schools/medicine/accreditations/qs-i-gauge.webp";
import nmc from "@/media/schools/medicine/accreditations/nmc.webp";
import nabh from "@/media/schools/medicine/accreditations/nabh.webp";
import nabl from "@/media/schools/medicine/accreditations/nabl.webp";

const page = (p: string) => live(`/medical/${p}`);

export const medicineSchool: School = fromCms({
  slug: "medicine",
  name: "Faculty of Medicine & Health Sciences",
  shortName: "Medicine",
  legacyPath: "/medical/index.html",
  hue: "blue",
  hero: {
    title: "Faculty of Medicine & Health Sciences",
    text: "Study for the MBBS, MD, MS, M.Sc., MPH or Ph.D. beside the wards of our own 810-bed teaching hospital.",
    photo: { src: hero, alt: "A teacher shows students how to care for a newborn, on a manikin" },
  },
  sections: [
    {
      kind: "careers",
      id: "recruiters",
      title: "Healthcare employers who recruit at SGT University",
      /** Largest company first (its own yearly revenue, looked up in December 2026; small private firms by estimate). The row under the hero shows them in this order. */
      recruiters: ["Cipla", "Glenmark", "Max Healthcare", "Medanta The Medicity", "BLK-Max Super Speciality Hospital", "CK Birla Hospital", "Aakash Healthcare", "Ozone Pharmaceuticals"],
    },
    {
      kind: "intro",
      id: "about",
      nav: "About",
      title: "A medical college with its own teaching hospital",
      paragraphs: [
        "SGT Medical College, Hospital & Research Institute opened in 2010. Today the Faculty of Medicine & Health Sciences teaches medicine from the first lecture in anatomy to the doctorate.",
        "Its 21 departments teach, care for patients and do research, on the same campus as SGT Hospital.",
        "Classes are held in air-conditioned lecture halls, in museums with modern equipment and in practical laboratories, with a well-stocked library.",
        "Beyond lectures and practicals, the college puts weight on research. The Indian Council of Medical Research (ICMR), the DST and SGT University's own intramural scheme have approved and funded projects proposed by teachers and students.",
      ],
      stats: [
        { value: "2010", label: "Founded", note: "As SGT Medical College, Hospital & Research Institute" },
        { value: "34", label: "Programmes", note: "From MBBS to MD, MS, M.Sc., MPH and Ph.D." },
        { value: "21", label: "Departments", note: "Pre-clinical, para-clinical and clinical" },
        { value: "306", label: "Teachers", note: "In the faculty's directory, December 2026" },
        { value: "810", label: "Hospital beds", note: "720 of them for teaching" },
      ],
    },
    { kind: "news", id: "news", nav: "News", title: "News, events and student life", items: [], links: [{ label: "All news and events", href: page("news-and-events/index.html") }] },
    { kind: "programmes", id: "study", nav: "Programmes", title: "Find your programme", text: "Start from what you have already finished. All 34 programmes and their fees are on this page.", schools: ["medical"], links: [{ label: "Compare all 34 programmes", href: page("programmes/index.html") }] },
    {
      kind: "chapters",
      id: "learning",
      nav: "Clinical learning",
      title: "From the lecture hall to the ward",
      items: [
        { title: "Foundational sciences", text: "Anatomy, physiology and biochemistry come first: how the body is built, how it works and what keeps it alive.", photo: { src: lecture, alt: "A teacher asks two students to the front of a full lecture theatre" } },
        { title: "Practical laboratories", text: "In the laboratories and the museums, students work with microscopes, specimens and models, and see for themselves what the lecture described.", photo: { src: laboratory, alt: "Students work at microscopes along the benches of a laboratory" } },
        { title: "Clinical skills", text: "Resuscitation and other procedures are practised on manikins before they are needed at the bedside.", photo: { src: skills, alt: "Three students practise resuscitation on a manikin" } },
        { title: "At the bedside", text: "On ward rounds, students stand with a senior doctor at the patient's bed and learn how a diagnosis is reached.", photo: { src: round, alt: "A senior doctor teaches a group of students at a patient's bed" } },
        { title: "SGT Hospital", text: "Residents and interns train in the wards, the operating theatres and the intensive care units of the 810-bed hospital.", photo: { src: theatre, alt: "An operating theatre of SGT Hospital" }, link: { label: "Visit SGT Hospital", href: "https://sgthospital.org/" } },
        { title: "Research", text: "Projects by teachers and students have been funded by ICMR, the DST and the university. Ph.D. programmes are offered in six subjects.", photo: { src: research, alt: "A scientist in protective clothing pipettes in a safety cabinet" }, link: { label: "Research publications (PDF)", href: live("/assets/docs/faculty/medical/nmc-information/research-publications.pdf") } },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      title: "SGT University's partner universities",
      groups: [{ title: "Partner universities", items: ["AIMST University", "Ajman University", "BHMS Business & Hotel Management School", "Binawan University", "Budapest Metropolitan University", "Hungarian University of Fine Arts", "Keele University", "Manipal University College Malaysia", "Polonia University", "The Hebrew University of Jerusalem", "The University of Queensland", "Universiti Sains Malaysia", "Universiti Teknologi MARA", "University of Kent", "University of Plymouth", "Vilnius Tech"].map((name) => ({ name })) }],
    },
    {
      kind: "leader",
      id: "dean",
      title: "Message from the Dean",
      name: "Dr. Satya Vrat Arya",
      role: "Dean, Faculty of Medicine & Health Sciences",
      photo: { src: dean, alt: "Dr. Satya Vrat Arya" },
      quote: "We aspire to prepare future healthcare professionals to navigate technological advancements while upholding patient safety, ethical practices, compassion, and professional integrity.",
      // The message word for word; the page shows the sentence above and opens the whole.
      paragraphs: [
        "Greetings to all,",
        "Welcome to the Faculty of Medicine and Health Sciences (FMHS), SGT University, Gurugram. As a part of the NAAC A+ accredited SGT University, FMHS is committed to excellence in medical education, research, and patient care. Our goal is to provide high-quality undergraduate and postgraduate medical training across major disciplines while fostering professional competence, ethical values, and a holistic approach to healthcare. With experienced faculty, state-of-the-art infrastructure, and a learner-centric environment, we encourage academic excellence, innovation, and lifelong learning.",
        "Recognising the transformative potential of Artificial Intelligence (AI) in Healthcare, FMHS aims to embrace emerging technologies and digital innovations shaping the future of medical education and clinical practice. Through responsible AI adoption, digital literacy, and interdisciplinary collaboration, we aspire to prepare future healthcare professionals to navigate technological advancements while upholding patient safety, ethical practices, compassion, and professional integrity.",
      ],
      link: { label: "About the Dean", href: page("meet-the-dean.html") },
    },
    { kind: "people", id: "faculty", nav: "Faculty", title: "The people who teach here", people: faculty, links: [{ label: "Everyone, department by department", href: page("about.html") }] },
    {
      kind: "cards",
      id: "alumni",
      title: "Alumni on their years here",
      items: [
        { title: "Dr. Prem", meta: "Medical Officer In-charge, Primary Health Centre, Baroda, Sonipat", text: "The curriculum at SGT medical college was comprehensive and well-structured. The faculty members were not only knowledgeable but also approachable, always willing to clarify doubts and engage in meaningful discussions." },
        { title: "Dr. Dikshant Verma", meta: "Resident Doctor, CK Birla Hospital, Gurgaon", text: "The curriculum at SGT medical college was comprehensive and well-structured. It provided a strong foundation in basic sciences, clinical knowledge, and practical skills. The faculty provided us guidance, mentorship, and support." },
        { title: "Dr. Sanjana Mahiwal", meta: "Resident Doctor, Indira Gandhi Hospital, Dwarka, New Delhi", text: "The Faculty of Medical and Health Sciences at SGT has state-of-the-art infrastructure and teaching fraternity. It offers a beautiful blend of academic and extracurricular activities to nurture budding professionals' talents." },
      ],
    },
    {
      // From sgtuniversity.ac.in/faq.html, the MBBS page and the page of MD Emergency Medicine.
      kind: "faq",
      id: "faq",
      nav: "FAQ",
      title: "Questions applicants ask",
      items: [
        { q: "Which entrance examination do I need for MBBS?", a: "The National Eligibility and Entrance Test (NEET) is the only entrance examination for admission to MBBS at SGT University." },
        { q: "How long is the MBBS course?", a: "4.5 years of academic study followed by a mandatory internship of one year, 5.5 years in all." },
        { q: "What do I need for the MD in Emergency Medicine?", a: "Candidates must possess an MBBS degree, complete the compulsory internship, and qualify for NEET-PG." },
        { q: "Is research part of the MD in Emergency Medicine?", a: "Yes. Residents actively participate in research projects, journal clubs, seminars, conferences, and dissertation work as part of the curriculum." },
        { q: "What documents are required along with the application form?", a: "Original marksheets and pass certificates of the 10th and 12th grades; for PG programmes the original graduation marksheet and degree; passport-size photographs of yourself, your mother and your father; a copy of the Aadhaar card; the original character and migration certificates; a copy of the Haryana domicile; and a caste or gap certificate, if applicable." },
        { q: "Can I apply before my 10+2 or final-year results are out?", a: "Yes, provisional admission will be allowed, subject to the submission of mark sheets before the session starts." },
        { q: "How can I pay the fees?", a: "Through the ERP portal from your own log-in, by net banking, debit or credit card, wallet or UPI, or by a demand draft payable at Gurugram. Cheques and direct NEFT or RTGS transfers are not accepted." },
        { q: "Can the fees be paid in instalments?", a: "No." },
        { q: "Does SGT University help with student loans?", a: "Yes, assistance is provided on how to proceed with a bank loan and contact the bank." },
        { q: "Is there a hostel on the campus, and is it compulsory?", a: "There are separate hostels for girls and boys on the campus. They are not compulsory; students can travel to the university from any residence of their choice." },
        { q: "What does the hostel cost?", a: "₹2,00,000 in a room for two, ₹1,80,000 for three and ₹1,40,000 for four, mess charges included. Hostel fees are paid yearly." },
        { q: "When is the admission office open?", a: "Monday to Saturday, 8:30 a.m. to 4:30 p.m." },
      ],
    },
    {
      // The nine marks under "Our Accreditations, For Medicine & Health Sciences", grouped by what they stand for.
      kind: "partners",
      id: "accreditations",
      title: "Recognition and NMC information",
      groups: [
        { title: "The university", items: [
          { name: "University Grants Commission", logo: ugc },
          { name: "Government of Haryana", logo: haryana },
          { name: "Association of Indian Universities", logo: aiu },
          { name: "IIRF ranking", logo: iirf },
          { name: "QS I-GAUGE rating", logo: qs },
          { name: "ISO certification", logo: iso },
        ] },
        { title: "Medical education", items: [{ name: "National Medical Commission", logo: nmc }] },
        { title: "Hospital and laboratory", items: [{ name: "NABH, for SGT Hospital", logo: nabh }, { name: "NABL, for laboratories", logo: nabl }] },
      ],
      links: [{ label: "All accreditations and rankings", href: live("/about/accreditations-ranking.html") }, { label: "Public self-disclosure", href: live("/public-self-disclosure") }],
    },
  ],
  contact: {
    title: "Talk to the School",
    text: "Ask about a programme, counselling or a visit to the campus and the hospital.",
    email: "admissions@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
  },
  updated: "29 Dec 2026",
  seo: {
    title: "MBBS, MD, MS and Medical Research in Gurugram",
    description: "Faculty of Medicine & Health Sciences, SGT University, Gurugram: MBBS, MD, MS, Medical M.Sc., MPH and Ph.D. in 21 departments with an 810-bed teaching hospital.",
  },
});
