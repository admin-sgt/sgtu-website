/**
 * News and events, from the school's pages on sgtuniversity.ac.in/engineering/news-and-events, read 31 Dec 2026.
 * Each story's source is that address plus its slug and ".html" (the old names have a few capitals and dots, as in pradarshan-4.0; ours are lower case with hyphens).
 * Every fact is the site's own, told briefly in plain English. A story is dated by the day it happened, from its text or
 * its poster; where neither says, by the day it was posted. Doubts about a date are noted beside the story.
 */
import type { ImageMetadata } from "astro";
import { dated, type Story } from "@/data/stories";

const files = import.meta.glob<{ default: ImageMetadata }>([
  "../media/engineering/stories/*.jpg", "../media/engineering/news/*.jpg",
  "../media/engineering/{green-hydrogen-lab,leads-centre,ultratech-centre,code-sangam}.jpg",
], { eager: true });
/** "name" is a file in media/engineering/stories; "news/name" and "home/name" are shared with the home page. */
const pic = (name: string): ImageMetadata => {
  const path = name.startsWith("home/") ? name.slice(5) : name.includes("/") ? name : `stories/${name}`;
  const hit = files[`../media/engineering/${path}.jpg`];
  if (!hit) throw new Error(`School of Engineering: no picture called "${name}"`);
  return hit.default;
};

const photo = (name: string, alt: string) => ({ src: pic(name), alt });
const poster = (name: string, alt: string) => ({ ...photo(name, alt), poster: true });

const industry = "Industry and labs", visits = "Site visits", talks = "Talks and workshops", fests = "Fests and contests", community = "Community and campus";
export const topics = [industry, visits, talks, fests, community];

