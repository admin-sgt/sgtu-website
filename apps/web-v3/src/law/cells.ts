/**
 * The school's centres, cells and societies, one page each, at the addresses the live
 * site uses (without .html). Each page is a hero and a run of sections; the kinds are
 * drawn by law/parts/.
 *
 * Source: sgtuniversity.ac.in/law/cells/*, /law/smcec, the certificate course and
 * LOKMANTRA brochures and the school's event notices, read 28 Dec 2026. Facts as
 * published, shortened, with only spelling and stray characters corrected.
 */
import type { ImageMetadata } from "astro";
import { shot } from "./proof";
import { team } from "./team";

const photos = import.meta.glob<{ default: ImageMetadata }>(["./media/cells/*.jpg", "./media/centres/*.jpg", "./media/*.jpg"], { eager: true });
const pic = (file: string) => photos[`./media/${file}.jpg`].default;
const profile = (slug: string) => team.find((m) => m.slug === slug)!.href;

/** `high` keeps the top of a photograph in view where it is cut to a wide strip. */
export type Photo = { src: ImageMetadata; alt: string; high?: boolean };
export type Name = { name: string; note?: string; href?: string };
export type Ground = "cloth" | "ledger" | "gown" | "leather";
type Base = { title: string; ground?: Ground; id?: string };
export type Section =
  /** Things of equal weight, in columns. Numbered only when they happen in order. */
  | (Base & { kind: "points"; intro?: string; items: { term: string; text?: string; by?: Name }[]; columns?: 2 | 3 | 4; numbered?: boolean })
  /** A photograph beside a few lines. */
  | (Base & { kind: "feature"; photo: Photo; text: string[]; flip?: boolean })
  /** What happened when. */
  | (Base & { kind: "record"; intro?: string; rows: { when: string; what: string; who?: string }[] })
  /** Lists of names under short headings. */
  | (Base & { kind: "roll"; lists: { title: string; note?: string; names: Name[] }[] })
  /** Someone's own words. */
  | (Base & { kind: "message"; photo?: Photo; lead: string; text: string[]; name: string; role: string; href?: string })
  | (Base & { kind: "faces"; people: (Name & { photo: ImageMetadata; text?: string })[] })
  | (Base & { kind: "photos"; photos: (Photo & { caption: string })[] })
  /** Shared with the homepage; their content is in proof.ts. */
  | (Base & { kind: "wins" | "graduates" | "recruiters" });

export type Cell = {
  path: string; name: string; short: string; /** Its place in the school's menu, if it has one. */
  within?: "centres" | "graduates";
  layout: "half" | "wide" | "inset" | "type";
  lede: string; description: string; photo: Photo; facts: { term: string; text: string }[];
  sections: Section[];
  contact?: { text: string; people?: Name[]; email?: string; phone?: string };
};

