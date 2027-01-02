/**
 * Faculty of Pharmacy, /pharmacy.
 *
 * Checked 29 Dec 2026 against the faculty's own pages, sgtuniversity.ac.in/pharmacy (home, about, all 13
 * programmes, faculty profiles, dean, all 31 news pages) and its FAQ document (web-v2/src/data/faqs.json). The
 * words are the faculty's own; only slips of typing and capitals are put right. What a School has no field for
 * (vision, mission, each programme's facts and documents, laboratories, more photographs) is in pharmacy-details.ts.
 * Two of the 31 news pages tell of 2024 events again; they are linked from those events and not listed twice.
 * INTERIM items need the faculty's sign-off:
 * - Name: the site says both "Faculty of Pharmacy" and "SGT College of Pharmacy". The page uses the first as its name.
 * - PCI: the home page says every programme is approved; the letter it links to is for 2024-25 only. Ask for the current one.
 * - Hospital beds: the B.Pharm. page says 810; other pages of the university say 850+ and 500.
 * - Teachers' titles differ between the list and the profiles for Dr. Ravi Kant (associate, assistant) and Dr. Tripti
 *   Arora (Dr., Ms.); the list is used. The profiles of Prof. (Dr.) Sonal Setya and Prof. (Dr.) Vijay Bhalla give them a
 *   further post each: `posts` in pharmacy-details.ts. Dr. Avneet Kaur has no profile page.
 * - There is no advisory board, and no partner university of the faculty's own, on the official pages.
 * - Two logos seem to belong to other companies. "Belco" is the mark of an exporter of fruit and vegetables; "NextGen Pharma"
 *   is that of a company in Puerto Rico, not of NextGen Pharma India. Both are as the faculty's own page has them.
 * - Questions that say the same: "Industrial Pharmacy Lab?" and "Industrial Pharmacy Laboratory?" are one question asked
 *   twice. "Practical laboratory exposure?", "What types of Pharmacy laboratories?" and "Phytopharmaceutical Laboratory?"
 *   repeat each other in part. All are shown until the faculty says which to keep.
 */
import { live as fromCms } from "@/lib/cms";
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
import hero from "@/media/pharmacy-microscopes.jpg";
import research from "@/media/schools/pharmacy/photos/lab-pharmacology-2.webp";
import practical from "@/media/schools/pharmacy/photos/step-laboratory.webp"; // pharmacy-about-banner.webp without the dark layer over it, and turned the right way round
import portrait from "@/media/schools/pharmacy/photos/pharmacy-hero-section.webp";

const page = (p: string) => live(`/pharmacy/${p}`);
const news = (p: string) => page(`news-and-events/${p}`);
const teacher = (p: string) => page(`professors/${p}`);
const img = (p: string) => asset(`/assets/images/faculty/pharmacy/${p}`);
const face = (file: string) => ({ src: img(`professors/${file}`), alt: "" });
const shot = (file: string, alt: string) => ({ src: img(`news-and-events/${file}`), alt });