const stories: Story[] = [
  {
    // Date posted; the page gives no other.
    slug: "green-hydrogen-lab-powered-by-mankind-pharma", date: "2026-12-10", topic: industry,
    title: "Green Hydrogen Lab, powered by Mankind Pharma",
    summary: "A prototype that turns green hydrogen into steam and power, funded by a ₹35 lakh CSR grant.",
    photo: photo("home/green-hydrogen-lab", "Visitors looking at the gas panels and columns of the green hydrogen system"),
    text: [
      "The Department of Mechanical Engineering is developing energy systems that run on green hydrogen, supported by a CSR grant of ₹35 lakh from Mankind Pharma.",
      "A prototype has been built under the project. It produces:",
      { ul: ["Steam, for industrial processes", "Power", "Oxygen, as a useful by-product"] },
      "Students from Mechanical, CSE, ECE, BCA and Civil Engineering take part. They design and analyse clean energy systems, use AI and data to optimise them, and fit sensors and controls.",
    ],
  },
  {
    // Date posted; the page gives no other. The photograph is from the signing of the MoU in September 2024.
    slug: "leads-centre-powered-by-forvia-hella", date: "2026-12-10", topic: industry,
    title: "LEADS Centre, powered by FORVIA HELLA",
    summary: "An automotive research and testing centre on campus, set up with a ₹2 crore CSR grant.",
    photo: photo("home/leads-centre", "Two men shaking hands over a signed folder, with the memorandum of understanding on the screen behind them"),
    text: [
      "The Department of Mechanical Engineering hosts the LEADS Centre, set up with a CSR grant of ₹2 crore from FORVIA HELLA. The name stands for Leadership, Ethics, Agility, Design Thinking and Sustainability.",
      "It is an automotive research and development facility, working on:",
      { ul: ["Automotive electronics and vehicle systems", "Laboratory testing, simulation and validation", "Electric and next-generation mobility"] },
      "Its Weiss Technik environmental chambers test materials and systems in extreme conditions like those the automotive industry has to design for. Students from Mechanical, CSE, ECE, BCA and Civil Engineering work there on electric vehicles, automotive software and embedded systems.",
    ],
  },
  {
    slug: "engineers-day-2026", date: "2026-09-15", topic: fests,
    title: "Engineers’ Day 2026",
    summary: "Tech Titans, BRIDGE-O-THON, BUILD BLITZ and PROMPTATHON: every department had a contest.",
    photo: photo("news/engineers-day", "A guest lights the ceremonial lamp at Engineers’ Day while staff and students look on"),
    text: [
      "The school celebrated Engineers’ Day on 15 September 2026. Prof. (Dr.) Vivek Srivastava, the dean, opened the day with a keynote.",
      "The departments then ran their own competitions, Tech Titans, BRIDGE-O-THON, BUILD BLITZ and PROMPTATHON among them, setting students engineering challenges to solve. An award ceremony for the competitors followed.",
    ],
  },
  {
    slug: "expert-lecture-corrosion-in-concrete-silent-killer-rcc", date: "2026-08-26", topic: talks,
    title: "Corrosion in concrete, the silent killer of RCC",
    summary: "Dr. Sunil Garhwal of Dhariwal Build Tech. on what corrosion does to reinforced concrete.",
    photo: photo("news/corrosion-lecture", "A structural engineer speaks to civil engineering students around a table"),
    text: [
      "The Department of Civil Engineering held an expert lecture for its undergraduates on 26 August 2026. Dr. Sunil Garhwal, Manager, Design, at Dhariwal Build Tech., Gurugram, was the speaker.",
      "The lecture covered the causes and effects of corrosion in reinforced cement concrete (RCC): the structural distress it leads to, and what it does to the durability and service life of a structure. It linked classroom theory to practice on site, including economical ways to prevent corrosion.",
    ],
  },
  {
    slug: "sgt-university-ultratech-cement-mou-centre-of-excellence", date: "2026-07-29", topic: industry,
    title: "MoU signed with UltraTech Cement",
    summary: "With it comes a Centre of Excellence for Advanced Building Material and Sustainable Development.",
    photo: photo("home/ultratech-centre", "Guests talking beside a wall of concrete and tile samples in the new centre"),
    text: [
      "The Department of Civil Engineering signed a memorandum of understanding with UltraTech Cement Limited on campus on 29 July 2026.",
      "The Centre of Excellence for Advanced Building Material and Sustainable Development has been set up with the company, as a place for research, skills and training.",
      "The partnership also provides for guest lectures, workshops, conferences and industrial visits, input to the curriculum, exchange of technology, and internships and placements.",
    ],
  },
  {
    slug: "sgt-university-sports-event-dhanawas-school", date: "2026-03-20", topic: community,
    title: "Carrom and Jenga at Dhanawas school",
    summary: "A games day for the children of the Government Middle School, with SVSP and Unnat Bharat Abhiyan.",
    photo: photo("dhanawas", "Schoolchildren and university students in front of a painted school building in Dhanawas"),
    text: [
      "The Department of Civil Engineering helped hold a games competition at the Government Middle School in Dhanawas, Gurugram, on 20 March 2026. It was part of Samajik Vikas SGT ka Prayas (SVSP), the university’s outreach programme, and Unnat Bharat Abhiyan.",
      "The children competed at carrom, which asks for precision, and Jenga, which asks for patience. Faculty members and volunteers ran the matches.",
    ],
  },
  {
    slug: "technical-exposure-visit-delhi-metro-casting-yard", date: "2026-02-10", topic: visits,
    title: "Inside a Delhi Metro casting yard",
    summary: "Twelve civil engineering students followed precast metro segments from shuttering to tensioning.",
    photo: photo("news/metro-casting-yard", "Civil engineering students and staff in front of a gantry crane at the Delhi Metro casting yard"),
    text: [
      "Twelve B.Tech. Civil Engineering students spent 10 February 2026 at the Delhi Metro Casting Yard at Pushpa Bhawan, New Delhi, with Dr. Amar Deep Pandey, Assistant Professor. Er. Vibhanshu, Assistant Engineer, guided them.",
      "They saw how precast parts of the metro are made: U-sections, box segments and I-sections. The students followed the whole process, from shuttering and reinforcement to casting, curing, and pre- and post-tensioning.",
      "In the quality control laboratory they learnt how materials are tested, strength assessed and dimensions checked.",
    ],
  },
  {
    // The page is dated 23 January 2026, but its text says 23 January 2025. The index and page date are used here.
    slug: "academic-site-visit-dmrc-tughlakabad-new-delhi", date: "2026-01-23", topic: visits,
    title: "On site with Delhi Metro at Tughlakabad",
    summary: "Second- and third-year civil engineers saw excavation, reinforcement and slab casting up close.",
    photo: photo("tughlakabad", "Students in hard hats and high-visibility vests at the Tughlakabad metro site"),
    text: [
      "Second- and third-year B.Tech. Civil Engineering students visited a Delhi Metro Rail Corporation (DMRC) site at Tughlakabad, New Delhi. Er. Avdhesh Gupta of DMRC supported the visit.",
      "They followed the sequence of construction: excavation and support, base preparation, reinforcement, formwork, flat slab casting, walls and curing. They looked closely at the details of reinforcement, such as slab and wall junctions, laps and couplers, and cover.",
      "The visit also covered concrete pumping and compaction, material testing, waterproofing and safety procedures.",
    ],
  },
  {
    slug: "inauguration-of-state-of-the-art-vlsi-design-lab", date: "2025-11-14", topic: industry,
    title: "VLSI Design Lab inaugurated",
    summary: "A chip design lab under MeitY’s C2S Programme, opened by the India Semiconductor Mission’s Dr. Manish K. Hooda.",
    photo: photo("news/vlsi-inauguration", "The chief guest gives the keynote at the inauguration of the VLSI Design Lab"),
    text: [
      "The school’s VLSI Design Lab was inaugurated on 14 November 2025. It has been set up under the C2S Programme of MeitY, for teaching and research in semiconductors.",
      "Dr. Manish K. Hooda, Director (Technology), India Semiconductor Mission, was the chief guest. The keynote covered India’s semiconductor roadmap, the skills it will need, and openings in VLSI and chip design.",
    ],
  },
  {
    // Date posted; the page gives no other.
    slug: "sport-competition-in-the-village-sakatpur", date: "2025-11-14", topic: community,
    title: "A sports day in Sakatpur",
    summary: "Races and games for the children of the Government Middle School, under Unnat Bharat Abhiyan.",
    photo: photo("sakatpur", "Children with rackets, balls and board games beside the organisers and the Unnat Bharat Abhiyan banner"),
    gallery: [photo("sakatpur-prize", "A schoolgirl receiving a badminton racket from the organisers")],
    text: [
      "The Civil and Mechanical Engineering departments held a sports competition for pupils of the Government Middle School in Sakatpur, Gurugram, under SVSP and Unnat Bharat Abhiyan.",
      "The aim was to encourage fitness, teamwork and fair play, to spot young talent, and to strengthen the bond between the university and the village it has adopted.",
    ],
  },
  {
    // Text: 3 and 4 November 2025. The page's own "updated" date, 2 April 2024, is a leftover.
    slug: "introduction-to-hydrological-modelling-software-and-hec-ras-software", date: "2025-11-03", topic: talks,
    title: "Modelling rivers and floods with HEC-RAS",
    summary: "Two days of hands-on work in hydrological modelling for civil engineering students.",
    photo: photo("hydrology", "The workshop’s speaker talking to students around a long table"),
    gallery: [photo("hydrology-model", "A speaker explaining the plan view of a river model on the screen"), photo("hydrology-group", "Students and faculty together at the workshop")],
    text: [
      "The Department of Civil Engineering ran a two-day workshop on hydrological modelling and HEC-RAS software on 3 and 4 November 2025.",
      "It began with the basics of hydrology, river cross-sections and open channel flow, and showed how remote sensing and QGIS are used in hydrological studies. Students then did exercises in HEC-RAS on flood simulation and river modelling, and discussed real projects.",
    ],
  },
  {
    slug: "mou-with-octodo-solutions-pvt-ltd", date: "2025-04-25", topic: industry,
    title: "AI for civil engineers, with OctoDo Solutions",
    summary: "An MoU to bring machine learning into the teaching and research of civil engineering.",
    photo: photo("octodo", "A man and a woman holding up the signed agreement"),
    gallery: [photo("octodo-group", "Representatives of both sides standing around the table after the signing")],
    text: ["The Department of Civil Engineering signed an MoU with OctoDo Solutions Pvt. Ltd. on 25 April 2025. The partnership will offer hands-on training, joint research projects and internships in the use of AI and machine learning for designing, building and managing infrastructure."],
  },
  {
    // Date posted; the page gives no other.
    slug: "mou-wth-bytexl", date: "2025-04-22", topic: industry,
    title: "MoU with byteXL for B.Tech. CSE (AI & ML)",
    summary: "Real-time coding, project-based modules and training for placements.",
    photo: photo("bytexl", "Eight people standing in an office, one of them holding the signed agreement"),
    gallery: [photo("bytexl-signing", "Three men around a low table, one of them signing the agreement")],
    text: ["The Department of Computer Science has signed an MoU with byteXL, an education technology company, to add practical work to the B.Tech. CSE (AI & ML) programme. It covers real-time coding, project-based modules and placement-oriented training, from working with AI tools to solving real problems."],
  },
  {
    // The page announces the summit, on 11 April 2025, and does not report on it.
    slug: "sgt-university-hosts-historic-ishine-ai-2025", date: "2025-05-09", topic: talks,
    title: "ISHINE AI 2025: artificial intelligence for a Viksit Bharat",
    summary: "An international summit on what AI can do for governance, health, farming and the environment.",
    photo: poster("ishine-poster", "Poster for the International Summit ISHINE AI 2025, 9 to 10 May 2025"),
    text: [
      "The International Summit on Holistic Innovations for Nations’ Empowerment, ISHINE AI 2025, was announced for 9 and 10 May 2025 at SGT University. Its subject was how artificial intelligence can serve India’s growth, with research abstracts on governance, healthcare, environmental sustainability, agriculture and innovation.",
      { h: "Announced speakers" },
      { ul: [
        "Chief guest: Prof. K.K. Aggarwal, President, South Asian University, New Delhi",
        "Guest of honour: Prof. Mohammad Afshar Alam, Vice Chancellor, Jamia Hamdard University, New Delhi",
        "Keynote: Mr. Corey Glickman, Vice President of Sustainability and Design and founder of Greenman Black, USA",
        "Keynote: Dr. Waqar M. Naqvi, Founder Director, Ad Vivum Education and Research, Doha, Qatar",
      ] },
    ],
  },
  {
    slug: "road-safety-bootcamp", date: "2025-03-28", topic: community,
    title: "250 helmets at the Road Safety Boot Camp",
    summary: "They went to students, alumni, the university’s sweepers and people from outside the campus.",
    photo: photo("road-safety", "Students and staff standing in a row, holding their new helmets"),
    gallery: [photo("road-safety-audience", "Students listening in the seminar hall"), photo("road-safety-group", "Participants on the stage with their helmets")],
    text: [
      "The Department of Computer Science and Engineering held a day-long Road Safety Boot Camp in the E Block Seminar Hall on 28 March 2025, about safe commuting and responsible behaviour on the road.",
      "250 helmets were given away, to students, alumni, university sweepers and people from outside the campus.",
      "Prof. (Dr.) S. Krishna Mohan Rao, then dean, and Prof. (Dr.) Sanjay Kumar, head of the department, convened the camp. Dr. Amit Asthana and Mr. Vinod Kumar coordinated it.",
    ],
  },
  {
    // The page announces the fest, on 29 March 2025, and does not report on it.
    slug: "pradarshan-4-0", date: "2025-04-08", topic: fests,
    title: "Pradarshan 4.0: tech meets talent",
    summary: "Three days of tech fest from the Code Club, with a prize pool of up to ₹50,000.",
    photo: poster("pradarshan-4-poster", "Poster for the tech fest Pradarshan 4.0, 8 to 10 April 2025, E-Block"),
    text: [
      "Pradarshan is the school’s tech fest, organised by the Code Club. The fourth was announced for 8 to 10 April 2025 at E Block, with a prize pool of up to ₹50,000, certificates, and industry experts and mentors to meet.",
      "On the programme:",
      { ul: ["Quiz competition", "Byte Code", "Ideathon", "Mock placement", "Bamboo bridge", "PC gaming"] },
    ],
  },
  {
    slug: "convergence-india-expo-2025-visit", date: "2025-03-21", topic: visits,
    title: "Smart cities at the Convergence India Expo",
    summary: "Civil engineering students at Bharat Mandapam, among smart transport and connected cities.",
    photo: photo("expo-model", "Students gathered around a scale model at the expo while an exhibitor explains it"),
    gallery: [photo("expo-group", "The students in front of the Convergence India Expo wall"), photo("expo-stand", "Students trying out a device at one of the stands")],
    text: [
      "Undergraduates of the Civil Engineering department visited the Convergence India Expo 2025 (Smart Cities) at Bharat Mandapam, Pragati Maidan, New Delhi, on 21 March 2025, its last day.",
      "They saw city infrastructure managed through the Internet of Things, transport systems driven by AI, and energy-efficient urban planning, with live demonstrations. They also talked with industry experts about the part civil engineers will play in future cities.",
    ],
  },
  {
    // Posted 6 March 2025 (the page itself says 11 March); the visit was "recently".
    slug: "sgtu-students-gain-industry-knowledge-from-hp-industrial-visit", date: "2025-03-06", topic: visits,
    title: "Computer science students at HP",
    summary: "New printers, fast notebooks and a long question-and-answer session.",
    photo: photo("hp", "Students around a white counter at HP, with a welcome message on the screen behind them"),
    gallery: [photo("hp-lounge", "The whole group in a lounge at HP"), photo("hp-students", "A group of students in front of a wall of plants at HP")],
    text: [
      "Students of the Department of Computer Science and Engineering went on an industrial visit to HP. They saw demonstrations of its printing solutions, high-performance notebooks and green technologies, and learnt how HP goes about design, engineering and research.",
      "The highlight was a question-and-answer session with HP’s experts, about new technologies, careers, and the skills the industry looks for in computer science, AI and cloud computing.",
    ],
  },
  {
    // Date posted; the page gives no other. Pay and internship promises on the page are left out.
    slug: "btech-job-ready-the-future-of-tech-powered-by-experience", date: "2025-03-06", topic: industry,
    title: "A work-integrated B.Tech., with Kalvium",
    summary: "Computer Science with Software Product Engineering and AI, learnt partly on the job.",
    photo: photo("kalvium", "Seven people in front of a screen announcing the MoU signing with Kalvium"),
    text: ["The school is working with Kalvium on a B.Tech. in Computer Science (Work Integrated Program), specialising in Software Product Engineering and AI & Future Technologies. It lasts four years, or eight semesters, and combines study with industry experience, real projects and one-to-one mentoring."],
  },
  {
    // Date posted; the page gives no other.
    slug: "mou-signed-for-sustainable-future", date: "2025-01-16", topic: industry,
    title: "Mankind Pharma funds a hydrogen plant prototype",
    summary: "An MoU and a CSR grant of ₹35 lakh for the Mechanical Engineering department.",
    photo: poster("hydrogen-mou-poster", "Poster announcing the MoU with Mankind and a CSR grant of ₹35 lakh for a hydrogen generation plant"),
    text: [
      "An MoU between Dashmesh Educational Charitable Trust and Mankind Pharma Limited has brought the Mechanical Engineering department a CSR grant of ₹35 lakh.",
      "The money will go into a lab-scale prototype of a hydrogen generation plant. The Research and Development Council of the university congratulated the department.",
    ],
  },
  {
    slug: "essentials-of-grant-writing", date: "2024-12-17", topic: talks,
    title: "Essentials of grant writing",
    summary: "How to shape a proposal that a funding agency will read to the end.",
    photo: photo("grant-writing", "A speaker at the lectern beside a slide on grant writing"),
    gallery: [photo("grant-writing-audience", "Faculty members listening in the seminar room")],
    text: ["With the Research and Development Council, the school held an expert talk on grant writing on 17 December 2024. Dr. Atul Babbar, Deputy Dean of R&D at SGT University, spoke about structuring a proposal, matching it to what a funding agency expects, and getting past the common difficulties. Participants received certificates."],
  },
  {
    // An invitation; the page does not report on the exhibition.
    slug: "soha-exhibition", date: "2024-12-19", topic: community,
    title: "Seeds of Hope and Action, an exhibition",
    summary: "SOHA: a hopeful look at sustainable living, and at how much one person can change.",
    photo: poster("soha-poster", "Poster for the exhibition Seeds of Hope and Action (SOHA), 19 December 2024"),
    text: [
      "The school invited visitors to Seeds of Hope and Action (SOHA) on 19 December 2024. The exhibition sets out a positive vision of sustainable living, linked to the UN’s Sustainable Development Goals.",
      "Its panels portray six individuals, from South Sudan to Lebanon and Brazil, who have acted for change. It follows the formula “Learn, Reflect, Empower, Lead”, and is a resource for UNESCO’s initiative on Education for Sustainable Development for 2030.",
    ],
  },
  {
    // Date posted.
    slug: "siddhant-katyal-achievements", date: "2024-12-06", topic: community,
    title: "Siddhant Katyal’s year of firsts",
    summary: "An MCA student with four first places, and inventions from a dentometer to a tooth analyser.",
    photo: poster("siddhant-poster", "Congratulations poster for Mr. Siddhant Katyal, MCA, batch 2024–26"),
    text: [
      "The school congratulated Mr. Siddhant Katyal, an MCA student of the 2024–26 batch, on a run of results:",
      { ul: ["First place at Knowledge Nexus 2024, Ideathon Earth Day, the SGTU Aura 2024 Business Innovation Competition and the AD-Mania Competition", "Second place at Synergy 2024 (Healthcare)", "Third place at Anveshan 2024, North Zone (Healthcare)", "Mr. All Rounder 2024 in the School of Engineering & Technology"] },
      { h: "Patent applications" },
      { ul: ["Tilt Tech Dentometer, application no. 202311077549", "I Tooth Analyzer, application no. 202411051776", "Sidenta Probe, application no. 202411046910"] },
    ],
  },
  {
    slug: "industrial-visit-to-forvia-hella-dhankot-plant", date: "2024-12-03", topic: visits,
    title: "26 students at the FORVIA HELLA plant",
    summary: "How car lighting and electronics are made, seen at the company’s plant in Dhankot.",
    photo: photo("news/forvia-hella-visit", "Mechanical engineering students and faculty in the reception of the FORVIA HELLA plant at Dhankot"),
    text: ["26 students of Mechanical Engineering and three faculty members visited the FORVIA HELLA plant at Dhankot on 3 December 2024. The plant makes lighting systems and electronic components for vehicles. The students saw its manufacturing processes, and how sustainability shapes new products."],
  },
  {
    // Announcement. Day and speaker from the poster.
    slug: "entrepreneurship-and-innovation-as-career-opportunity", date: "2024-11-11", topic: talks,
    title: "Entrepreneurship and innovation as a career",
    summary: "A workshop of the Institution’s Innovation Council, with Mr. Rishi Sharma, CEO of ACIC SGTU.",
    photo: poster("entrepreneurship-poster", "Poster for the workshop Entrepreneurship and Innovation as Career Opportunity, 11 November 2024"),
    text: ["The school announced this workshop for 11 November 2024 at ACIC, under the Institution’s Innovation Council. Its aim was to give students and faculty an overview of entrepreneurship and innovation as career paths: the opportunities, the skills and the mindset, whether in a start-up of their own or in an established field."],
  },
  {
    slug: "unlock-your-future-with-the-power-of-iit-education", date: "2024-10-22", topic: talks,
    title: "What an IIT education unlocks",
    summary: "IIT alumni Aman Singhal and Viren Sood on academic rigour, new thinking and careers.",
    photo: photo("iit-talk", "Four people on a stage, one presenting a small plant to another"),
    text: ["Aman Singhal and Viren Sood, IIT alumni and industry leaders, spoke to students on 22 and 23 October 2024. The talk was about the academic rigour of the IITs, the thinking they encourage and the careers they lead to, with experiences from the IIT network and strategies for competitive global industries."],
  },
  {
    // Date posted; the page gives no other.
    slug: "industrial-visit-network-bulls", date: "2024-11-14", topic: visits,
    title: "In the networking labs at Network Bulls",
    summary: "Hands-on time with industry-grade equipment in Gurugram.",
    photo: photo("network-bulls", "Students with an industrial visit banner in front of the university bus"),
    gallery: [photo("network-bulls-lab", "Students at computers beside racks of networking equipment"), photo("network-bulls-class", "Students in a classroom at Network Bulls")],
    text: ["Students visited Network Bulls in Gurugram, where they worked in advanced networking labs, saw industry-grade equipment and learnt how it is used in practice."],
  },
  {
    slug: "code-your-day-ai-v2", date: "2024-11-08", topic: talks,
    title: "Code Your Day: AI 2.0",
    summary: "Two senior consultants from Microsoft on AI, and on coding with it.",
    photo: photo("code-your-day", "Three men with a plaque and a potted plant, in front of the workshop’s title slide"),
    gallery: [photo("code-your-day-speakers", "Two speakers at the lectern"), photo("code-your-day-audience", "Students filling the seminar hall")],
    text: ["The Training and Placement Cell and the Code Club held this workshop on 8 November 2024, with the Department of Computer Science and Engineering. Mr. Hependra Rajawat and Mr. Vinod K, both Senior Consultants at Microsoft, talked with students and faculty about the latest in AI, its possible uses and hands-on coding."],
  },
  {
    // Announcement. Day from the poster.
    slug: "design-and-analysis-of-concrete-structures-using-indian-standard-provisions", date: "2024-10-03", topic: talks,
    title: "Concrete structures and the Indian standards",
    summary: "A guest lecture by Dr. Mehtab Alam, Professor Emeritus, NSUT, New Delhi.",
    photo: poster("concrete-poster", "Poster for the guest lecture on the design and analysis of concrete structures, with Dr. Mehtab Alam"),
    text: [
      "The Department of Civil Engineering announced this guest lecture for 3 October 2024, with the Institution’s Innovation Council. It was meant to give undergraduate and postgraduate students an insight into structural design under the Indian standards.",
      "Dr. Mehtab Alam, Professor Emeritus at NSUT, New Delhi, was the speaker. At Jamia Millia Islamia Prof. Alam was Head of Civil Engineering, Dean (Engineering), Chief Proctor and Advisor to the Vice Chancellor, and retired as Pro Vice Chancellor in 2022.",
    ],
  },
  {
    slug: "navigating-the-tech-industry-essential-skills-and-career-path", date: "2024-09-19", topic: talks,
    title: "Finding your way in the tech industry",
    summary: "Mr. Ravish Malik on the skills in demand, for BCA and MCA students.",
    photo: poster("tech-careers-poster", "Poster for the expert talk Navigating the Tech Industry, with Mr. Ravish Malik"),
    text: [
      "The Department of Computer Science and Engineering held an expert talk for BCA and MCA students on 19 September 2024, with Mr. Ravish Malik.",
      "The talk covered the technical and soft skills in demand, how new technologies will change job roles, and ways to grow in a career: networking, learning continuously and being open to change. Students asked about job opportunities and what employers expect.",
    ],
  },
  {
    slug: "basic-life-support-training-program", date: "2024-08-29", topic: community,
    title: "Mechanical engineers learn CPR",
    summary: "Basic life support training, with the National Reference Simulation Center.",
    photo: photo("life-support", "Students practising chest compressions on training mannequins"),
    gallery: [photo("life-support-class", "Students seated in a circle, watching a demonstration of basic life support")],
    text: ["The TORQUE Club and the National Reference Simulation Center (NRSC) at SGT University trained B.Tech. Mechanical Engineering students in basic life support on 29 August 2024. The students practised high-quality CPR, learnt how to respond to simulated medical emergencies, and tested their skills in real-time scenarios. In their feedback they asked for more such sessions."],
  },
  {
    slug: "sgt-university-forvia-hella-forge-signed-mou", date: "2024-09-05", topic: industry,
    title: "An automotive lab, promised by Forvia Hella",
    summary: "The MoU of 5 September 2024, for a lab funded through the company’s CSR programme.",
    photo: photo("forvia-mou-lab", "Visitors around the motorcycles and electric bikes in a mechanical engineering lab"),
    gallery: [photo("forvia-mou-memento", "Two men holding a memento in front of the screen announcing the MoU"), photo("forvia-mou-group", "The guests and hosts on the steps outside")],
    text: [
      "The Department of Mechanical Engineering signed a memorandum of understanding with the automotive technology supplier Forvia Hella on 5 September 2024. The company committed to setting up an automotive lab at the university, funded through its Corporate Social Responsibility programme.",
      "Dr. Naveen Gautam, Managing Director of Forvia Hella, said: “This collaboration represents a fusion of academic excellence and industrial innovation. Our investment in an advanced lab facility demonstrates our belief in the power of hands-on learning. We're not just signing an MOU; we're investing in the future of automotive engineering education in India.”",
    ],
  },
  {
    slug: "artificial-intelligence-in-medical-sciences", date: "2024-07-31", topic: talks,
    title: "What AI is changing in medicine",
    summary: "An online guest lecture by Dr. Deepak Garg, Vice Chancellor of SR University.",
    photo: poster("ai-medicine-poster", "Poster for the guest lecture Impact of Artificial Intelligence in Medical Sciences, with Dr. Deepak Garg"),
    text: ["The school held an online guest lecture on the impact of artificial intelligence in medical sciences on 31 July 2024. Dr. Deepak Garg, Vice Chancellor of SR University and Founder Director of leadingindia.ai, spoke about AI in planning treatment, discovering drugs and monitoring patients individually."],
  },
  {
    slug: "placement-and-internship-fair-avasar-2024", date: "2024-06-28", topic: industry,
    title: "AVASAR 2024, the placement and internship fair",
    summary: "More than 40 companies came, and over 65 students received offers.",
    photo: photo("avasar", "Students in white shirts waiting in the hall on the day of the fair"),
    gallery: [photo("avasar-guests", "Organisers and guests with a gift bag, in front of a wall of start-up slogans"), photo("avasar-gift", "A visitor receiving a gift from the organisers")],
    text: [
      "The Training and Placement Cell held the placement and internship fair AVASAR 2024 on 28 June 2024. More than 40 companies took part, technical and non-technical, and over 65 students received placement or internship offers. Industry specialists gave talks.",
      "Two new labs of the Training and Placement Cell opened the same day, to prepare students for the technical side of placement drives. Mr. Sharad M. Marathe, President and CEO of UTS (USA & India), Chairman of the AYUSH Ministry Task Force and Senior Industrial Advisor to AICTE, inaugurated them, gave the inaugural address and offered projects to students.",
    ],
  },
  {
    slug: "guest-lecture-on-sela-tunnel", date: "2024-05-23", topic: talks,
    title: "Building the Sela Tunnel",
    summary: "Lt. Col. Satyadev Singh on taking a hard construction project from thought to execution.",
    photo: photo("sela-tunnel", "Lt. Col. Satyadev Singh at the lectern, beside a slide on tunnel construction in Himalayan regions"),
    gallery: [photo("sela-tunnel-audience", "Students in the lecture room, seen from the back"), photo("sela-tunnel-gift", "The speaker receiving a small plant from the organisers")],
    text: ["The Civil Engineering department held a guest lecture on 23 May 2024: “Thought to Execution of Challenging Construction Projects: Sela Tunnel”. Lt. Col. Satyadev Singh took students through the life of the project, its engineering challenges, the techniques and technology used, and the teamwork and leadership that finished it."],
  },
  {
    // The page says "Monday (27th April 2024)"; 27 April 2024 was a Saturday.
    slug: "vc-cup-cricket-tournament-for-teaching-staff", date: "2024-04-27", topic: community,
    title: "The school’s teachers win the VC Cup",
    summary: "Engineering beat Dental in the final of the teaching staff’s cricket tournament.",
    photo: photo("vc-cup", "The winning team on the cricket ground, wearing medals and holding up the cup"),
    text: ["The school’s team won the VC Cup, SGT University’s cricket tournament for teaching staff, after weeks of matches. In the final, in April 2024, they beat the team of the dental school."],
  },
  {
    slug: "mou-between-xebia", date: "2024-05-16", topic: industry,
    title: "Data science, with Xebia",
    summary: "An MoU for the B.Tech. specialisation in Data Science.",
    photo: photo("xebia", "Six people in an office, two of them holding up the signed agreement"),
    text: ["The Department of Computer Science and Engineering signed an MoU with Xebia IT Architect India Private Limited on 16 May 2024, for the B.Tech. specialisation in Data Science. Students will work with industry experts on advanced analytics, machine learning and data science, with internships and industry projects."],
  },
  {
    slug: "analysis-design-of-high-rise-building", date: "2024-05-11", topic: talks,
    title: "Designing high-rise buildings in ETABS",
    summary: "An alumni talk for civil engineering students, with practical work in the software.",
    photo: photo("high-rise", "Students seated along both sides of a long table during the talk"),
    gallery: [photo("high-rise-group", "Students and speakers together after the talk"), photo("high-rise-memento", "The speaker receiving a memento")],
    text: ["The Department of Civil Engineering hosted an alumni talk on the analysis and design of high-rise buildings on 11 May 2024. Through discussion and hands-on work, students learnt how tall buildings are analysed and designed in ETABS software."],
  },
  {
    slug: "one-day-electric-vehicle-training-program", date: "2024-04-09", topic: community,
    title: "School students try electric vehicles",
    summary: "From battery management to powertrain design, and then a turn at the wheel.",
    photo: photo("news/ev-day", "A school student takes the wheel of an open electric car during the training day"),
    gallery: [photo("ev-talk", "A speaker beside a slide titled Introduction to Electric Vehicles"), photo("ev-group", "The school students and their hosts together after the session")],
    text: ["Students of M D Senior Secondary School, Mankrola, Gurugram, came for a day of training in electric vehicles on 9 April 2024. The Mechanical Engineering department ran it with the Atal Community Innovation Center (ACIC). They learnt about battery management and powertrain design, saw electric bikes and cars demonstrated, and finished with a visit to ACIC."],
  },
  {
    // Date posted; the page does not say when the hackathon took place.
    slug: "code-sangam-24", date: "2024-04-08", topic: fests,
    title: "Code Sangam ’24, a 36-hour hackathon",
    summary: "Student teams took on real-world problems, with ACIC and the Code Club.",
    photo: photo("home/code-sangam", "Winners of Code Sangam ’24 on the stage with their prize cheque"),
    gallery: [photo("code-sangam-group", "Participants and organisers filling the stage at Code Sangam ’24"), photo("code-sangam-winners", "A second team with its cheque and certificates")],
    text: ["Code Sangam ’24 ran for 36 hours. ACIC SGTU and the Code Club of the CSE department organised the hackathon, which asked students to look beyond conventional solutions and find new ideas for real-world problems. They took part in large numbers, and impressed the judges with their skill and knowledge."],
  },
  {
    slug: "innovation-at-amber-enterprises-india-limited", date: "2024-03-27", topic: visits,
    title: "How air conditioners are made, at Amber",
    summary: "Mechanical engineering students at Amber Enterprises in Jhajjar, Haryana.",
    photo: photo("amber", "Students and faculty in the lobby of Amber Enterprises"),
    gallery: [photo("amber-plant", "A guide explaining a wall of charts to the students"), photo("amber-line", "Students beside the production line")],
    text: ["B.Tech. Mechanical Engineering students visited Amber Enterprises India Limited in Jhajjar, Haryana, on 27 March 2024. The company makes air conditioners, refrigerators and home appliances, and has 27 manufacturing facilities across India. The students saw the manufacturing at first hand, and how what they learn about heating, ventilation and air conditioning is put to work."],
  },
  {
    slug: "tech-fest-pradarshan-3-1", date: "2024-03-28", topic: fests,
    title: "Pradarshan 3.0 in pictures",
    summary: "Projects from artificial intelligence and robotics to bridge-making, over two days.",
    photo: photo("pradarshan-3-gaming", "Students in headphones playing a mobile game in a computer lab"),
    gallery: [photo("pradarshan-3-winners", "Winners of Pradarshan 3.0 with their cheque"), photo("pradarshan-3-project", "A team presenting its project on a large screen"), photo("pradarshan-3-dance", "A dancer performing with a lamp balanced on his head")],
    text: ["The school’s tech fest, Pradarshan 3.0, took place on 28 and 29 March 2024. Students showed projects ranging from artificial intelligence and robotics to bridge-making, learnt new technical skills, and met faculty members, industry professionals and guests."],
  },
  {
    slug: "tech-fest-pradarshan-3-0", date: "2024-03-28", topic: fests,
    title: "Pradarshan 3.0: the programme",
    summary: "Byte Code, drones and robots, tech tales and gaming at E-Block.",
    photo: poster("pradarshan-3-poster", "Poster for the tech fest Pradarshan 3.0, 28 to 29 March 2024, with its programme"),
    text: [
      "The school announced two days of technology for 28 and 29 March 2024 at E-Block, with prizes and certificates to win. There would be mock placements, quizzes, panel discussions and student projects, and events including:",
      { ul: ["Byte Code Challenge", "Drone and robotics competition", "Tech Tales and Tech Talks", "Talent hunt", "PC and mobile gaming"] },
    ],
  },
  {
    slug: "1-week-faculty-development-program-on-emerging-innovative-trends-in-ai-blockchain", date: "2023-07-03", topic: talks,
    title: "A week on AI and blockchain, for teachers",
    summary: "Industry experts taught, and faculty from various fields took their seats.",
    photo: photo("ai-blockchain-fdp", "An instructor helping two participants at their computers"),
    gallery: [photo("ai-blockchain-fdp-talk", "A speaker addressing the participants in a computer lab"), photo("ai-blockchain-fdp-certificate", "Four men with a certificate, in front of the programme’s title slide")],
    text: ["The Department of Computer Science and Engineering held a one-week faculty development programme on emerging trends in artificial intelligence and blockchain, from 3 to 8 July 2023. Industry experts explained the technologies and the frameworks for putting them to use, to encourage faculty from various fields to take up research and application development."],
  },
  {
    slug: "a-site-visit-to-mrg-the-balcony", date: "2023-03-31", topic: visits,
    title: "Reading a building at MRG The Balcony",
    summary: "Drawings, reinforcement and MIVAN formwork at an affordable housing site in Gurugram.",
    photo: photo("mrg-balcony", "Students and faculty, most in hard hats, outside an unfinished apartment block"),
    text: [
      "The Department of Civil Engineering took students to MRG The Balcony, an affordable housing site in Sector 93, Gurugram, on 31 March 2023, with the Torque Club.",
      "The senior project manager explained why the IS codes and engineering drawings matter, and went through the reinforcement of foundations, columns, beams, slabs and staircases. Construction with MIVAN formwork and the materials used for finishing were also on the list.",
    ],
  },
  {
    slug: "fly-ash-bricks-manufacturing-site-visit", date: "2023-08-24", topic: visits,
    title: "Bricks from fly ash",
    summary: "How waste from thermal power plants becomes a building material.",
    photo: photo("fly-ash", "Students listening to a guide outdoors, with two tipper trucks behind them"),
    text: [
      "Civil engineering students visited a fly ash brick unit at Daurala Border, Haryana, on 24 August 2023. The bricks are made from industrial waste, chiefly fly ash from thermal power plants, mixed with limestone and gypsum. They are replacing fired clay bricks, and help to reduce the carbon footprint of building.",
      "The site supervisor showed the process from start to finish, including curing, and talked about supply and demand in Haryana and what makes it hard to replace the clay brick.",
    ],
  },
  {
    // Text: 21 February 2023. The index says 8 May 2022 and the page 30 May 2023.
    slug: "industrial-visits-at-civil-structure-designing-companies", date: "2023-02-21", topic: visits,
    title: "Building information modelling at SWECO India",
    summary: "What BIM software does on a construction project, from design to asset management.",
    photo: photo("sweco", "Students and faculty in an office corridor at SWECO India"),
    text: ["The Department of Civil Engineering took students to SWECO India Pvt. Ltd. in Sector 30, Gurugram, on 21 February 2023. They learnt the basics of BIM software: how geometric and data models support a project as it is built, and the asset through its life. The session ended with the role of BIM in managing construction."],
  },
  {
    // An announcement, posted 15 June 2023. Its poster carries a phone number, so it is not shown.
    slug: "open-house-at-the-faculty-of-engineering-technology-at-sgt-university", date: "2023-07-17", topic: community,
    title: "Open house 2023",
    summary: "A day to look round the school and ask about its B.Tech., M.Tech., BCA and MCA programmes.",
    text: ["The school announced an open house at E-Block for 17 July 2023, from 10 am. Visitors could find out about the B.Tech. and M.Tech. programmes in Computer Science, Civil Engineering and Mechanical Engineering, and about the BCA and MCA."],
  },
  {
    slug: "site-visit-to-terminal-3-igi-airport-new-delhi", date: "2023-04-22", topic: visits,
    title: "Under the surface at Terminal 3",
    summary: "Material tests, retaining walls and pavement layers at Delhi’s IGI Airport.",
    photo: photo("terminal-3", "Students and faculty in front of the Larsen & Toubro project office"),
    text: [
      "The Department of Civil Engineering visited the works at Terminal 3 of IGI Airport, New Delhi, on 22 April 2023, with the Torque Club.",
      "In the laboratory, engineers demonstrated tests on cement, concrete cubes and beams, and bitumen. On site, they explained the construction of slabs and beams, soil nailing, the use of geotextile, geomembrane and geocell in the retaining wall and how it is drained, and the layers of a flexible pavement, from subgrade to surface course.",
    ],
  },
];

export const news = dated("/engineering/news-and-events", stories);
