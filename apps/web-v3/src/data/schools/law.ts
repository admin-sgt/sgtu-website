/**
 * School of Law microsite (law.sgtuniversity.ac.in).
 *
 * Source: sgtuniversity.ac.in/law and every tab under it, read 9 Dec 2026.
 * Reworded for the web; facts unchanged. INTERIM items need the school's
 * sign-off before launch:
 * - The dean's quote is condensed from her published message: the dean's office to approve the wording.
 * - No placement figures are published, so the careers block shows paths, not numbers.
 * - The live site's recruiter logos (hospitals) are left out: they belong to a health faculty.
 */
import type { School } from "./types";
import { asset } from "./format";
import { live } from "@/data/site";
// SGT University /assets/images/faculty/law/cells-clubs/Picture8.webp and home/law-content.webp
import hero from "@/media/law-moot.webp";
import study from "@/media/law-study.webp";

const law = (p: string) => live(`/law/${p}`);
const img = (p: string) => asset(`/assets/images/faculty/law/${p}`);

export const lawSchool: School = {
  slug: "law",
  name: "School of Law",
  shortName: "Law",
  legacyPath: "/law/index.html",
  hue: "gold",
  hero: {
    title: "Argue, advise, *defend*.",
    text: "Law degrees in Gurugram, taught alongside judges and senior advocates, with a moot court that hosts national and international competitions.",
    photo: { src: hero, alt: "A student presenting an argument at the lectern in a moot court competition" },
    badges: ["Bar Council of India approved", "Since 2014", "NAAC A+ university"],
  },
  sections: [
    {
      kind: "intro",
      id: "about",
      nav: "About",
      kicker: "About the school",
      title: "Law, learned in *practice*.",
      paragraphs: [
        "The School of Law opened in 2014 and is recognised by the Bar Council of India and the Government of Haryana. It teaches undergraduate, master's and doctoral law on SGT University's campus in Gurugram, in Delhi NCR.",
        "Students spend as much time arguing, drafting and advising as they do in lectures: in moot courts, trial-advocacy and mediation competitions, a legal aid cell that works with the District Legal Services Authority, and internships.",
        "Justice Rajesh Bindal, a former judge of the Supreme Court of India, is an Honorary Professor, and three Supreme Court advocates teach as Distinguished Professors.",
      ],
      stats: [
        { value: "2014", label: "Founded", note: "Recognised by the BCI and the Government of Haryana" },
        { value: "5", label: "Law degrees", note: "BA LL.B., BBA LL.B., LL.B., LL.M. and Ph.D." },
        { value: "7", label: "Centres and cells", note: "From climate law to forensic science" },
        { value: "50+", label: "Teams", note: "At our 2026 international trial-advocacy competition" },
      ],
      photo: { src: study, alt: "Two law students in advocacy attire working together at SGT University" },
    },
    {
      kind: "programmes",
      id: "study",
      nav: "Study",
      kicker: "Programmes",
      title: "What you can *study*.",
      text: "Integrated five-year degrees straight after school, a three-year LL.B. for graduates, and a one-year LL.M. Merit scholarships of up to 100% on every programme.",
      schools: ["law"],
      levelNotes: {
        ug: "Five-year degrees after Class 12 with 60%, or the three-year LL.B. after any degree with 55%.",
        pg: "One year. Specialise in Criminal Law, Corporate & Commercial Law, Technology Law & Data Protection, or IPR.",
        phd: "After an LL.M. with 55%, through the university's entrance test or UGC-NET/JRF.",
      },
      links: [
        { label: "Prospectus (PDF)", href: law("docs/Prospectus-new-1.pdf") },
        { label: "Certificate courses (PDF)", href: law("docs/cerificate%20courses.pdf") },
        { label: "Fees and scholarships", href: "/admissions#money-title" },
      ],
    },
    {
      kind: "chapters",
      id: "learning",
      nav: "How you learn",
      kicker: "How you'll learn",
      title: "Learning by *arguing*.",
      text: "Every degree is built around doing the work of a lawyer, in front of real judges, real clients and real opponents.",
      items: [
        {
          kicker: "Moot court",
          title: "Stand up in court before you graduate",
          text: "The Moot Court Society runs internal moots and hosts national and international competitions. The first SGTU International Moot Court Competition, in 2024, brought 56 teams to campus; LOKMANTRA, the tenth edition, followed in 2026.",
          points: ["Internal, national and international moots", "Green Justice International Moot Court Competition, 2025", "About 20 Supreme Court and High Court judges have visited the school"],
          photo: { src: img("cells-clubs/Picture6.webp"), alt: "Moot court participants receiving a trophy" },
          link: { label: "Moot Court Society", href: law("cells/moot-court-society.html") },
          hue: "gold",
        },
        {
          kicker: "Trial advocacy and mediation",
          title: "Run a trial, settle a dispute",
          text: "In the SGTU-Ranka Trial Advocacy Competition, teams take a case from opening statement to verdict; the third, international edition in March 2026 drew more than 50 teams. The SGT University ADR Centre trains mediators and hosts the Dr. Lalit Bhasin International Mediation Competition.",
          points: ["Client counselling and mediation workshops", "Global ADR Conversations with Indonesia, 2026"],
          photo: { src: img("news-and-events/2-sgtu-ranka.webp"), alt: "Poster for the SGTU-Ranka International Trial Advocacy Competition, 2025" },
          link: { label: "SGT University ADR Centre", href: law("cells/sdarc.html") },
          hue: "magenta",
        },
        {
          kicker: "Legal aid",
          title: "Law that serves people",
          text: "At the Legal Aid Cell, a lawyer from the District Legal Services Authority visits every week, and students help people file police complaints and RTI applications. Outreach drives take legal literacy into nearby schools and villages.",
          points: ["Its own office and helpline", "POCSO awareness sessions in local schools"],
          photo: { src: img("cells-clubs/legal-aid2.webp"), alt: "Students of the Legal Aid Cell at an outreach session" },
          link: { label: "Legal Aid Cell", href: law("cells/legal-aid-cell.html") },
          hue: "mint",
        },
      ],
    },
    {
      kind: "leader",
      id: "dean",
      title: "A message from the dean",
      name: "Prof. (Dr.) Richa Chaudhary",
      role: "Professor and Dean, School of Law",
      photo: { src: img("home/law-dean1.jpg"), alt: "Prof. (Dr.) Richa Chaudhary" },
      quote: "We want our graduates to be fine lawyers and better citizens: professionals who use the law to widen access to justice.",
      paragraphs: [
        "Our students learn to work on civil liberties, fair markets, the environment and freedom of belief, with academic rigour, practical training and a strong sense of ethics.",
      ],
      link: { label: "Meet the dean", href: law("meet-the-dean.html") },
    },
    {
      kind: "cards",
      id: "research",
      nav: "Research",
      kicker: "Centres and research",
      title: "Where law meets the *questions* of today.",
      text: "Seven centres and cells take students beyond the syllabus, into climate law, the Constitution, forensics and the judiciary.",
      layout: "compact",
      items: [
        { icon: "globe", title: "Sudhir Mishra Centre for ESG, Environmental Law & Climate Change", text: "Set up in 2025 with the law firm Trust Legal.", href: law("smcec.html") },
        { icon: "book-open", title: "Centre for Constitutional Governance & Human Rights", text: "Runs the annual Constitutional Law Lecture Series.", href: law("cells/centre-for-constitutional-governance-and-human-rights-ccghr.html") },
        { icon: "sparkles", title: "Centre for Intellectual Property Rights Studies", text: "Research, awareness and certificate courses in IP.", href: law("cells/ciprsc.html") },
        { icon: "search", title: "Centre for Criminal Investigation & Forensic Science", text: "Offers a one-year PG Diploma in Criminology & Forensic Science.", href: law("cells/centre-for-criminal-investigation-forensic-science.html") },
        { icon: "users", title: "Centre for Panchayati Raj", text: "Local self-government, studied where it happens. Set up in 2024.", href: law("cells/centre-for-panchayti-raj.html") },
        { icon: "award", title: "Centre for Judicial Services", text: "Twelve months of coaching for the judiciary exams, with weekly tests.", href: law("cells/centre-for-judicial-services.html") },
        { icon: "message", title: "SGT University ADR Centre", text: "Mediation, arbitration and negotiation training and competitions.", href: law("cells/sdarc.html") },
        { icon: "newspaper", title: "SGTU Law Journal", text: "The school's journal. Volume I appeared in 2024.", href: law("journal.html") },
      ],
    },
    {
      kind: "people",
      id: "people",
      nav: "People",
      kicker: "Faculty",
      title: "Taught by scholars, judges and *advocates*.",
      text: "Full-time faculty teach alongside distinguished and visiting professors from the Supreme Court bar, and an advisory board of India's leading legal academics.",
      stats: [
        { value: "24", label: "full-time faculty" },
        { value: "3", label: "Distinguished Professors" },
        { value: "5", label: "global faculty" },
      ],
      people: [
        { name: "Justice Rajesh Bindal", role: "Honorary Professor", area: "Former judge, Supreme Court of India", photo: { src: img("legal-luminaries/justice-rajesh-bindal2.jpg"), alt: "Justice Rajesh Bindal" }, href: law("justice-rajesh-bindal.html") },
        { name: "Dr. Pavan Duggal", role: "Distinguished Professor", area: "Cyber law; Advocate, Supreme Court of India" },
        { name: "Mr. Pramod Kumar Dubey", role: "Distinguished Professor", area: "Criminal law; Senior Advocate, Supreme Court of India" },
        { name: "Mr. Sridhar Potaraju", role: "Distinguished Professor", area: "Advocate, Supreme Court of India" },
        { name: "Prof. (Dr.) Ashwani Kumar Dwivedi", role: "Associate Dean" },
        { name: "Dr. Chippy G Krishnan", role: "Head of Department and Associate Professor" },
        { name: "Prof. (Dr.) Shiv Raman", role: "Professor" },
        { name: "Prof. Upendra Baxi", role: "Academic Advisory Board", area: "Legal scholar" },
      ],
      links: [
        { label: "Everyone who teaches here", href: law("our-team.html") },
        { label: "Judges who have visited: Beacons of Bar & Bench", href: law("legal-luminaries.html") },
      ],
    },
    {
      kind: "cards",
      id: "careers",
      nav: "Careers",
      kicker: "Careers",
      title: "Where a law degree *leads*.",
      text: "The Internship & Placement Cell arranges internships and placement drives, and the Centre for Judicial Services prepares you for the judiciary exams.",
      items: [
        { icon: "building", title: "Litigation", text: "Practise as an advocate once you enrol with a State Bar Council and clear the AIBE." },
        { icon: "file", title: "Corporate law", text: "Law firms and in-house legal teams, in contracts, compliance and disputes." },
        { icon: "award", title: "Judicial services", text: "Become a judge through the state judicial services exams." },
        { icon: "users", title: "Civil services and policy", text: "Government, regulators, think tanks and NGOs." },
        { icon: "message", title: "Mediation and arbitration", text: "Resolve disputes outside court, a fast-growing field in India." },
        { icon: "book-open", title: "Research and teaching", text: "An LL.M. and a Ph.D. lead to academic and research careers." },
      ],
      links: [
        { label: "Internship & Placement Cell", href: law("cells/internship-and-placement-cell.html") },
        { label: "Alumni club", href: law("cells/alumni-club.html") },
      ],
    },
    {
      kind: "partners",
      id: "partners",
      nav: "Partners",
      kicker: "Recognition and partners",
      title: "In good *company*.",
      groups: [
        {
          title: "Recognition",
          items: [
            { name: "Bar Council of India", note: "Statutory recognition for our law degrees" },
            { name: "Government of Haryana", note: "Recognition of the School of Law" },
            { name: "NAAC A+", note: "SGT University's accreditation grade" },
          ],
        },
        {
          title: "Partners",
          items: [
            { name: "UK-India Legal Partnership", note: "MoU, 2025: arbitration and mediation programmes, exchanges, joint research" },
            { name: "Trust Legal", note: "Partner in the Sudhir Mishra Centre for ESG and climate law" },
            { name: "District Legal Services Authority", note: "Weekly legal aid on campus" },
          ],
        },
        {
          title: "Academic advisory board",
          items: [
            { name: "Prof. Upendra Baxi" },
            { name: "Prof. R. Venkata Rao", note: "Former Vice-Chancellor, NLSIU Bengaluru" },
            { name: "Dr. Lalit Bhasin" },
            { name: "Prof. V. Vijayakumar" },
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
        { title: "LOKMANTRA, the 10th SGTU Moot Court Competition, on constitutional governance and digital rights", date: "2026-10-22", tag: "Event", href: law("docs/moot-court.pdf") },
        { title: "The Living Constitution: a digital museum of the Constitution of India opens at SGT", date: "2026-04-22", tag: "News", href: law("cells/centre-for-constitutional-governance-and-human-rights-ccghr.html") },
        { title: "3rd SGTU-Ranka International Trial Advocacy Competition brings over 50 teams to campus", date: "2026-03-13", tag: "Event", href: law("news-and-events/3rd-sgtu-ranka-international-trial-advocacy-competition-2026-successfully-concluded.html") },
        { title: "Dr. Lalit Bhasin 1st International Mediation Competition", date: "2026-01-29", tag: "Event", href: law("news-and-events/dr-lalit-bhasin-1st-international-mediation-competition.html"), photo: { src: img("news-and-events/dr-lalit-bhasin-1st-international-mediation-competition.jpeg"), alt: "" } },
        { title: "Green Justice: International Moot Court Competition", date: "2025-09-16", tag: "Event", href: law("news-and-events/green-justice.html"), photo: { src: img("news-and-events/green-justice1.jpg"), alt: "" } },
        { title: "An MoU with the UK-India Legal Partnership", date: "2025-08-02", tag: "News", href: law("news-and-events/mou-with-ukilp.html"), photo: { src: img("news-and-events/mou-ukilp.webp"), alt: "" } },
        { title: "SGT University sets up the Sudhir Mishra Centre for ESG, Environmental Law & Climate Change", date: "2025-03-10", tag: "Research", href: law("news-and-events/sgt-university-establishes-sudhir-mishra-centre-for-esg.html"), photo: { src: img("news-and-events/esg.webp"), alt: "" } },
      ],
      links: [{ label: "All news and events", href: law("news-and-events/index.html") }],
    },
    {
      kind: "faq",
      id: "faq",
      kicker: "Questions",
      title: "Before you *apply*.",
      items: [
        { q: "Which law degree should I choose after Class 12?", a: "Choose the BA LL.B. if you enjoy history, politics and society, or the BBA LL.B. if you want to pair law with business. Both take five years and lead to the same right to practise." },
        { q: "I already have a degree. Can I study law?", a: "Yes. The three-year LL.B. (Hons.) is open to graduates of any subject with 55%." },
        { q: "Can I practise as an advocate after graduating?", a: "Yes. Our degrees are approved by the Bar Council of India, so you can enrol with a State Bar Council and sit the All India Bar Examination." },
        { q: "Are there scholarships?", a: "Merit scholarships of up to 100% are available on every programme, based on your Class 12 marks, CUET percentile or sports." },
      ],
    },
  ],
  contact: {
    title: "Talk to the School of Law",
    text: "Questions about a programme, eligibility or scholarships? Our admissions team will help, or visit and see a moot in session.",
    place: "SGT University, Budhera, Gurugram",
    coordinator: "the School of Law's web coordinator",
  },
  updated: "9 Dec 2026",
  seo: {
    title: "School of Law in Gurugram, Delhi NCR",
    description: "Study BA LL.B., BBA LL.B., LL.B., LL.M. or a Ph.D. in law at SGT University, Gurugram. BCI approved, with moot courts, legal aid and scholarships.",
  },
};