export const pharmacySchool: School = fromCms({
  slug: "pharmacy",
  name: "Faculty of Pharmacy",
  shortName: "Pharmacy",
  legacyPath: "/pharmacy/index.html",
  hue: "mint",
  hero: {
    title: "Faculty of Pharmacy",
    text: "Established in 2015, the SGT College of Pharmacy offers Diploma to Ph.D. programmes, approved by the Pharmacy Council of India (PCI), wherever applicable.", // the official text, shortened at the faculty page's review
    photo: { src: hero, alt: "Pharmacy students at microscopes" },
  },
  sections: [
    {
      kind: "careers",
      id: "careers",
      title: "Companies that recruit our students",
      /** Largest company first (its own yearly revenue, looked up in December 2026; small private firms by estimate). The row under the hero shows them in this order. */
      recruiters: ["GSK", "Sun Pharma", "Apollo Hospitals", "Mankind", "Dabur", "Religare Health Insurance", "Alembic", "Cadila Pharmaceuticals", "Systopic", "Ozone Pharmaceuticals", "Belco Pharma", "Radicura", "NextGen Pharma", "Pharma Synth", "Belco"],
    },
    {
      kind: "intro",
      id: "about",
      nav: "About",
      title: "About the Faculty",
      paragraphs: [
        "The SGT College of Pharmacy was established in 2015 and is one of the top pharmacy schools in the nation, offering doctoral degrees in pharmacy and philosophy, as well as bachelor's degrees and diplomas in pharmacy, all of which are approved by the Pharmacy Council of India. The College of Pharmacy is actively engaged in delivering advanced training in pharmaceutical sciences and conducting cutting-edge research in the field.",
        "According to recent Government of India reports and Invest India, the Indian pharmaceutical industry is one of the fastest-growing sectors in the country. India ranks as the third-largest pharmaceutical producer by volume and is the largest supplier of generic medicines globally. The domestic pharmaceutical market, valued at approximately USD 60 billion, is projected to reach USD 130 billion by 2030, driven by innovation, research, manufacturing, and exports. The pharmacy faculty is committed to meeting these evolving healthcare and industry needs by providing high-quality pharmacy education.",
      ],
      // Each has its atom in the model: see components/pharmacy/Facts.astro.
      stats: [
        { value: "2015", label: "Established", note: "SGT College of Pharmacy" },
        { value: "5", label: "Departments", note: "And one director of research" },
        { value: "13", label: "Programmes", note: "Diploma to Ph.D." },
        { value: "43", label: "Teachers", note: "In the faculty's directory" },
        { value: "13+", label: "Pharmacy laboratories", note: "Organic synthesis to neuropharmacology" },
        { value: "810", label: "Hospital beds", note: "At SGT Hospital, for Pharmacy Practice" },
      ],
      photo: { src: portrait, alt: "Students looking through microscopes in a pharmacy laboratory" },
    },
    {
      kind: "news",
      id: "student-life",
      nav: "Student life",
      title: "News, events and student life",
      text: "The Faculty offers industry-relevant workshops, lab-based learning, and field exposure, preparing students with the practical expertise needed for impactful careers in pharmaceutical sciences. As part of one of the best pharmacy colleges in Delhi NCR, SGT University's Faculty of Pharmacy is designed to deliver a blend of rigorous academic training and real-world experience.",
      items: [
        { title: "SGT College of Pharmacy Celebrates World Pharmacist Day 2026", date: "2026-09-25", tag: "Event", href: news("celebrates-world-pharmacist-day.html"), photo: shot("Picture - World pharmacist day.jpg", "Poster for World Pharmacist Day 2026: Empowering pharmacists for healthier futures") },
        { title: "SGT College of Pharmacy Organises Entrepreneur Achievers Galaxy Award 2026", date: "2026-09-24", tag: "Achievement", href: news("organises-entrepreneur-achievers-galaxy-award.html"), photo: shot("Picture - Entrepreneur Achievers Galaxy Award 2026.jpg", "Poster for the Pharma Entrepreneur Achievers Galaxy Awards 2026") },
        { title: "Haryana's Only QCI 'A' Grade Accredited Pharmacy Institution", date: "2026-07-27", tag: "Achievement", href: news("haryanas-only-qci-a-grade-accredited-pharmacy-institution.html"), photo: shot("haryanas-only-qci-a-grade-accredited-pharmacy-institution.webp", "Announcement of the Quality Council of India 'A' grade for SGT College of Pharmacy") },
        { title: "PharmaPICK 3.0: Mega Job Fest 2026 Successfully Organized by SGT College of Pharmacy", date: "2026-06-12", tag: "Event", href: news("pharmapick-3-job-fest.html"), photo: shot("pharmapick3-3.webp", "A student being interviewed at PharmaPICK 3.0") },
        { title: "National Technology Day 2026", date: "2026-05-15", tag: "Event", href: news("national-technology-day-2026.html"), photo: shot("ntd4.webp", "The audience in the auditorium on National Technology Day") },
        { title: "Navigating Excellence in Clinical Research", date: "2026-05-05", tag: "Event", href: news("navigating-excellence-in-clinical-research.html"), photo: shot("conference3.webp", "Students filling the auditorium for the clinical research conference") },
        { title: "Pharma Anveshan 2026", date: "2026-03-23", tag: "Event", href: news("pharma-anveshan-2026.html"), photo: shot("anvsn 5.jpg", "Students in the audience at Pharma Anveshan 2026") },
        { title: "Awareness Session on the Importance of HPV Disease Prevention", date: "2025-08-29", tag: "Event", href: news("importance-of-hpv-disease-prevention.html"), photo: shot("hpv1.webp", "Speakers and teachers with a memento after the HPV session") },
        { title: "Workshop on “Statistical Tools Used in Health Sciences Research”", date: "2025-08-28", tag: "Event", href: news("statistical-tools-used-in-health-sciences-research.html"), photo: shot("statastical1.webp", "Speakers and teachers after the workshop on statistical tools") },
        { title: "MoU with Dr. Nature Wellness Pvt. Ltd., Jaipur", date: "2025-08-27", tag: "News", href: news("mou-with-dr-nature-wellness-pvt-ltd-jaipur.html"), photo: shot("mou-dr-wellness1.webp", "The two sides holding the signed MoU with Dr. Nature Wellness") },
        { title: "Deeksharambh", date: "2025-08-24", tag: "Event", href: news("deeksharambh-2025.html"), photo: shot("deeksharambh1.webp", "New students in a lecture hall at Deeksharambh") },
        { title: "Scholarship and Fellowship Programs for Research Scholars in Taipei Medical University, Taiwan", date: "2025-08-01", tag: "Research", href: news("scholarship-and-fellowship-programs-for-research-scholars-in-taiwan.html"), photo: shot("taipai1.webp", "Speakers and teachers after the session on Taipei Medical University") },
        { title: "Research Proposal and Book Writing: Strategies for Academic Excellence", date: "2025-07-04", tag: "Research", href: news("research-proposal-and-book-writing.html"), photo: shot("research-proposal1.webp", "A speaker being welcomed at the research writing session") },
        { title: "PharmaPICK 2.0: Step into the Future of Pharmacy Careers", date: "2025-06-27", tag: "Event", href: news("pharmapick-2.0-job-fest.html"), photo: shot("pharma-pic.webp", "Group photograph at PharmaPICK 2.0") },
        { title: "From Campus to Clinic - A Powerful Pharma Partnership", date: "2025-04-24", tag: "News", href: news("from-campus-to-clinic-a-powerful-pharma-partnership.html"), photo: shot("clinic3.webp", "The two sides holding the signed MoU with Systopic Laboratories") },
        { title: "Pharma Anveshan 2025", date: "2025-03-07", tag: "Event", href: news("pharma-anveshan-2025.html"), photo: shot("pharma-anwesham.webp", "Lighting the lamp at Pharma Anveshan 2025") },
        { title: "Educational Visit to the Indian Pharmacopoeia Commission (IPC), Ghaziabad", date: "2025-02-17", tag: "Event", href: news("educational-visit-to-ipc.html"), photo: shot("ipc2.webp", "Students in white coats in a laboratory of the Indian Pharmacopoeia Commission, Ghaziabad") },
        { title: "Landmark MoU with Marengo Asia Hospitals", date: "2025-02-16", tag: "News", href: news("landmark-mou-with-marengo-asia-hospitals.html"), photo: shot("Landmark MoU with Marengo Asia Hospitals.jpg", "The two sides holding the signed MoU with Marengo Asia Hospitals, Gurugram") },
        { title: "Academia-Industry Interaction Session", date: "2025-01-24", tag: "Event", href: news("academia-industry-interaction.html"), photo: shot("academia3.webp", "A speaker presenting a company to teachers") },
        { title: "Two Days Workshop on Revised Pharmacy Syllabus for the Pharmaceutics specialization", date: "2024-09-16", tag: "Event", href: news("two-days-workshop-on-revised-pharmacy-syllabus.html"), photo: shot("pharmacy-syllabus.webp", "Teachers reading syllabus drafts at the workshop") },
        { title: "Faculty Development Program (FDP) on “Universal Human Values”", date: "2024-09-11", tag: "Event", href: news("fdp-on-universal-human-values.html"), photo: shot("human-values3.webp", "Participants listening in the hall during the programme on human values") },
        { title: "Pharma Anveshan 2024", date: "2024-03-06", tag: "Event", href: news("pharma-anveshan-2024.html"), photo: shot("anveshan-3.webp", "Students on the stage at Pharma Anveshan 2024") },
        { title: "World Pharmacists Day on September 25", date: "2023-09-25", tag: "Event", href: news("world-pharmasists-day-on-september-25.html"), photo: shot("WORLD PHARMASISTS DAY ON September 25-b.webp", "Students holding up the posters they made for World Pharmacists Day") },
        { title: "Poster Presentation Competition at AIIMS, Delhi on 20th – 21st July 2023", date: "2023-07-21", tag: "Event", href: news("poster-presentation-competition-at-aiims-delhi-on-20-th-21-st-july-2023.html"), photo: shot("Poster Presentation Competition at AIIMS, DELHI-b.webp", "Students and teachers round a table at the poster presentation competition") },
        { title: "National Conference on the theme, “Pandemic of Anti-Microbial Resistance: Role of Pharmacist in Preparedness”", date: "2023-07-14", tag: "Event", href: news("national-conference-on-the-theme-pandemic-of-anti-microbial-resistance-role-ofpharmacist-in-preparedness.html"), photo: shot("National Conference on the theme.webp", "Guests and teachers at the national conference") },
        { title: "Workshop (Alumni talk) on Clinical Pharmacy Services", date: "2023-04-28", tag: "Event", href: news("workshop-on-clinical-pharmacy-services.html"), photo: shot("workshop-cps-4.webp", "Students in white coats at the clinical pharmacy workshop") },
        { title: "Awareness and Health Check-up Camp", date: "2023-04-28", tag: "Event", href: news("awareness-and-health-check-up-camp.html"), photo: shot("Awareness and Health Check-up Camp.webp", "Students setting out for the health check-up camp, with a banner and the university bus") },
        { title: "Expert Talk on Process of Innovation, Development, TRL, Commercialization of lab Technologies & Tech Transfer", date: "2023-04-28", tag: "Event", href: news("expert-talk-on-process-of-innovation-development-trl-commercialization-of-lab-technologies-tech-transfer.html"), photo: shot("Expert Talk on Process of Innovation, Development.webp", "Speakers on the stage after the expert talk") },
        { title: "Tuberculosis: The Walking Time Bomb", date: "2023-04-28", tag: "Event", href: news("tuberculosis-the-walking-time-bomb.html"), photo: shot("Tuberculosis The Walking Time Bomb-a.webp", "Students and teachers at the tuberculosis event") },
      ],
      links: [{ label: "All news and events", href: news("index.html") }, { label: "Pharmacy blog", href: page("blogs/") }],
    },
    {
      kind: "programmes",
      id: "programmes",
      nav: "Programmes",
      title: "Programmes",
      schools: ["pharmacy"],
      links: [{ label: "Fee sheet for 2024-25 (PDF)", href: live("/assets/docs/fees/pharmacy.pdf") }], // older, and lower, than the fees of each programme
    },
    {
      kind: "chapters",
      id: "learning",
      nav: "Learning",
      title: "How students learn",
      items: [
        { title: "Foundations", text: "Five working departments and novel teaching-learning methodologies using digital technologies.", photo: { src: portrait, alt: "Students in white coats at a row of microscopes" } },
        { title: "Laboratory learning", text: "Hands-on practical training in laboratories equipped with industrial-use fume hoods, rotatory evaporators, high vacuum pumps, ventilated cabinets, and fire-resistant cabinets.", photo: { src: practical, alt: "A student using a pipette beside shelves of reagents" } },
        { title: "Research", text: "Highly sophisticated organic synthesis labs for research projects, and a Molecular Modelling cum Bioinformatics Laboratory with advanced software.", photo: { src: research, alt: "Students at a row of microscopes, one turning the focus" } },
        { title: "Practical exposure", text: "Pharmacy Practice at the 810-bed hospital, skill-building at the National Reference Simulation Centre (NRSC), industrial visits and a final-year project.", photo: shot("Awareness and Health Check-up Camp-b.webp", "Students in white coats and gloves testing a visitor at a health check-up camp") },
        { title: "Professional development", text: "Internship opportunities in Niti Aayog and the Indian Pharmacopoeia Commission (IPC), and academic and industrial collaborations with the best players in the field.", photo: shot("pharmapick3-4.webp", "An interview across a table at PharmaPICK 3.0") },
      ],
    },
    {
      // The five departments, with the laboratories the FAQ document lists under each. The photographs, and what belongs to no one department, are in pharmacy-details.ts.
      kind: "cards",
      id: "departments",
      title: "Five departments and their laboratories",
      items: [
        { title: "Pharmacognosy", meta: "Prof. (Dr.) Dinesh Kumar Yadav", text: "Pharmacognosy Lab\nAdvanced Phytopharmaceutical Lab" },
        { title: "Pharmaceutics", meta: "Prof. (Dr.) Neelkant Prashad", text: "Pharmaceutics – I Lab\nPharmaceutics – II Lab\nAdvanced Industrial Lab, with multi-mill and 8-station rotary compression machine\nIndustrial Lab cum Machine Room" },
        { title: "Pharmacology", meta: "Prof. (Dr.) Sandeep Kumar Yadav", text: "Pharmacology – I Lab\nPharmacology – II Lab\nNeuropharmacology Lab" },
        { title: "Pharmacy Practice", meta: "Prof. (Dr.) Sonal Setya", text: "Access to facilities of the 810-bed SGT Medical College, Hospital, and Research Institute" },
        { title: "Pharmaceutical Chemistry and Quality Assurance", meta: "Prof. (Dr.) Sucheta", text: "Pharmaceutical Chemistry Lab\nOrganic Synthesis Laboratory\nCentral Synthetic Chemistry Laboratory" },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      nav: "Partners",
      title: "Partner universities and knowledge partners",
      groups: [
        {
          title: "The Faculty's knowledge partners",
          items: [
            { name: "Systopic Laboratories", note: "MoU, April 2025" },
            { name: "Marengo Asia Hospitals", note: "MoU, February 2025" },
            { name: "Dr. Nature Wellness", note: "MoU, August 2025" },
          ],
        },
        {
          title: "SGT University's partner universities",
          items: ["AIMST University", "Ajman University", "BHMS Business & Hotel Management School", "Binawan University", "Budapest Metropolitan University", "Hungarian University of Fine Arts", "Keele University", "Manipal University College Malaysia", "Polonia University", "The Hebrew University of Jerusalem", "The University of Queensland", "Universiti Sains Malaysia", "Universiti Teknologi MARA", "University of Kent", "University of Plymouth", "Vilnius Tech"].map((name) => ({ name })),
        },
      ],
    },
    {
      kind: "leader",
      id: "dean",
      nav: "Dean",
      title: "Message from the Dean",
      name: "Prof. (Dr.) Vinod Kumar Gauttam",
      role: "Dean, Faculty of Pharmacy",
      photo: { src: asset("/assets/images/faculty/pharmacy/home/Dr. Vinod.jpg"), alt: "Prof. (Dr.) Vinod Kumar Gauttam" },
      // The faculty prints his introduction where a message would be. Word for word; only the breaks between paragraphs are ours.
      quote: "",
      paragraphs: [
        "Dr. Vinod Kumar Gauttam is a Doctorate in Pharmacy from PTU, Kapurthala, Punjab, and a recipient of the Best Principal (CEGR, New Delhi), Eminent Principal (IPA, MP State Branch, Indore), and Best Researcher awards. He has a total of 19 years of experience, out of which around 10 years he worked as an administrator and served as a GM (Operations) at a nutraceutical industry and also as Principal at different institutes of pharmacy, respectively.",
        "He has published more than 50 research and review articles in reputed journals, 04 books, and 15 book chapters with international publishers. He also has 08 copyrights and 03 Indian design patent grants to his credit. Besides this, more than 20 PG students have completed their dissertation projects under his supervision.",
        "Further, he is a scientific advisor to five food and nutraceutical companies in the country. As far as his industrial research outcomes are concerned, he has developed around 20 nutraceutical category products for the domestic and international markets. He has obtained research grants from AICTE and nutraceutical companies worth more than INR 45 lakh.",
      ],
      link: { label: "The Dean's page", href: page("meet-the-dean.html") },
    },
    {
      // Everyone in the faculty's directory, in its order. The groups are the directory's own designations. `area` is given where the directory or the teacher's own profile gives it.
      kind: "people",
      id: "faculty",
      nav: "Faculty",
      title: "Faculty members",
      people: [
        { name: "Prof. (Dr.) Dinesh Kumar Yadav", role: "Head of Department", area: "Pharmacognosy", photo: face("dr-dinesh-kumar-yadav.webp"), href: teacher("dr-dinesh-kumar-yadav.html") },
        { name: "Prof. (Dr.) Neelkant Prashad", role: "Head of Department", area: "Pharmaceutics", photo: face("dr-neelkant-prasad.webp"), href: teacher("dr-neelkant-prasad.html") },
        { name: "Prof. (Dr.) Sandeep Kumar Yadav", role: "Head of Department", area: "Pharmacology", photo: face("Dr sandeep.webp"), href: teacher("dr-sandeep.html") },
        { name: "Prof. (Dr.) Sonal Setya", role: "Head of Department", area: "Pharmacy Practice", photo: face("dr-sonal-setya.webp"), href: teacher("dr-sonal-setya.html") },
        { name: "Prof. (Dr.) Sucheta", role: "Head of Department", area: "Pharmaceutical Chemistry and Quality Assurance", photo: face("dr-sucheta.webp"), href: teacher("dr-sucheta.html") },
        { name: "Prof. (Dr.) Vijay Bhalla", role: "Professor", area: "Pharmaceutics", photo: face("dr-vijay-bhalla.webp"), href: teacher("prof-dr-vijay-bhalla.html") },
        { name: "Dr. Vijay Sharma", role: "Professor", photo: face("dr-vijay-sharma.webp"), href: teacher("dr-vijay-sharma.html") },
        { name: "Dr. Ravi Kant", role: "Associate Professor", photo: face("dr-ravi-kant.webp"), href: teacher("dr-ravi-kant.html") },
        { name: "Dr. Avneet Kaur", role: "Associate Professor", photo: face("dr-avneet-kaur.webp") },
        { name: "Dr. Tridib Chaira", role: "Associate Professor", photo: face("dr-tridib-chaira.webp"), href: teacher("dr-tridib-chaira.html") },
        { name: "Dr. Poonam Arora", role: "Associate Professor", photo: face("dr-poonam-arora.webp"), href: teacher("dr-poonam-arora.html") },
        { name: "Dr. Kavita Attri", role: "Associate Professor", photo: face("dr-kavit-attri.webp"), href: teacher("dr-kavita-attri.html") },
        { name: "Dr. Md Sabir Alam", role: "Associate Professor", photo: face("dr-md-sabir-alam.webp"), href: teacher("dr-md-sabir-alam.html") },
        { name: "Dr. Vaibhav Walia", role: "Associate Professor", photo: face("dr-vaibhav-walia.webp"), href: teacher("dr-vaibhav-walia.html") },
        { name: "Dr. Sushma Maratha", role: "Associate Professor", photo: face("dr-susma-maratha.webp"), href: teacher("dr-sushma-maratha.html") },
        { name: "Dr. Bindiya", role: "Associate Professor", photo: face("dr-bindiya.webp"), href: teacher("dr-bindiya.html") },
        { name: "Dr. Divya Yadav", role: "Associate Professor", photo: face("Dr DIVYA YADAV.webp"), href: teacher("dr-divya-yadav.html") },
        { name: "Dr. Vineeta Meena", role: "Associate Professor", photo: face("dr-vineeta.jpeg"), href: teacher("dr-vineeta.html") },
        { name: "Dr. Sanjay Sharma", role: "Associate Professor", area: "Pharmacy Practice", photo: face("dr-sanjay-sharma.webp"), href: teacher("dr-sanjay-sharma.html") },
        { name: "Dr. Ritu Mishra", role: "Associate Professor", photo: face("dr-ritu-sharma.webp"), href: teacher("dr-ritu-mishra.html") },
        { name: "Dr. Renu Sehrawat", role: "Associate Professor", photo: face("renu.webp"), href: teacher("dr-renu-sehrawat.html") },
        { name: "Mr. Prabhat", role: "Assistant Professor", photo: face("Mr parbhat.webp"), href: teacher("mr-prabhat.html") },
        { name: "Dr. Akhilesh Patel", role: "Assistant Professor", photo: face("dr-akhilesh-patel.webp"), href: teacher("dr-akhilesh-patel.html") },
        { name: "Ms. Geeta Rawat", role: "Assistant Professor", photo: face("ms-geeta-rawat.webp"), href: teacher("ms-geeta-rawat.html") },
        { name: "Dr. Shweta Mishra", role: "Assistant Professor", photo: face("dr-shweta-mishra.webp"), href: teacher("dr-shweta-mishra.html") },
        { name: "Dr. Manvi Singh", role: "Assistant Professor", photo: face("dr-manvi-singh.webp"), href: teacher("dr-manvi-singh.html") },
        { name: "Ms. Ketki Rani", role: "Assistant Professor", photo: face("ms-ketki-rani.webp"), href: teacher("ms-ketki-rani.html") },
        { name: "Dr. Reena Badhwar", role: "Assistant Professor", photo: face("dr-reena-budhwar.webp"), href: teacher("dr-reena-badhwar.html") },
        { name: "Ms. Nikita", role: "Assistant Professor", photo: face("ms-nikita.webp"), href: teacher("ms-nikita.html") },
        { name: "Dr. Ramandeep Kaur", role: "Assistant Professor", photo: face("Dr. Ramandeep.webp"), href: teacher("dr-ramandeep-kaur.html") },
        { name: "Mr. Shankar", role: "Assistant Professor", photo: face("mr-shankar.webp"), href: teacher("mr-shankar.html") },
        { name: "Mr. Shivam Vashist", role: "Assistant Professor", photo: face("mr-shivam.webp"), href: teacher("mr-shivam-vashist.html") },
        { name: "Dr. Tripti Arora", role: "Assistant Professor", photo: face("dr-trupti-arora.webp"), href: teacher("ms-tripti-arora.html") },
        { name: "Ms. Rupa Gupta", role: "Assistant Professor", photo: face("Rupa.jpg"), href: teacher("ms-rupa.html") },
        { name: "Dr. Jagriti Kumawat", role: "Assistant Professor", area: "Pharmacy Practice", photo: face("dr jagriti.jpeg"), href: teacher("jagriti-kumawat.html") },
        { name: "Dr. Kiran", role: "Assistant Professor", photo: face("kiran.webp"), href: teacher("dr-kiran.html") },
        { name: "Ms. Jyoti Tomar", role: "Assistant Professor", photo: face("jyoti-tomar.webp"), href: teacher("ms-jyoti-tomar.html") },
        { name: "Ms. Chetna Chauhan", role: "Assistant Professor", photo: face("ms-chetna-chauhan.webp"), href: teacher("ms-chetna-chauhan.html") },
        { name: "Mr. Sushil Kumar Gulia", role: "Assistant Professor", photo: face("mr-sushil-kumar-gulia.webp"), href: teacher("mr-sushil-kumar-gulia.html") },
        { name: "Dr. Aashish", role: "Assistant Professor", photo: face("Aashish.jpg"), href: teacher("dr-aashish.html") },
        { name: "Ms. N C Vani", role: "Assistant Professor", photo: face("N C VANI.jpg"), href: teacher("ms-n-c-vani.html") },
        { name: "Ms. Nisha Khatri", role: "Assistant Professor", photo: face("Ms. Nisha Khatri.jpg"), href: teacher("ms-nisha-khatri.html") },
        { name: "Ms. Simran Adlakha", role: "Lecturer", photo: face("simran-adlakha.webp"), href: teacher("ms-simran-adlakha.html") },
      ],
      links: [{ label: "Faculty directory", href: page("about.html") }],
    },
    {
      // "Hear from our Alumni", word for word. The faculty's page has no photographs of them, and gives no year or employer.
      kind: "cards",
      id: "alumni",
      nav: "Alumni",
      title: "Hear from our Alumni",
      items: [
        { title: "Mr. Vishnu Sehgal", text: "The relationship between faculty members and students is very friendly, which allowed me to thrive in my field of pharmacy. The four years I've spent here have been fantastic, and they've helped me grow professionally and personally." },
        { title: "Anamika Panesar", text: "The professors are really engaging and helpful. They are constantly ready and eager to assist. The environment at SGT University is friendly and diverse, with people from all over the country being here." },
        { title: "Himanshi Gupta", text: "Learning Pharmaceutics from SGT was a great experience. The knowledgeable faculty and small class sizes allow for personalized attention and valuable interactions. It was a fantastic opportunity to learn and explore the field." },
        { title: "Saurav Goyal", text: "The Faculty of Pharmacy at SGT University introduced me to the fascinating world of pharmacokinetics and pharmacodynamics. Under the tutelage of esteemed professors, I delved into subjects like medicinal chemistry, drug design, and biopharmaceuticals." },
        { title: "Shivdhar Dwivedi", text: "The dedicated faculty members and state-of-the-art laboratories helped me gain hands-on experience in compounding, dispensing, and drug formulation. This gave me an invaluable understanding of the practical aspects of the profession." },
        { title: "Yamini Bhalla", text: "I will forever remember the years I had the privilege of spending at SGT University. The Faculty of Pharmacy at SGT University offered a comprehensive curriculum encompassing diverse areas. The stimulating academic environment fostered my growth and prepared me for a fulfilling career in pharmacy." },
      ],
    },
    {
      kind: "faq",
      id: "faq",
      nav: "Questions",
      title: "Frequently asked questions",
      items: [
        { q: "Why should I choose Pharmacy as a career?", a: "Pharmacy is a good career option for students interested in medicines, healthcare and science. It offers opportunities in hospitals, pharmaceutical companies, research, clinical work and other healthcare fields." },
        { q: "Is SGT University a good choice for pharmacy?", a: "• PCI-approved programmes – Pharmacy programmes are approved by the Pharmacy Council of India, wherever applicable.\n• Modern laboratories – Students get hands-on practical exposure through well-equipped pharmacy laboratories.\n• Clinical exposure – Students can benefit from the University's healthcare ecosystem and teaching hospital.\n• Research opportunities – Students get opportunities to participate in pharmaceutical research and practical projects.\n• Industry exposure – Workshops, seminars, industrial visits and internships help students understand the pharmaceutical industry.\n• Experienced faculty – Students learn from qualified faculty with academic and research experience." },
        { q: "Is SGT University's Pharmacy programme approved by PCI?", a: "Yes, SGT University's Pharmacy programmes are approved by the Pharmacy Council of India (PCI), as applicable to the programme." },
        { q: "What Pharmacy courses are available at SGT University?", a: "SGT University offers Pharmacy programmes at different levels, from Diploma to Ph.D.:\nThe Pharmacy programmes currently listed by SGT University include:\n• Diploma in Pharmacy (D.Pharm.) – 2 years\n• Bachelor of Pharmacy (B.Pharm.) – 4 years / 8 semesters\n• Bachelor of Pharmacy (Practice) – 2 years\n• Master of Pharmacy (M.Pharm.) – 2 years\nM.Pharm specialisations include:\n◦ Pharmaceutics\n◦ Pharmacology\n◦ Pharmacy Practice\n◦ Pharmacy Quality Assurance\n◦ Pharmacognosy\n◦ Pharmaceutical Chemistry\n◦ Pharmaceutical Regulatory Affairs\n• Doctor of Pharmacy (Pharm.D.) – 5 years academic study + 1 year residency training\n• Doctor of Pharmacy (Pharm.D.) Post Baccalaureate – 2 years + 1 year residency\n• Ph.D. in Pharmacy – as per applicable UGC norms" },
        { q: "What is the eligibility for B.Pharm.?", a: "For B.Pharm., students should have passed Class 12 with English, Physics and Chemistry, along with Mathematics or Biology, with a minimum of 60% marks." },
        { q: "What is the difference between D.Pharm., B.Pharm. and Pharm.D.?", a: "D.Pharm: D.Pharm is a 2-year diploma that provides basic pharmacy education and prepares students for entry-level pharmacy practice, subject to the applicable registration requirements.\nB.Pharm: B.Pharm is a 4-year undergraduate degree that provides broader knowledge of medicines, pharmaceutical sciences, manufacturing, quality control, regulatory affairs and pharmacy practice. It offers a wider range of career and higher-study options.\nPharm.D: Pharm.D is a 6-year professional doctoral programme with a strong focus on clinical pharmacy and patient care. Students receive substantial clinical and hospital exposure and learn about the safe and effective use of medicines." },
        { q: "Does SGT provide practical laboratory exposure?", a: "Yes. Students get hands-on practical training in well-equipped labs, along with opportunities for research and advanced learning.\nTotal: 13+ Pharmacy Laboratories\nPharmaceutical Chemistry:\n• Pharmaceutical Chemistry Lab\n• Organic Synthesis Laboratory\n• Central Synthetic Chemistry Laboratory\nPharmaceutics:\n• Pharmaceutics – I Lab\n• Pharmaceutics – II Lab\n• Advanced Industrial Lab\n• Industrial Lab cum Machine Room\nPharmacognosy:\n• Pharmacognosy Lab\n• Advanced Phytopharmaceutical Lab\nPharmacology:\n• Pharmacology – I Lab\n• Pharmacology – II Lab\n• Neuropharmacology Lab\nPharmacy Research:\n• Molecular Modelling cum Bioinformatics Laboratory" },
        { q: "Does SGT have an Industrial Pharmacy Lab?", a: "Yes. SGT has advanced Industrial Pharmacy Labs where students get practical training using industry-related equipment and machines." },
        { q: "Does SGT provide internship opportunities?", a: "Yes. Students get internship and practical exposure through hospitals, research organizations and pharmaceutical companies, helping them gain real-world experience." },
        { q: "What are the career options after B.Pharm.?", a: "Students can work in hospitals, community pharmacy, pharmaceutical companies, research and clinical research. Job roles include Pharmacist, Quality Control Executive and Medical Representative. They can also explore government jobs, higher studies and teaching.\nLeading recruiters are Cipla, Sun Pharma, Dr. Reddy’s, Lupin and Mankind Pharma etc." },
        { q: "Is Pharmacy only about working in a medical shop?", a: "No. Pharmacy is not limited to medical shops. Students can work in hospitals, pharmaceutical companies, research, quality control, clinical research, government jobs and more." },
        { q: "What package can I expect after completing B.Pharm.?", a: "It depends on the job role and company. The median salary of our placed graduates of 2024–25 was ₹4.2 lakh a year after B.Pharm. and ₹5.5 lakh after M.Pharm. (NIRF 2026 submission); the highest package was ₹7.5 lakh. Salaries grow with experience and skills." },
        { q: "Does SGT University offer scholarships for Pharmacy students?", a: "Yes, SGT University offers scholarships based on eligibility criteria. Students can check the applicable scholarship scheme at the time of admission." },
        { q: "What documents are required for admission to Pharmacy?", a: "Students generally need their Class 10th and 12th mark sheets/certificates, ID proof, passport-size photographs and other documents as required by the University." },
        { q: "What types of Pharmacy laboratories are available?", a: "The Pharmacy facilities include areas related to Industrial Pharmacy, Organic Synthesis, Molecular Modelling & Bio-informatics, Phytopharmaceutical research and Neuropharmacology, along with other subject-specific practical laboratories." },
        { q: "Does SGT have facilities related to clinical pharmacy?", a: "Pharmacy Practice and medicine-related learning form part of pharmacy education, and SGT also has healthcare infrastructure that supports exposure to the clinical environment." },
        { q: "Can I go abroad after B.Pharm?", a: "Yes, but the requirements depend on the country. Some countries require licensing examinations, registration, English-language proficiency and credential evaluation." },
        { q: "Does SGT have an Industrial Pharmacy Laboratory?", a: "Yes. SGT has an Industrial Laboratory/Machine Room designed to provide practical exposure to pharmaceutical manufacturing processes." },
        { q: "Does SGT have a Phytopharmaceutical Laboratory?", a: "Yes. SGT's recent university information identifies an advanced Phytopharmaceutical Laboratory among its Pharmacy research facilities." },
        { q: "Can I apply for government jobs after B.Pharm.?", a: "Yes. B.Pharm. graduates can apply for various government jobs, depending on the eligibility criteria of the particular post." },
      ],
    },
    {
      // What each logo is differs, so each group says it. PCI is the only approval of pharmacy programmes here; the rest are the university's.
      kind: "partners",
      id: "accreditations",
      title: "Accreditations and recognitions",
      groups: [
        { title: "Approval of pharmacy programmes", items: [{ name: "Pharmacy Council of India", note: "Approval letter for 2024-25 (PDF)" }] },
        { title: "Grading of the college", items: [{ name: "Quality Council of India", note: "'A' grade, 2026" }] },
        { title: "Recognition of SGT University", items: [{ name: "University Grants Commission" }, { name: "Government of Haryana" }] },
        { title: "Ratings and rankings of SGT University", items: [{ name: "QS I-GAUGE", note: "Diamond" }, { name: "IIRF" }] },
        { title: "Certification of SGT University", items: [{ name: "ISO" }] },
      ],
      links: [{ label: "All of the university's accreditations and rankings", href: live("/about/accreditations-ranking.html") }],
    },
  ],
  contact: {
    title: "Talk to the School",
    text: "We're here to help you shape the future.",
    email: "admissions@sgtuniversity.org",
    place: "SGT University, Budhera, Gurugram",
  },
  updated: "29 Dec 2026",
  seo: {
    title: "Top Pharmacy Colleges in Haryana & Delhi NCR",
    description: "Pharmacists are the experts and health professionals who have done their studies in medicines. Check the Best Pharmacy Colleges in Haryana.",
  },
});
