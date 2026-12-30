/**
 * News and events, from the school's pages on sgtuniversity.ac.in/law/news-and-events, read 29 Dec 2026.
 * Every fact is the site's own, told briefly in plain English. Registration links, phone numbers and
 * QR codes of competitions and courses that are over are left out.
 */
import type { ImageMetadata } from "astro";
import { dated, type Story } from "@/data/stories";

const files = import.meta.glob<{ default: ImageMetadata }>("./media/news/*.{jpg,webp}", { eager: true });
const photo = (name: string, alt: string) => {
  const hit = Object.entries(files).find(([path]) => path.replace(/^.*\/|\.\w+$/g, "") === name);
  if (!hit) throw new Error(`School of Law: no news picture called "${name}"`);
  return { src: hit[1].default, alt };
};
const poster = (name: string, alt: string) => ({ ...photo(name, alt), poster: true });

const compete = "Competitions", talk = "Talks and workshops", centre = "Centres and partners", life = "Life at the school";
export const topics = [compete, talk, centre, life];

const stories: Story[] = [
  {
    slug: "3rd-sgtu-ranka-international-trial-advocacy-competition-2026-successfully-concluded", date: "2026-03-13", topic: compete,
    title: "Third SGTU–Ranka International Trial Advocacy Competition",
    summary: "More than 50 teams came to campus. Symbiosis Law School, Hyderabad took the trophy.",
    photo: photo("ranka-3", "The winning team holding its trophy on stage with judges and faculty"),
    text: [
      "The third SGTU–Ranka International Trial Advocacy Competition was held on campus from 13 to 15 March 2026. More than 50 teams took part, some of them from abroad.",
      "Hon’ble Justice J. K. Maheshwari, Justice Ashok Kumar Jain, Justice Neena Bansal Krishna and Justice J. K. Ranka (Retd.) attended the inauguration. Hon’ble Justice Rajesh Tandon (Retd.), Mr. Amit Jindal and Mr. Sudhir Mishra were at the valedictory ceremony.",
      { h: "Results" },
      { ul: ["Winner: Symbiosis Law School, Hyderabad", "Runner-up: KIIT School of Law, Bhubaneswar"] },
      "The closing speeches returned to why the competition exists: law students need practical training and the skills of an advocate.",
    ],
  },
  {
    slug: "dr-lalit-bhasin-1st-international-mediation-competition", date: "2026-01-29", topic: compete,
    title: "Dr. Lalit Bhasin International Mediation Competition",
    summary: "A new competition that takes the panchayat as its model, with disputes from villages and city neighbourhoods.",
    photo: poster("bhasin", "Poster for the first Dr. Lalit Bhasin International Mediation Competition, 2026"),
    text: [
      "The school announced the first Dr. Lalit Bhasin International Mediation Competition, a contest in community dispute resolution. It takes its spirit from the traditional panchayat and its rules from modern mediation ethics.",
      "Students were given the kinds of dispute that villages and urban neighbourhoods really face, and asked to settle them with neutrality, dialogue, cultural sensitivity and constitutional values, looking for solutions rather than for someone to defeat.",
      { h: "Four categories" },
      { ul: ["Land and property", "Family and matrimonial", "Community and social conflicts", "Agriculture and water"] },
      { h: "Dates and prizes" },
      "The preliminary rounds were set for 10 April 2026, with the semi-finals, final and valedictory ceremony on 11 April. The winner’s prize was ₹50,000 and the runner-up’s ₹25,000, with ₹10,000 each for the best client, best counsel and best mediator.",
    ],
  },
  {
    slug: "green-justice", date: "2025-11-07", topic: compete,
    title: "Green Justice: International Moot Court Competition",
    summary: "Climate justice, biodiversity and ecological justice, argued through international environmental law.",
    photo: poster("green-justice", "Poster for the Green Justice International Moot Court Competition on environmental law"),
    text: [
      "Green Justice is the school’s international moot on environmental law, held under the Sudhir Mishra Centre for ESG, Environmental Law and Climate Change.",
      "Its problem asked teams to think beyond the textbook, and to argue for legal answers to urgent questions: environmental protection, climate change, sustainability and ecological justice, where law meets science, policy and human rights.",
      { h: "The 2025 schedule" },
      { ul: ["13 September: moot problem released and registration opened", "25 October: last date for memorials", "7 and 8 November: preliminary rounds, online", "21 and 22 November: advanced rounds, on campus"] },
      "Prizes were ₹51,000 for the winner and ₹31,000 for the runner-up, with ₹11,000 each for the best memorial, best speaker and best researcher.",
    ],
  },
  {
    slug: "executive-international-dispute-resolution-leadership-masterclass", date: "2025-08-22", topic: centre,
    title: "A masterclass in London on dispute resolution and leadership",
    summary: "Four days with the UK India Legal Partnership, planned for London in March 2026.",
    photo: poster("masterclass", "Poster for the four-day masterclass on arbitration, mediation and international dispute resolution in London"),
    text: [
      "The school and the UK India Legal Partnership (UKILP), London, announced a four-day executive masterclass on dispute resolution and legal leadership, for 23 to 26 March 2026 in London.",
      { h: "What it offered" },
      { ul: ["Sessions on dispute resolution, negotiation and leadership", "Visits to legal institutions and arbitration centres in London and Cambridge", "Meetings with judges, senior lawyers, in-house counsel and professors", "Certificates from Queen Mary University of London, SGT University and UKILP"] },
      "It was meant for law students, academics, practising lawyers, in-house counsel and researchers in comparative law. The fee was £2,000, with scholarships of up to 25%.",
    ],
  },
  {
    slug: "mou-with-ukilp", date: "2025-08-02", topic: centre,
    title: "An agreement with the UK‑India Legal Partnership",
    summary: "Exchanges, joint research and a leadership programme on arbitration and mediation.",
    photo: photo("ukilp", "Prof. (Dr.) Richa Chaudhary and Mr. Ajit Mishra holding the signed memorandum"),
    gallery: [photo("ukilp-team", "Faculty members with both signatories after the signing")],
    text: [
      "The school has signed a memorandum of understanding with the UK-India Legal Partnership (UKILP) – Centre for Legal Studies, to work together on legal education, research and professional training.",
      "Mr. Ajit Mishra, a dual-qualified legal expert with over two decades of experience, will help shape the partnership. It will support the Senior Executive Leadership Programme on Arbitration, Mediation and Legal Leadership, along with academic exchanges, joint research and training.",
    ],
  },
  {
    slug: "the-prevention-of-money-laundering-act-2002", date: "2025-06-04", topic: talk,
    title: "The Prevention of Money Laundering Act, explained",
    summary: "An online lecture by Mr. Dhawal Shankar Srivastava of IILM University, Greater Noida.",
    photo: photo("pmla", "A screen of people taking part in the online lecture"),
    text: [
      "The school held an online expert lecture on the Prevention of Money Laundering Act, 2002 on 4 June 2025, under the university’s Internal Quality Assurance Cell.",
      "The speaker was Mr. Dhawal Shankar Srivastava, Assistant Professor at IILM University, Greater Noida, who holds an LL.M. in Oil and Gas Law from the University of Aberdeen. The lecture set out the framework of the Act, went through real cases, and looked at where it meets financial crime and human rights. Questions from the audience followed.",
      "Ms. Chippy G. Krishnan coordinated the event, under the patronage of the dean, Prof. (Dr.) Richa Chaudhary.",
    ],
  },
  {
    slug: "farewell-2025-clasico-vintage-vibes", date: "2025-06-03", topic: life,
    title: "Farewell 2025: Clásico Vintage Vibes",
    summary: "A retro Bollywood send-off for the outgoing batch.",
    photo: photo("farewell", "The outgoing batch and faculty together on stage at the farewell"),
    text: [
      "The school said goodbye to its outgoing batch with a retro Bollywood evening, “Clásico Vintage Vibes”.",
      "It opened with a tilak ceremony, Saraswati Vandana and a welcome from the dean, Prof. (Dr.) Richa Chaudhary. Music, dance, poetry, ramp walks and games followed.",
      { h: "Titles" },
      { ul: ["All-rounders: Tanya and Ashish", "Most talented: Sophia and Kunal", "Ms. and Mr. Farewell: Aarti and Yash"] },
    ],
  },
  {
    slug: "cloud-nine-a-celebration-of-youth", date: "2025-05-30", topic: life,
    title: "Cloud Nine 1.0: a celebration of youth",
    summary: "Music, dance, a battle of bands and an evening with the Haryanvi singer Amanraj Gill.",
    photo: photo("cloud-nine", "Amanraj Gill singing on stage at Cloud Nine"),
    gallery: [photo("cloud-nine-crowd", "Students cheering in the crowd at night"), photo("cloud-nine-dance", "Students dancing with their arms raised")],
    text: [
      "The School of Law hosted Cloud Nine 1.0, a youth fest for the whole university, on 30 May 2025. There was music and dance, a battle of bands, sports and an open mic competition.",
      "The Haryanvi singer Amanraj Gill closed the evening. The school plans more events like it.",
    ],
  },
  {
    slug: "expert-talk-session-ai-law-and-sustainability", date: "2025-05-25", topic: talk,
    title: "AI, law and sustainability",
    summary: "Can legal researchers trust AI, and can they afford it? An expert talk.",
    photo: photo("ai-law", "Three speakers on the stage at the talk on AI, law and sustainability"),
    gallery: [photo("ai-law-hall", "Students in the audience at the talk"), photo("ai-law-group", "Speakers, faculty and students together after the talk")],
    text: [
      "An expert talk at the School of Law looked at where artificial intelligence, the law and sustainability meet. The discussion took up three questions:",
      { ul: ["How credible, and how affordable, is AI software for legal research?", "How can AI help to analyse patterns in climate change?", "What are the risks of turning to AI for emotional and psychological support?"] },
      "Speakers and students talked through both the promise of AI in legal work and its problems.",
    ],
  },
  {
    slug: "2nd-edition-sgtu-ranka-international-trial-advocacy-competition-2025", date: "2025-03-27", topic: compete,
    title: "Second SGTU–Ranka International Trial Advocacy Competition",
    summary: "The competition went international, with the Ranka Public Charitable Trust.",
    photo: poster("ranka-2", "Poster for the second SGTU–Ranka International Trial Advocacy Competition, 2025"),
    text: [
      "The second SGTU–Ranka competition was announced for 27 to 29 March 2025, with the Ranka Public Charitable Trust and under the guidance of Justice J. K. Ranka, a retired judge of the Rajasthan High Court. It was the first to be international.",
      { h: "Prizes" },
      { ul: ["Winner: ₹32,000", "Runner-up: ₹18,000", "Best advocate: ₹10,000", "Best memorial and best research: ₹5,000 each"] },
      "Every prize came with a trophy and a certificate.",
    ],
  },
  {
    slug: "sgt-university-establishes-sudhir-mishra-centre-for-esg", date: "2025-03-10", topic: centre,
    title: "The Sudhir Mishra Centre for ESG, Environmental Law and Climate Change",
    summary: "A new centre on campus, set up with the law firm Trust Legal.",
    photo: photo("smcec", "Mr. Sudhir Mishra and Prof. (Dr.) Richa Chaudhary holding the signed agreement"),
    text: [
      "SGT University has set up the Sudhir Mishra Centre for ESG, Environmental Law and Climate Change (SMCEC), named after the environmental lawyer Mr. Sudhir Mishra. It will work with Trust Legal Advocates and Consultants, the firm Mr. Mishra founded.",
      { h: "What it will do" },
      { ul: ["Act as a student think tank and research hub on climate change and ESG", "Run community programmes, and interpret nature and ESG for the public", "Create intellectual property from student projects", "Work with pollution control boards, governments, companies and embassies"] },
      { h: "Who leads it" },
      "Prof. (Dr.) Richa Chaudhary, the dean, heads the centre. Mr. Manmohan Singh Chawla, Founder and Managing Trustee at SGT, is Patron-in-Chief and Mr. Mishra is Patron. Ms. Petal Chandhok and Ms. Swasti Misra of Trust Legal are ex-officio members.",
      "“It is an honour and a privilege to have an ESG and climate law centre in my name,” said Mr. Mishra. “My duty as an environmental crusader has now doubled.”",
      "“The Centre aims to give its students the best academic knowledge along with direct industry interface through internships and cooperative projects, preparing them for a better future,” said Prof. Chaudhary.",
    ],
  },
  {
    slug: "collaboration-with-the-centre-for-criminal-investigation-and-forensic-science", date: "2025-02-21", topic: centre,
    title: "A PG Diploma in Criminology and Forensic Science",
    summary: "One year, for graduates of any discipline.",
    photo: poster("criminology", "Poster for the Post Graduate Diploma in Criminology and Forensic Science"),
    text: [
      "The School of Law and its Centre for Criminal Investigation and Forensic Science have launched a one-year PG Diploma in Criminology and Forensic Science. Anyone with a bachelor’s degree from a recognised institution can apply.",
      "Students learn crime scene investigation, forensic analysis and criminological research, with practical training. It is meant for careers in law enforcement, legal consultancy and forensic science.",
    ],
  },
  {
    slug: "1st-sgtu-international-moot-court-competition-2024", date: "2024-09-14", topic: compete,
    title: "First SGTU International Moot Court Competition",
    summary: "56 teams, from India and abroad, on international environmental law.",
    photo: photo("imcc", "Teams with their trophies on stage, surrounded by judges, guests and faculty"),
    gallery: [photo("imcc-award", "A guest receiving a memento on stage"), photo("imcc-flowers", "Marigold petals on the floor spelling 1st SGTU IMCC 24")],
    text: [
      "The Moot Court Society held the first SGTU International Moot Court Competition on international environmental law. The early rounds were online on 30 and 31 August 2024 and the last were on campus on 14 September. 56 teams took part, from India and abroad.",
      "For many it was a first chance to argue international treaties and conventions, and to learn the manners of a courtroom by standing in one.",
      { h: "At the final and the valedictory ceremony" },
      { ul: ["Hon’ble Justice Shalinder Kaur, Delhi High Court", "Hon’ble Justice Neena Bansal Krishna, Delhi High Court", "Prof. (Dr.) Amar Pal Singh, Vice Chancellor, Dr. Ram Manohar Lohiya National Law University, Lucknow", "Dr. G. V. Rao, Senior Advocate, Supreme Court of India, and Vice President, Indian Society of International Law", "Mr. Naveen Kumar Jaggi, President, Automobile Association of Upper India"] },
    ],
  },
  {
    slug: "behind-the-yellow-tape-uncovering-the-secrets-of-forensics-science", date: "2024-09-10", topic: talk,
    title: "Behind the yellow tape",
    summary: "Law students secured a mock crime scene and collected its evidence.",
    photo: photo("yellow-tape", "Students gathered around a mock crime scene under a tree, with numbered evidence markers"),
    gallery: [photo("yellow-tape-talk", "A trainer in gloves explaining the scene behind yellow tape"), photo("yellow-tape-speaker", "A speaker addressing students beside an ambulance")],
    text: [
      "On 10 September 2024 the school put its students behind the tape: a workshop on how a crime scene is investigated, and how evidence reaches a court.",
      { ul: ["Securing and isolating a scene, and the chain of custody", "Fingerprints, DNA and blood spatter, and how each is collected and preserved", "Sketches, photographs and notes", "3D scanning and digital forensics"] },
      "Teams then documented and collected evidence at a mock crime scene, and compared what they had found. The day ended with well-known cases that turned on forensic evidence, and questions about careers in the field.",
    ],
  },
  {
    slug: "indian-knowledge-system-glimpses-of-science-and-technology-from-ancient-india", date: "2024-09-06", topic: talk,
    title: "Science and technology in ancient India",
    summary: "Prof. Nandini Sinha Kapur of IGNOU on metals, medicine, water and the stars.",
    photo: photo("iks", "Prof. Nandini Sinha Kapur receiving a memento from the dean"),
    gallery: [photo("iks-talk", "A faculty member introducing the speaker at the lectern"), poster("iks-poster", "Poster for the expert lecture on the Indian Knowledge System")],
    text: [
      "Prof. Nandini Sinha Kapur, Director of the School of Interdisciplinary and Trans-disciplinary Studies at IGNOU, New Delhi, gave an expert lecture on 6 September 2024: “Indian Knowledge System: Glimpses of Science and Technology from Ancient India”.",
      "With illustrations, the lecture went through metallurgy, astronomy, physics, mathematics, water technology and medicine. One example was glass, which first appears in India in the second half of the second millennium BCE; the Bhir mound at Taxila has yielded beads of many shapes and colours from around the fifth century BCE.",
      "It closed with why that knowledge still matters, and a discussion with students and faculty.",
    ],
  },
  {
    slug: "sgt-university-law-students-lead-pocso-awareness-session-at-local-school", date: "2024-09-04", topic: life,
    title: "Law students explain the POCSO Act at a local school",
    summary: "Posters, short films and a skit, for pupils and teachers in Wazirpur.",
    photo: photo("pocso", "Law students holding the legal aid banner about the POCSO Act"),
    gallery: [photo("pocso-hall", "The hall of the school in Wazirpur during the session")],
    text: [
      "On 4 September 2024, law students held a session on the Protection of Children from Sexual Offences (POCSO) Act at Royal Public Senior Secondary School, Wazirpur, for its pupils and teachers.",
      "They had two things to get across: how to tell a good touch from a bad touch, and how to report a possible case. They did it with posters, short films and a skit.",
      "The school’s response was warm. For the students, it was a chance to use their legal education where it matters.",
    ],
  },
  {
    slug: "national-youth-parliament", date: "2024-05-31", topic: compete,
    title: "National Youth Parliament",
    summary: "Two days of debate in four committees, from the Lok Sabha to an international conference.",
    photo: photo("parliament", "A student receiving the trophy from guests on stage"),
    gallery: [photo("parliament-debate", "Students at their desks during a committee session"), photo("parliament-hall", "A guest speaking from the lectern to a full auditorium"), photo("parliament-guest", "Mr. Bhavya Bishnoi receiving a memento from the dean")],
    text: [
      "The school held a National Youth Parliament on 31 May and 1 June 2024, with students from several institutions.",
      "They debated in four committees: the Lok Sabha, the Rajya Sabha, an All India Political Parties Meet and an International Conference.",
      { h: "Guests at the valedictory session" },
      { ul: ["Dr. Abhay Singh Yadav, MLA, Haryana", "Mr. Bhavya Bishnoi, MLA for Adampur, Haryana", "Dr. V. P. Yadav, Chairman, Board of School Education, Haryana", "Advocate Girish Kaushik, Vice President, Delhi Bar Association"] },
    ],
  },
  {
    slug: "1st-sgtu-ranka-national-trial-advocacy-competition-2024", date: "2024-02-02", topic: compete,
    title: "First SGTU–Ranka National Trial Advocacy Competition",
    summary: "The first edition, open to law schools across India, with the Ranka Charitable Trust.",
    photo: poster("ranka-1", "Poster for the first SGTU–Ranka National Trial Advocacy Competition, 2024"),
    text: [
      "The SGTU–Ranka competition began in 2024 as a national contest. The first edition was called for 2 to 4 February 2024, with the Ranka Charitable Trust and under the guidance of Justice J. K. Ranka of the Rajasthan High Court. It was open to law schools and universities across India.",
      { h: "Prizes" },
      { ul: ["Winner: ₹35,000", "Runner-up: ₹15,000", "Best speaker, best memorial and best research: ₹7,000 each"] },
    ],
  },
  {
    slug: "7th-national-moot-court-competition-2023", date: "2023-10-27", topic: compete,
    title: "Seventh National Moot Court Competition",
    summary: "The Moot Court Society’s national competition, 27 to 29 October 2023.",
    photo: poster("moot-7", "Announcement of the seventh National Moot Court Competition"),
    text: [
      "The Moot Court Society announced its seventh National Moot Court Competition for 27 to 29 October 2023.",
      "A moot turns legal theory into practice: students learn to argue a case, work as a team and apply the law to facts, and so prepare for a real courtroom.",
    ],
  },
  {
    slug: "drafting-skills-and-pleading-under-the-code-of-civil-procedure-1908", date: "2023-08-26", topic: talk,
    title: "Drafting and pleading under the Code of Civil Procedure",
    summary: "Three lectures by Mr. Rahul Gupta, advocate at the Supreme Court of India.",
    photo: poster("drafting", "Poster for the lecture series on drafting skills and pleading, with Mr. Rahul Gupta"),
    text: [
      "Mr. Rahul Gupta, advocate and legal adviser at the Supreme Court of India, gave a series of expert lectures on 18, 22 and 26 August 2023: how to draft and plead under the Code of Civil Procedure, 1908.",
      "The series was planned to make students better at drafting legal documents and at presenting an argument in court. Mr. Gupta’s firm, Rahul Gupta and Associates, has practised for 33 years before the Supreme Court, the Delhi High Court and other courts, in civil, property and commercial disputes.",
    ],
  },
  {
    slug: "mentoring-session-on-entrepreneurship", date: "2023-08-25", topic: talk,
    title: "Build your professional brand",
    summary: "A mentoring session on start-ups with Mr. Sachin Kapoor, co-founder of Trumsy.",
    photo: poster("mentoring", "Poster for the mentoring session on entrepreneurship, with Mr. Sachin Kapoor"),
    text: ["Mr. Sachin Kapoor, co-founder of Trumsy, was invited to lead a mentoring session on entrepreneurship and start-ups on 25 August 2023, under the Institution’s Innovation Council. Trumsy combines technology and coaching to support parents. The session, “Build Your Professional Brand”, was meant to encourage students to turn research into innovation and enterprise."],
  },
  {
    slug: "faculty-of-law-in-association-with-the-competition-commission-of-india-is-organising-an-expert-lecture", date: "2023-08-21", topic: talk,
    title: "Competition law, from the Competition Commission of India",
    summary: "Ms. Sunaina Dutta, Joint Director at the Commission, on its role in the Indian economy.",
    photo: poster("competition-law", "Poster for the expert lecture on competition law, with Ms. Sunaina Dutta"),
    text: [
      "Competition law, or antitrust, keeps markets fair: businesses compete, and people have a choice at a reasonable price. The school and the Competition Commission of India arranged an expert lecture on it for 21 August 2023, “Overview of Competition Law and Its Role in the Indian Economy”.",
      "The speaker, Ms. Sunaina Dutta, is Joint Director at the Commission and has worked there since 2011, on mergers, anti-competitive agreements and the abuse of a dominant position. Ms. Dutta studied law at the Campus Law Centre, University of Delhi, and holds a diploma in corporate law and management from the Indian Law Institute.",
    ],
  },
  {
    slug: "the-induction-program-faculty-of-law", date: "2023-08-16", topic: life,
    title: "Deeksharambh: induction for the 2023 batch",
    summary: "A week to find your feet, for new B.A. LL.B., B.B.A. LL.B., LL.B. and LL.M. students.",
    photo: poster("deeksharambh", "Poster for the induction programme Deeksharambh 2023"),
    text: ["Deeksharambh, the school’s induction programme, welcomed the 2023 batch of B.A. LL.B. (Hons.), B.B.A. LL.B. (Hons.), LL.B. (Hons.) and LL.M. students from 16 to 22 August 2023. Orientation sessions, campus tours, an excursion and time with faculty and fellow students help newcomers settle in."],
  },
];

export const news = dated("/law/news-and-events", stories);