export const cells: Cell[] = [
  {
    path: "/law/cells/centre-for-constitutional-governance-and-human-rights-ccghr",
    name: "Centre for Constitutional Governance and Human Rights", short: "Constitution and human rights", within: "centres", layout: "inset",
    lede: "Lectures, seminars, debates and research on constitutional law, policy governance and human rights.",
    description: "SGT University’s centre for constitutional law and human rights: The Living Constitution digital museum and the annual constitutional law lecture series.",
    photo: { src: pic("cells/constitution-lecture"), alt: "Dean Richa Chaudhary welcoming a speaker at the constitutional law lecture series" },
    facts: [{ term: "Digital museum", text: "The Living Constitution, 2026" }, { term: "Lecture series", text: "Two editions, 2024 and 2025" }],
    sections: [
      {
        kind: "feature", title: "The Living Constitution", ground: "gown",
        photo: { src: pic("centres/constitution"), alt: "SGT University’s Chancellor with Najeeb Jung at the launch of The Living Constitution" },
        text: [
          "A digital museum of the Constitution of India, launched on 22 April 2026 with the Advanced Study Institute of Asia.",
          "Students and faculty can go straight to the sources, from Parliamentary debates to the National Archives. SGT is the second university in India to build a museum of this kind.",
        ],
      },
      {
        kind: "points", title: "Said at the launch", columns: 4,
        items: [
          { term: "Ram Bahadur Rai", text: "The Chancellor of SGT University called the museum a pioneering step in constitutional awareness." },
          { term: "Priyank Kanoongo", text: "The Chairperson of the NHRC spoke on a Constitution that must stay responsive to social and economic change." },
          { term: "Najeeb Jung", text: "The Chair of ASIA stressed the Basic Structure doctrine, which safeguards the rule of law and federalism." },
          { term: "Amogh Dev Rai", text: "ASIA’s Director of Research reminded the audience that the Constitution belongs to the people, not just lawyers and politicians." },
        ],
      },
      {
        kind: "roll", title: "The annual lecture series on constitutional law", ground: "ledger",
        lists: [
          {
            title: "Second edition", note: "22 to 28 November 2025",
            names: [
              { name: "Prof. (Dr.) Upendra Baxi", note: "Emeritus Professor of Law, Universities of Warwick and Delhi" },
              { name: "Justice C.S. Dias", note: "Judge, Kerala High Court" },
              { name: "Prof. (Dr.) T.V. Subba Rao", note: "Professor Emeritus, VIPS, Delhi" },
              { name: "Prof. (Dr.) V. Vijayakumar", note: "Former Vice Chancellor, NLIU Bhopal" },
              { name: "Prof. (Dr.) S. Sivakumar", note: "Senior Professor, Indian Law Institute" },
              { name: "Prof. (Dr.) Manoj Kumar Sinha", note: "Vice Chancellor, DNLU Jabalpur" },
            ],
          },
          {
            title: "First edition", note: "25 to 30 November 2024, for the Constitution’s 75th anniversary",
            names: [
              { name: "Justice Swatanter Kumar", note: "Former Chairperson, National Green Tribunal" },
              { name: "Justice Kurian Joseph", note: "Former Judge, Supreme Court of India" },
              { name: "Justice Govind Mathur", note: "Former Chief Justice, Allahabad High Court" },
              { name: "Prof. (Dr.) T.V. Subba Rao", note: "Professor Emeritus, VIPS, Delhi" },
              { name: "Prof. (Dr.) R. Venkata Rao", note: "Vice Chancellor, IIULER" },
              { name: "Sudhir Mishra", note: "Founder and Managing Partner, Trust Legal" },
            ],
          },
        ],
      },
      {
        kind: "feature", title: "What comes next", flip: true,
        photo: { src: pic("cells/constitution-guests"), alt: "A guest of the lecture series receiving a framed work from the university" },
        text: [
          "New judgments and archival material will keep being added to the museum.",
          "The centre plans a Constitutional Literacy Week every year, and further research and advocacy with the NHRC and ASIA.",
        ],
      },
    ],
    contact: { text: "The museum’s launch was coordinated by", people: [{ name: "Dr. Chippy G. Krishnan", href: profile("dr-chippy-g-krishnan") }, { name: "Ms. Vaishali Sahu", href: profile("vaishali-sahu") }] },
  },
  {
    path: "/law/smcec",
    name: "Sudhir Mishra Centre for ESG, Environmental Law and Climate Change", short: "ESG and climate", within: "centres", layout: "half",
    lede: "Legal research, policy advocacy and public outreach on the environment, run with the law firm Trust Legal.",
    description: "SMCEC at SGT University: environmental law, ESG and climate research with the law firm Trust Legal. Workshops, a moot court and a student think tank.",
    photo: { src: pic("centres/esg"), alt: "Sudhir Mishra and Dean Richa Chaudhary holding the signed agreement for the centre" },
    facts: [{ term: "Set up", text: "March 2025" }, { term: "Patron-in-Chief", text: "Manmohan Singh Chawla" }, { term: "Patron", text: "Sudhir Mishra" }, { term: "Head", text: "Dean Richa Chaudhary" }],
    sections: [
      {
        kind: "points", title: "Not only what can be done with the land, but what should be", ground: "cloth", columns: 4,
        items: [
          { term: "Research", text: "Socio-legal studies on ESG standards, environmental law and climate policy." },
          { term: "Workshops", text: "Seminars, symposia and conferences for lawyers, scholars, students and the public." },
          { term: "Moot court", text: "A moot on environmental law, held under the centre’s own name." },
          { term: "Think tank", text: "A student hub for climate and ESG, linked to industry through internships and joint projects." },
        ],
      },
      {
        kind: "feature", title: "Modelled on the Supreme Court’s own committee", ground: "ledger",
        photo: { src: pic("cells/climate-signing"), alt: "Dean Richa Chaudhary with guests of the centre" },
        text: [
          "The centre takes its inspiration from the Central Empowered Committee of the Supreme Court, which has watched over the country’s flora, fauna and protected areas for two decades.",
          "Partners at Trust Legal take part in its work, and give it legal support and strategic direction.",
        ],
      },
      {
        kind: "message", title: "From Sudhir Mishra", ground: "gown",
        photo: { src: pic("cells/climate-mishra"), alt: "Sudhir Mishra" },
        lead: "This partnership underscores our shared belief in the importance of integrating legal expertise with environmental advocacy to drive meaningful change.",
        text: ["Our collaboration aims to provide legal guidance and strategic support to SMCEC's initiatives, ensuring that their conservation efforts are both impactful and legally sound."],
        name: "Sudhir Mishra", role: "Founder and Managing Partner, Trust Legal",
      },
      {
        kind: "message", title: "From the dean", ground: "ledger",
        photo: { src: pic("dean"), alt: "Dean Richa Chaudhary" },
        lead: "Let us work together to build a future that is just, sustainable, and resilient to climate change.",
        text: ["A name is more than an identity, it is a symbol of dedication, vision, and service. Mr. Sudhir Mishra’s commitment to this Centre ensures that it stands not just as a place, but as a legacy of purpose and progress."],
        name: "Prof. (Dr.) Richa Chaudhary", role: "Dean, School of Law", href: "/law/meet-the-dean",
      },
    ],
  },
  {
    path: "/law/cells/ciprsc",
    name: "Centre for Intellectual Property Rights Studies", short: "Intellectual property", within: "centres", layout: "half",
    lede: "Patents, copyright, trademarks and AI: teaching, research, and practical help for people who make things.",
    description: "CIPRS at SGT University: courses, lectures and research on patents, copyright, trademarks and AI, with legal and technical support for IP protection.",
    photo: { src: pic("cells/ipr-speakers"), alt: "Speakers at the centre’s workshop on building a career in intellectual property" },
    facts: [{ term: "Director", text: "Ms. Tripti Bhushan" }, { term: "Focus", text: "Patents, copyright, trademarks, AI" }],
    sections: [
      {
        kind: "points", title: "What the centre does", ground: "cloth", columns: 4,
        items: [
          { term: "Teaches", text: "Training in IPR for students, lawyers and industry professionals." },
          { term: "Offers courses", text: "Specialised courses, diplomas and certificates, with resource toolkits for each level." },
          { term: "Advises", text: "Support for inventors, artists and entrepreneurs who need protection for their work." },
          { term: "Researches", text: "Interdisciplinary studies with universities, research bodies and industry." },
          { term: "Raises awareness", text: "Seminars, workshops and conferences on IPR." },
          { term: "Publishes", text: "Papers and student research that put IPR within reach." },
          { term: "Shapes policy", text: "Work on national and international IP policy and law." },
          { term: "Backs innovation", text: "Legal and technical support for IP protection and commercialisation on campus." },
        ],
      },
      {
        kind: "record", title: "The 2026 calendar", ground: "ledger",
        rows: [
          { when: "30 September", what: "The copyright and AI dilemma: authorship, fair use and the future of creativity", who: "Dr. Debmita Mondal, HNLU Raipur" },
          { when: "3 to 24 October", what: "Certificate course: mediation in intellectual property rights", who: "Four Saturdays" },
          { when: "9 October", what: "AI and IPR: global challenges, emerging questions and the future of innovation", who: "Dr. Divita Kothekar, MNLU Nagpur" },
          { when: "22 and 23 October", what: "Workshop: from ideas to intellectual assets", who: "Dr. Anchit Verma, MNLU Nagpur" },
          { when: "14 November", what: "IP, cybersecurity and data: the DPDP Act interplay", who: "Ms. Panya Sethi, Vastu Housing Finance" },
          { when: "25 November", what: "Beyond the law books: building a career in IPR law", who: "Advocate Sakshi Agarwal, Chanakshi Consultants" },
        ],
      },
      {
        kind: "message", title: "From the director", ground: "gown",
        photo: { src: pic("cells/ipr-honour"), alt: "Director Tripti Bhushan presenting a memento to a workshop speaker" },
        lead: "I invite students, scholars, professionals, and all those interested in intellectual property to join us in this journey of learning, research, and innovation.",
        text: ["In an era of rapid technological advancement and growing innovation, intellectual property rights play a vital role in protecting creativity, encouraging innovation, and facilitating knowledge sharing."],
        name: "Ms. Tripti Bhushan", role: "Director, CIPRS", href: profile("tripti-bhushan"),
      },
      {
        kind: "faces", title: "The team", ground: "cloth",
        people: [
          { name: "Ms. Tripti Bhushan", note: "Director", photo: pic("cells/ipr-tripti"), href: profile("tripti-bhushan") },
          { name: "Ms. Rimika Rajput", note: "Additional Director. Registered trademark attorney", photo: pic("cells/ipr-rimika") },
          { name: "Ms. Vidhi", note: "Research and publications", photo: pic("cells/ipr-vidhi") },
          { name: "Mr. Samrat Singh", note: "Social media and outreach", photo: pic("cells/ipr-samrat") },
          { name: "Ms. Niti Rani", note: "Student coordinator", photo: pic("cells/ipr-niti") },
          { name: "Mr. Divyansh Yadav", note: "Student coordinator", photo: pic("cells/ipr-divyansh") },
          { name: "Ms. Anshul Yadav", note: "Student coordinator", photo: pic("cells/ipr-anshul") },
          { name: "Mr. Ashish Yadav", note: "Student coordinator", photo: pic("cells/ipr-ashish") },
        ],
      },
    ],
    contact: { text: "Write to the centre", email: "ciprs_fol@sgtuniversity.org" },
  },
  {
    path: "/law/cells/centre-for-criminal-investigation-forensic-science",
    name: "Centre for Criminal Investigation and Forensic Science", short: "Forensic science", within: "centres", layout: "wide",
    lede: "Forensic evidence can decide a trial. Law students learn here how it is found, kept and challenged.",
    description: "Forensic science for law students at SGT University: mock crime scenes, evidence analysis, chain of custody, and a one-year PG Diploma in Criminology.",
    photo: { src: pic("cells/forensic-tape"), alt: "Students inside a taped-off mock crime scene on the campus lawn, beside an ambulance" },
    facts: [{ term: "PG Diploma", text: "Criminology and Forensic Science, one year" }, { term: "Certificates", text: "Forensic science, multimedia forensics" }],
    sections: [
      {
        kind: "feature", title: "The lawn becomes the scene", ground: "gown",
        photo: { src: pic("cells/forensic-class"), alt: "Students watching a crime scene exercise from behind police tape" },
        text: [
          "Training is led by experts and done by hand: mock investigations, evidence analysis and sessions on forensic technique.",
          "In a September 2024 workshop, students secured a scene, documented it and collected the evidence, then went over what they had found.",
        ],
      },
      {
        kind: "points", title: "What a lawyer gains", ground: "cloth", columns: 3,
        items: [
          { term: "Weigh the evidence", text: "Judge the strengths, limits and likely effect of forensic evidence on a case." },
          { term: "Question the expert", text: "Cross-examine expert witnesses with real knowledge of their field." },
          { term: "Guard the chain", text: "Follow the custody of evidence from the scene to the court, so that it stays admissible." },
          { term: "Work by hand", text: "Practise criminal investigation through live demonstration." },
          { term: "Think across fields", text: "Bring law, science and technology together to solve a crime." },
          { term: "Grow in litigation", text: "Useful whether you prosecute, defend or judge." },
        ],
      },
      {
        kind: "feature", title: "Where it can lead", ground: "ledger", flip: true,
        photo: { src: pic("cells/forensic-brief"), alt: "Dean Richa Chaudhary and faculty opening the mock crime scene exercise" },
        text: [
          "Investigating agencies, law firms and private investigators all hire people who understand forensics.",
          "Titles include forensic expert, crime scene investigator, crime laboratory analyst, legal counsellor, forensic psychiatrist, crime reporter and teacher.",
        ],
      },
    ],
  },
  {
    path: "/law/cells/centre-for-panchayti-raj",
    name: "Centre for Panchayati Raj", short: "Panchayati Raj", within: "centres", layout: "inset",
    lede: "Democracy at the scale of a village: how panchayats are set up, how they work, and how they could work better.",
    description: "SGT University’s Centre for Panchayati Raj studies local self-government through research, seminars, workshops and classes for students of every faculty.",
    photo: { src: pic("cells/panchayat-guest"), alt: "A guest receiving a memento at the Panchayati Raj orientation programme" },
    facts: [{ term: "Set up", text: "August 2024" }, { term: "Studies", text: "Decentralised planning and community participation" }],
    sections: [
      {
        kind: "record", title: "Its first year", ground: "cloth",
        rows: [
          { when: "August 2024", what: "The centre is established" },
          { when: "9 September 2024", what: "Seminar: Orientation on Panchayati Raj" },
          { when: "Through the year", what: "Classes on the concept and constitutional form of the panchayat", who: "For the Faculties of Education and Behavioural Sciences" },
          { when: "3 December 2024", what: "Workshop on the Panchayati Raj system" },
          { when: "12 February 2025", what: "Online meeting to review and improve the centre’s work" },
        ],
      },
      {
        kind: "feature", title: "Three tiers, one purpose", ground: "ledger",
        photo: { src: pic("cells/panchayat-honour"), alt: "The university’s Chancellor being honoured at the centre’s orientation programme" },
        text: [
          "The panchayat system gives local communities a constitutional voice in how they are governed.",
          "The centre researches and documents how that works in practice, shares what succeeds, and brings civil society organisations and other partners into the conversation.",
        ],
      },
    ],
  },
  {
    path: "/law/cells/centre-for-sports-law-and-athlete-welfare",
    name: "Centre for Sports Law and Athlete Welfare", short: "Sports law", within: "centres", layout: "type",
    lede: "The school’s newest centre works on fair play off the field: governance, anti-doping, integrity, safe sport and the rights of athletes.",
    description: "SGT University’s sports law centre and its online certificate course in alternative dispute resolution in sports law: modules, speakers and who can attend.",
    photo: { src: pic("courtroom"), alt: "The School of Law’s moot court" },
    facts: [{ term: "Set up", text: "2026" }, { term: "Certificate course", text: "ADR in sports law" }, { term: "Length", text: "Four weekends, 16 hours" }, { term: "Taught", text: "Online" }],
    sections: [
      {
        kind: "points", title: "Certificate course in sports dispute resolution", id: "course", ground: "gown", columns: 4, numbered: true,
        intro: "The first edition began on 8 August 2026, at a fee of ₹1,000. Each weekend is one module.",
        items: [
          { term: "Sports disputes in India", text: "Contracts, selection, doping and discipline, and which of them can be arbitrated.", by: { name: "Mr. Tarun", note: "GNLU Centre for Sports and Entertainment Law" } },
          { term: "Arbitration in sport", text: "Why it suits sport, and how to draft the clause: seat, law, arbitrators, fast track.", by: { name: "Ms. Udiksha Rana", note: "Director of the centre", href: profile("ms-udiksha-rana") } },
          { term: "Mediation and other routes", text: "Negotiation, conciliation, online resolution and the ombudsman.", by: { name: "Prof. (Dr.) Subhrajit Chanda", note: "Jindal Global Law School" } },
          { term: "The Court of Arbitration for Sport", text: "Its divisions, procedure, costs and landmark awards.", by: { name: "Dr. Petra Pocrnić Perica", note: "Listed arbitrator, CAS Lausanne" } },
        ],
      },
      {
        kind: "points", title: "By the end you can", ground: "cloth", columns: 4,
        items: [
          { term: "Map the system", text: "Explain how sport is governed and how its disputes are resolved, in India and abroad." },
          { term: "Resolve a dispute", text: "Use arbitration, mediation and negotiation with sound procedure." },
          { term: "Read the rulings", text: "Analyse CAS awards and Indian tribunal decisions." },
          { term: "Handle the papers", text: "Work with arbitration clauses, disciplinary notices and athlete agreements." },
        ],
      },
    ],
    contact: { text: "Open to law students, lawyers, researchers, athletes, coaches and managers. Ask the centre about the next course", people: [{ name: "Ms. Udiksha Rana", note: "Director", href: profile("ms-udiksha-rana") }, { name: "Ms. Rashmi Giri", note: "Assistant Director", href: profile("rashmi-giri") }], email: "cslaw@sgtuniversity.org" },
  },
  {
    path: "/law/cells/sdarc",
    name: "Alternative Dispute Resolution Centre", short: "Dispute resolution", within: "centres", layout: "wide",
    lede: "“The better alternative.” Mediation, arbitration, negotiation and online dispute resolution, learnt by practice.",
    description: "SADRC at SGT University trains students in mediation, arbitration and negotiation, and hosts the Dr. Lalit Bhasin International Mediation Competition.",
    photo: { src: pic("cells/adr-competition"), alt: "Judges, faculty and participants on stage at the mediation competition" },
    facts: [{ term: "Students practise", text: "As mediators, counsel and clients" }, { term: "Next competition", text: "Scheduled for 2027" }],
    sections: [
      {
        kind: "points", title: "What the centre does", ground: "cloth", columns: 3,
        items: [
          { term: "Training", text: "Workshops, bootcamps and skill sessions in mediation, negotiation, arbitration and client counselling." },
          { term: "Competitions", text: "Within the university and internationally, in mediation and client counselling." },
          { term: "Research", text: "A study with the Indian Mediation Federation of mediation’s hundred-year evolution, in India and abroad." },
          { term: "Certificate courses", text: "Short courses on online dispute resolution and on mediation in IP disputes, open to professionals too." },
          { term: "Outreach", text: "Articles and visual explainers by students on current issues in dispute resolution." },
          { term: "Partnerships", text: "Indian Mediation Federation, Society of Indian Law Firms, Samdoot, and EYR Center for Legal Studies, Indonesia." },
        ],
      },
      {
        kind: "feature", title: "The Dr. Lalit Bhasin International Mediation Competition", ground: "gown",
        photo: { src: pic("cells/adr-bhasin"), alt: "Dean Richa Chaudhary with Dr. Lalit Bhasin at the competition’s valedictory ceremony" },
        text: [
          "The first edition, in April 2026, took its spirit from the village panchayat. Teams mediated disputes over land, family, community, and farming and water.",
          "The second edition is scheduled for 2027.",
        ],
      },
      {
        kind: "record", title: "So far", ground: "ledger",
        rows: [
          { when: "2024", what: "SADRC Championship and SADRC Bootcamp 1.0" },
          { when: "2025", what: "Mediation workshop, and a panel discussion with PRC" },
          { when: "2025", what: "Poster presentation and client counselling competitions", who: "Between teams of the university" },
          { when: "2026", what: "Dr. Lalit Bhasin 1st International Mediation Competition" },
          { when: "2026", what: "Global ADR Conversations: India and Indonesia" },
        ],
      },
      {
        kind: "photos", title: "At the centre", ground: "cloth",
        photos: [
          { src: pic("cells/adr-students"), alt: "Student teams on stage with judges and faculty", caption: "Student teams with the judges" },
          { src: pic("cells/adr-signing"), alt: "Faculty and guests with signed agreements in a meeting room", caption: "Signing an agreement with a partner" },
        ],
      },
      {
        kind: "roll", title: "Who runs it", ground: "ledger",
        lists: [
          { title: "Faculty", names: [{ name: "Ms. Sandhya Sharma", note: "Director", href: profile("sandhya") }, { name: "Ms. Divya", note: "Additional Director" }] },
          { title: "Students", names: [{ name: "Ms. Simranjeet Kaur", note: "Student Chair" }, { name: "Mr. Divyansh Yadav", note: "Student Co-Chair" }, { name: "Ms. Chahat", note: "General Secretary" }, { name: "Ms. Naina", note: "Additional Secretary" }] },
        ],
      },
    ],
    contact: { text: "Write to the centre", email: "sadrc@sgtuniversity.org" },
  },
  {
    path: "/law/cells/moot-court-society",
    name: "Moot Court Society", short: "Moot Court Society", within: "centres", layout: "half",
    lede: "Advocacy is learnt by doing: by research, by written pleadings, and by standing up to argue before a bench.",
    description: "The Moot Court Society at SGT University trains first-time mooters, sends teams to compete, and hosts LOKMANTRA, its flagship national moot.",
    photo: { src: pic("cells/moot-trophy"), alt: "Two students holding a trophy on stage with judges and faculty after a moot final" },
    facts: [{ term: "Flagship", text: "LOKMANTRA, tenth edition in 2026" }, { term: "International moot", text: "56 teams in 2024" }],
    sections: [
      {
        kind: "feature", title: "From the first year", ground: "cloth",
        photo: { src: pic("cells/moot-round"), alt: "A student arguing before three judges in the school’s moot court" },
        text: [
          "The society runs moots within the university, orientation for first-time mooters, memorial drafting workshops and trial advocacy exercises.",
          "Faculty mentors and senior students then prepare the teams that go out to compete across the country.",
        ],
      },
      {
        kind: "points", title: "LOKMANTRA, the voice of the people", id: "lokmantra", ground: "gown", columns: 4,
        intro: "The 10th SGTU Moot Court Competition ran from 22 to 24 October 2026. A compromised national examination, and the protest that followed, put these questions before a Constitution Bench.",
        items: [
          { term: "The examination", text: "Can a national examination be cancelled and held again, under Articles 14 and 21?" },
          { term: "The leak", text: "Who is criminally liable for getting and circulating the paper?" },
          { term: "The shutdown", text: "Were the internet suspension, blocked content and prohibitory orders valid?" },
          { term: "The force", text: "Who answers for a detained journalist and excessive police force?" },
        ],
      },
      { kind: "wins", title: "Wins" },
      {
        kind: "feature", title: "The people behind it", ground: "ledger", flip: true,
        photo: { src: pic("cells/moot-society"), alt: "Students of the Moot Court Society on stage with faculty at LOKMANTRA 2026" },
        text: ["A student body, guided by faculty, that organises every round.", "It aims for a legal fraternity that is responsible, ethical and socially conscious."],
      },
    ],
    contact: { text: "Faculty convenors", people: [{ name: "Ms. Udiksha Rana", href: profile("ms-udiksha-rana") }, { name: "Dr. Rajni Yadav", href: profile("dr-rajni-yadav") }] },
  },
  {
    path: "/law/trial-advocacy",
    name: "SGTU–Ranka Trial Advocacy Competition", short: "Trial advocacy", within: "centres", layout: "wide",
    lede: "Teams run a case from opening statement to verdict, in front of people who have done it for a living.",
    description: "The SGTU–Ranka International Trial Advocacy Competition at SGT University: three editions, over 50 teams in 2026, winners, judges and awards.",
    photo: { src: pic("ranka-2026"), alt: "Three students holding the winners’ trophy on stage with judges and faculty" },
    facts: [{ term: "2026", text: "More than 50 teams" }, { term: "With", text: "Ranka Public Charitable Trust, Jaipur" }],
    sections: [
      {
        kind: "roll", title: "The third edition, 13 to 15 March 2026", ground: "ledger",
        lists: [
          { title: "Results", names: [{ name: "Symbiosis Law School, Hyderabad", note: "Winners" }, { name: "KIIT School of Law, Bhubaneswar", note: "Runners-up" }] },
          { title: "At the inaugural", names: [{ name: "Justice J.K. Maheshwari", note: "Supreme Court of India" }, { name: "Justice Ashok Kumar Jain" }, { name: "Justice Neena Bansal Krishna", note: "Delhi High Court" }, { name: "Justice J.K. Ranka", note: "Retired, Rajasthan High Court" }] },
          { title: "At the valedictory", names: [{ name: "Justice Rajesh Tandon", note: "Retired" }, { name: "Amit Jindal" }, { name: "Sudhir Mishra", note: "Trust Legal" }] },
        ],
      },
      {
        kind: "record", title: "Three editions", ground: "cloth",
        rows: [
          { when: "March 2026", what: "Third edition, with international teams" },
          { when: "March 2025", what: "Second edition, the first to be international", who: "Under the guidance of Justice J.K. Ranka" },
          { when: "February 2024", what: "First edition, a national competition" },
        ],
      },
      {
        kind: "points", title: "What teams compete for", ground: "gown", columns: 4,
        intro: "Prizes in the 2025 edition, each with a trophy and a certificate.",
        items: [{ term: "₹32,000", text: "Winner" }, { term: "₹18,000", text: "Runner-up" }, { term: "₹10,000", text: "Best advocate" }, { term: "₹5,000", text: "Best memorial, and best research" }],
      },
    ],
  },
  {
    path: "/law/cells/legal-aid-cell",
    name: "Legal Aid Cell", short: "Legal aid", within: "centres", layout: "wide",
    lede: "Free legal help for anyone who needs it, on campus and off, with students beside them all the way.",
    description: "Free legal aid at SGT University, Gurugram: a weekly visiting lawyer, a phone line, and law students who help with FIRs, RTIs and government offices.",
    photo: { src: pic("cells/legal-aid-village"), alt: "Law students speaking with women at a legal aid outreach meeting in a village", high: true },
    facts: [{ term: "Cost", text: "Free" }, { term: "Phone", text: "+91 96954 01917" }],
    sections: [
      {
        kind: "points", title: "How it works", ground: "gown", columns: 4, numbered: true,
        items: [
          { term: "You reach the cell", text: "Call, or come to its office. You need not belong to the university." },
          { term: "You meet a lawyer", text: "A legal aid lawyer from the District Legal Services Authority visits every week." },
          { term: "Your case is recorded", text: "Students coordinate with you and the lawyer, and follow up on where things stand." },
          { term: "Someone goes with you", text: "Help with filing an FIR or RTI, contacting officials, or going along to the office." },
        ],
      },
      {
        kind: "feature", title: "Beyond the courtroom", ground: "ledger",
        photo: { src: pic("cells/legal-aid-poster"), alt: "Two law students holding a poster against sexual harassment on Constitution Day" },
        text: [
          "Many problems never need a court. They need an official to act. So the cell also helps people deal with government offices.",
          "Its aim is to bring legal services within reach of every part of society, and to protect people’s rights and interests.",
        ],
      },
      {
        kind: "feature", title: "Awareness, in person", ground: "cloth", flip: true,
        photo: { src: pic("cells/legal-aid-play"), alt: "Law students addressing a crowd at a public awareness event" },
        text: [
          "Students take the law out of the classroom with posters, short films, skits and conversation.",
          "In September 2024 they explained the POCSO Act to pupils and teachers at a school in Wazirpur.",
        ],
      },
    ],
    contact: { text: "Need legal help? Call the cell", phone: "+919695401917" },
  },
  {
    path: "/law/cells/centre-for-judicial-services",
    name: "Centre for Judicial Services", short: "Judicial services", within: "centres", layout: "half",
    lede: "Twelve months of coaching for the states’ judicial examinations, alongside your law degree.",
    description: "Judicial services coaching at SGT University: a 12-month course with weekly tests, mains answer writing and study material for law students.",
    photo: { src: pic("cells/judicial-panel"), alt: "A student speaking at a Centre for Judicial Services session" },
    facts: [{ term: "Length", text: "12 months" }, { term: "Open to", text: "B.A. LL.B., BBA LL.B., LL.B. and LL.M. students" }, { term: "Entry", text: "Two tests and an interview" }],
    sections: [
      {
        kind: "points", title: "How you get in", ground: "gown", columns: 3, numbered: true,
        items: [{ term: "Objective test", text: "The first round of screening." }, { term: "Subjective test", text: "The second round, in writing." }, { term: "Interview", text: "The final step before selection." }],
      },
      {
        kind: "feature", title: "What the year holds", ground: "cloth",
        photo: { src: pic("cells/judicial-talk"), alt: "A speaker at a session on preparing for the judicial services examination" },
        text: [
          "An MCQ test every week for the preliminary round, and essay answer writing for the mains.",
          "Study material, mock tests and interactive sessions cover both substantive and procedural law, with practice in managing time and presenting an answer.",
        ],
      },
    ],
    contact: { text: "Ask the coordinator", people: [{ name: "Ms. Monica Lochav", note: "Assistant Professor" }], email: "monica_flaw@sgtuniversity.org", phone: "+918412084666" },
  },
  {
    path: "/law/cells/internship-and-placement-cell",
    name: "Internship and Placement Cell", short: "Internships and placements", within: "graduates", layout: "half",
    lede: "The way from the classroom to chambers: internships while you study, and help finding work when you finish.",
    description: "Internships and placements for law students at SGT University: recruitment drives, CV workshops, mock interviews, mentoring and career counselling.",
    photo: { src: pic("cells/internship"), alt: "Two men holding a potted plant between them in a university office" },
    facts: [{ term: "Reaches", text: "Law firms, companies, courts, NGOs, government" }, { term: "Allocation", text: "On merit" }],
    sections: [
      {
        kind: "points", title: "What it does for you", ground: "cloth", columns: 3,
        items: [
          { term: "Internships", text: "Openings sorted by practice area and place, with a session before you go and another when you return." },
          { term: "Placements", text: "Campus recruitment drives, mock interviews, clerkships and research assistantships." },
          { term: "Skills", text: "Workshops on CVs, interviews and professional etiquette." },
          { term: "Mentors", text: "Time with alumni and senior lawyers, and career counselling for your own plans." },
          { term: "Employers", text: "An annual legal career fair and networking events." },
          { term: "New paths", text: "Preparation for legal careers outside the usual ones." },
        ],
      },
      { kind: "recruiters", title: "Recruiters" },
      {
        kind: "record", title: "Vidhigya, the 2024 drive", ground: "cloth",
        rows: [
          { when: "13 May 2024", what: "Workshop on CV building and interview tips", who: "Ms. Shatakshi Shukla, SkillED, Toprankers" },
          { when: "17 and 18 May 2024", what: "Vidhigya placement and internship drive, on campus" },
        ],
      },
    ],
  },
  {
    path: "/law/cells/alumni-club",
    name: "Alumni Club", short: "Alumni", within: "graduates", layout: "half",
    lede: "Graduates stay part of the school: they come back to teach, to mentor, and to help the next batch find its feet.",
    description: "The School of Law Alumni Club at SGT University: reunions, mentoring, career guidance, guest lectures and the annual alumni meet.",
    photo: { src: pic("cells/alumni-group"), alt: "Law alumni and faculty gathered on stage at the alumni meet" },
    facts: [{ term: "Alumni meet", text: "14 December 2024" }, { term: "Run by", text: "The school’s Alumni Cell" }],
    sections: [
      {
        kind: "feature", title: "The alumni meet", ground: "gown",
        photo: { src: pic("cells/alumni-lamp"), alt: "Alumni and faculty lighting the lamp at the alumni meet" },
        text: ["On 14 December 2024 graduates came back for a day of networking, panel discussions on where the law is heading, and tours of a campus they knew."],
      },
      { kind: "graduates", title: "Graduates" },
      {
        kind: "points", title: "What alumni give back", ground: "ledger", columns: 3,
        items: [
          { term: "Workshops", text: "Mock trials, legal drafting and negotiation, led by practising lawyers." },
          { term: "Career guidance", text: "Sessions on judiciary exams, corporate law and starting something of your own." },
          { term: "Guest lectures", text: "Cyber law, intellectual property and international human rights." },
        ],
      },
      {
        kind: "feature", title: "Staying in touch", ground: "cloth", flip: true,
        photo: { src: pic("cells/alumni-stage"), alt: "Students performing on stage at the alumni meet" },
        text: ["Reunions, regional meet-ups and newsletters keep the network alive, and awards recognise distinguished alumni.", "Graduates also join the school’s festivals, seminars and mentoring programmes."],
      },
    ],
  },
  {
    path: "/law/partners",
    name: "Partners of the School of Law", short: "Partners", layout: "type",
    lede: "Universities, law firms and institutions that teach, research and train with us, in India and abroad.",
    description: "Partners of the School of Law, SGT University: Queen Mary University of London, IIULER Goa, UK-India Legal Partnership, NUSRL Ranchi, Trust Legal and more.",
    photo: { src: shot("partners/iiuler.jpg"), alt: "Signing the agreement with IIULER, Goa" },
    facts: [{ term: "London", text: "Queen Mary University" }, { term: "London", text: "UK-India Legal Partnership" }, { term: "Goa", text: "IIULER" }, { term: "Ranchi", text: "NUSRL" }],
    sections: [
      {
        kind: "photos", title: "Agreements signed", ground: "gown",
        photos: [
          { src: shot("partners/iiuler.jpg"), alt: "Exchanging a memento at the signing with IIULER", caption: "India International University of Legal Education and Research, Goa, December 2025" },
          { src: shot("partners/ukilp.jpg"), alt: "Dean Richa Chaudhary holding the signed agreement with UKILP", caption: "UK-India Legal Partnership, 2025" },
          { src: shot("partners/imf.jpg"), alt: "Faculty and guests with the signed agreement in a meeting room", caption: "Indian Mediation Federation" },
          { src: shot("partners/trust-legal.jpg"), alt: "Dean Richa Chaudhary and Sudhir Mishra with the signed agreement", caption: "Trust Legal, for the ESG and climate centre" },
        ],
      },
      {
        kind: "points", title: "What it means for students", ground: "cloth", columns: 4,
        items: [
          { term: "A master’s with London", text: "A programme in collaboration with Queen Mary University of London." },
          { term: "Exchange", text: "Students and faculty, teaching and library resources, with NUSRL, Ranchi." },
          { term: "Courtroom practice", text: "Trial advocacy, moots and internships with Ranka Public Charitable Trust, Jaipur." },
          { term: "AI and cyber law", text: "Hackathons, webinars and research with ICAICSRD, Delhi." },
        ],
      },
    ],
  },
];

export const cell = (path: string) => cells.find((c) => c.path === path)!;
