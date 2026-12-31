/**
 * The Dean and faculty of the School of Engineering & Technology. Read 31 Dec 2026 from
 * sgtuniversity.ac.in/engineering/about.html (who is listed, department, message from the Dean),
 * /engineering/meet-the-dean.html and each person's page, /engineering/professors/<official file name>.html.
 * Facts as published, shortened and with spelling corrected; people hidden in the site's HTML comments are left out.
 *
 * Numbers are the ones in each page's own table ("16+" is kept as 16). A figure is left out when the page gives
 * none, or gives a length of service in months or under a year. Only university email addresses are kept.
 * `slug` is the official file name, so a few keep an old title (mr-, ms-) or spelling (ms-kanika-mailk); only dr.arnab-mitra has lost its dot.
 */
import type { ImageMetadata } from "astro";
import deanPhoto from "@/media/engineering/dean.jpg";

export type DeptKey = "cse" | "ca" | "ece" | "mech" | "civil";
export type Member = {
  slug: string; name: string; role: string; dept: DeptKey; hod?: boolean; photo?: ImageMetadata;
  qualifications: string[]; experience?: number; publications?: number; conferences?: number; awards?: number;
  email?: string; bio: string[]; teaching: string[]; research?: string[];
  /** True when the person's own page says more than a name and a role. */
  profile: boolean;
};

/** Portraits by slug. The .png ones are published as small round cut-outs (206 px) with clear corners. */
const files = import.meta.glob<ImageMetadata>("../media/engineering/faculty/*.{jpg,png}", { eager: true, import: "default" });
const portraits: Record<string, ImageMetadata> = Object.fromEntries(Object.entries(files).map(([path, img]) => [path.split("/").pop()!.replace(/\.(jpg|png)$/, "").replaceAll(".", "-"), img]));

const people: Omit<Member, "photo">[] = [
  /* Computer Science & Engineering */
  {
    slug: "mr-vinod-kumar", name: "Dr. Vinod Kumar", role: "Assistant Professor & HOD", dept: "cse", hod: true, profile: true,
    qualifications: ["Ph.D.", "M.Tech.", "B.Tech."], experience: 14, publications: 10, conferences: 25, email: "vinod_feat@sgtuniversity.org",
    bio: [
      "Dr. Vinod Kumar heads the Department of Computer Science & Engineering, with over 14 years of teaching and two years in industry as a software engineer at Revitasoft Informatics Pvt. Ltd.",
      "Earlier posts were at St. Margaret Engineering College, Neemrana, as Assistant Professor and HOD, and at Dronacharya College of Engineering. Dr. Kumar’s research covers unmanned aerial vehicles, cloud computing, and network security and protocols.",
    ],
    teaching: ["Web development", "Data visualisation", "Computer networks"],
    research: ["Cloud computing", "Unmanned aerial vehicles", "Wireless sensor networks and protocols"],
  },
  {
    slug: "prof-susanta-kundu", name: "Dr. Susanta Kundu", role: "Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (Computer Science)", "M.Tech. (IISc Bangalore)"], experience: 35, publications: 16, conferences: 24, email: "susanta_soet@sgtuniversity.org",
    bio: [
      "Dr. Susanta Kundu has more than 35 years of professional experience: 12 years in satellite communications research as a scientist at ISRO, 21 years in the software industry, and the rest in academia. At ISRO the work covered high-speed TDMA systems, forward error correcting codes, digital audio broadcasting and a portable digital satellite receiver.",
      "In industry Dr. Kundu held engineering leadership posts at Hughes, Flextronics, Aricent and Altran, then joined the core faculty of the Indian Institute of Corporate Affairs, heading its centre for independent directors.",
      "A physics graduate of Presidency College, Kolkata, with a B.Tech. from the University of Calcutta, Dr. Kundu is a member of the university’s Internal Quality Assurance Cell, Controller of Records, and chairs its feedback committee and website editorial board.",
    ],
    teaching: ["Data science", "Data mining", "Data analytics", "AI, machine learning and deep learning", "Cyber forensics", "Web development", "Design thinking", "Computer organisation and architecture", "Cloud computing and virtualisation"],
    research: ["Satellite image modelling to predict land use and land cover", "Soil organic carbon estimation", "Weed transformations in agriculture", "Cryptographic algorithms", "Corporate governance and business ethics", "AI in business sustainability"],
  },
  {
    slug: "dr-pankaj-jain", name: "Dr. Pankaj Jain", role: "Associate Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D.", "M.Phil.", "MBA", "M.Com.", "UGC-NET"], experience: 17, publications: 12, conferences: 20, email: "pankaj.fet@sgtuniversity.org",
    bio: ["Dr. Pankaj Jain has more than 17 years of academic experience in government and private universities, and has guided more than 30 MBA students through major and minor projects. Dr. Jain holds an MBA from Maharshi Dayanand University and an M.Phil. from CDLU, Sirsa, and looks after examinations, alumni and first-year B.Tech. students at SGT University."],
    teaching: ["Finance and marketing"],
    research: ["Finance"],
  },
  {
    // The page's table still says "Pursuing Ph.D in CSE" though the name is published as Dr.; left out of the list.
    slug: "ms-satnam-kaur", name: "Dr. Satnam Kaur", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 13, publications: 10, conferences: 10, email: "satnam_feat@sgtuniversity.org",
    bio: ["Dr. Satnam Kaur has taught at several engineering colleges and has served as a batch coordinator and student mentor. Dr. Kaur’s research centres on digital image processing, IoT, MATLAB, networking, databases and computer graphics."],
    teaching: ["Blockchain", "Mobile computing"],
    research: ["Machine learning", "Artificial intelligence"],
  },
  {
    // The biography still says the Ph.D. is under way; the table and the title say it is complete.
    slug: "ms-staffy", name: "Dr. Staffy", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D.", "M.E. (Computer Science)", "B.Tech. (Computer Science)"], experience: 1, publications: 9, conferences: 5, email: "staffy_feat@sgtuniversity.org",
    bio: ["Dr. Staffy studied for a master’s in engineering at UIET, Panjab University, Chandigarh, and a B.Tech. in computer science at DAVIET, Jalandhar, and was previously an Assistant Professor at the Central University of Punjab, Bathinda."],
    teaching: ["Digital image processing", "Deep learning", "Database management systems", "Python"],
    research: ["Deep learning", "Machine learning", "Digital image processing"],
  },
  {
    // Published email is on sgtuniversity.in, which is not a university domain used elsewhere; left out.
    slug: "dr-medhavi-malik", name: "Dr. Medhavi Malik", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (Computer Science)", "M.Tech.", "B.Tech."], experience: 9.6, conferences: 10,
    bio: [
      "Dr. Medhavi Malik holds a Ph.D. in computer science, specialising in image processing, and an M.Tech. from Banasthali Vidyapith on vehicular ad hoc networks. Earlier posts were at Maharaja Surajmal Institute of Technology, New Delhi, Galgotias University and SRM IST’s NCR campus.",
      "Dr. Malik’s papers have appeared with IEEE, ACM, Springer and MDPI, alongside published patents in AI, computer vision, IoT-based healthcare and cloud technologies. Dr. Malik is a member of the ACM.",
    ],
    teaching: ["Artificial intelligence", "Computer networks", "Data structures and algorithms", "Cloud computing"],
    research: ["Security in IoT and networking", "AI and cloud computing"],
  },
  {
    // The page is headed "Professor"; the faculty list and the biography say Assistant Professor.
    slug: "mrs-ankita-sharma", name: "Ms. Ankita Sharma", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech.", "B.Tech."], experience: 2, publications: 2, conferences: 2, email: "ankita_feat@sgtuniversity.org",
    bio: ["Ms. Ankita Sharma is pursuing a Ph.D. in computer science at Sharda University, Greater Noida, after a B.Tech. at PDM College of Engineering and an M.Tech. at C-DAC, Noida. Ms. Sharma began teaching in 2018 as a visiting Assistant Professor."],
    teaching: ["Programming in Java", "Compiler design", "Object-oriented programming", "Software engineering"],
    research: ["AI and machine learning", "Biometric security"],
  },
  {
    slug: "mr-sandeep-singh", name: "Dr. Sandeep Singh", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (Computer Science & Engineering)", "M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 9, publications: 12, conferences: 6, email: "sandeep_feat@sgtuniversity.org",
    bio: ["Dr. Sandeep Singh completed a Ph.D. and an M.Tech. in computer science and engineering at Guru Nanak Dev University, Amritsar, and a B.Tech. at Amritsar College of Engineering and Technology. Dr. Singh has also been training and placement coordinator for the department."],
    teaching: ["Algorithm design and analysis", "Operating systems"],
    research: ["Machine learning", "Data science"],
  },
  {
    slug: "ms-charvi", name: "Ms. Charvi", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech."], experience: 3, publications: 5, conferences: 3, email: "charvi_feat@sgtuniversity.org",
    bio: ["Ms. Charvi is pursuing a Ph.D. at Jaypee University of Information Technology, Solan, after a master’s in mobile and pervasive computing in 2018. Ms. Charvi has taught at engineering colleges in Delhi NCR, guided 30 B.Tech. students in research, published five papers at IEEE conferences and written a book, “Software Engineering”."],
    teaching: ["Python programming", "Computer system security", "Computer fundamentals", "Software engineering", "HTML and CSS", "Java"],
    research: ["Cybersecurity", "IoT", "Machine learning"],
  },
  {
    slug: "ms-chhavi-sharma", name: "Ms. Chhavi Sharma", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 10, publications: 1, conferences: 5, email: "chhavi_feat@sgtuniversity.org",
    bio: ["Ms. Chhavi Sharma has spent 10 years in academia and is pursuing a Ph.D. in computer science and engineering, with a focus on artificial intelligence and machine learning."],
    teaching: ["Artificial intelligence", "Machine learning", "Deep learning", "Data analysis", "Object-oriented programming", "Data structures"],
    research: ["Computer vision"],
  },
  {
    slug: "mr-anand-sehgal", name: "Mr. Anand Sehgal", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (Cloud Computing, pursuing)", "M.Tech. (Software Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 16, publications: 1, conferences: 15, email: "anand_feat@sgtuniversity.org",
    bio: ["Mr. Anand Sehgal has more than 16 years of teaching experience, with a B.Tech. from MDU, Rohtak, and an M.Tech. from The NorthCap University. A certified Oracle 9iAS developer, Mr. Sehgal also holds a master’s level diploma in AWS cloud solution architecture and an NIIT diploma in databases and Windows application development."],
    teaching: ["DevOps", "Data science", ".NET development", "Cloud computing and databases"],
    research: ["Fog computing", "Cloud optimisation"],
  },
  {
    slug: "ms-kanika-mailk", name: "Ms. Kanika Malik", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Computer Science & Engineering)", "B.E. (Computer Science & Engineering)", "UGC-NET (Computer Science)"], experience: 5, conferences: 2, email: "kanika_feat@sgtuniversity.org",
    bio: ["Ms. Kanika Malik is pursuing a Ph.D. in computer science and engineering at Guru Jambheshwar University, Hisar, with a focus on security in IoT, AI and IoT networks. Earlier posts were at Ganga Institute of Technology & Management, Jhajjar, Delhi University and Kurukshetra University."],
    teaching: ["Artificial intelligence", "Operating systems", "Data structures and algorithms", "Software quality assurance", "Database management systems"],
    research: ["Security in IoT", "AI and cloud computing"],
  },
  {
    slug: "mrs-mamta-sharma", name: "Mrs. Mamta Sharma", role: "Assistant Professor", dept: "cse", profile: false,
    qualifications: [], email: "mamta1_feat@sgtuniversity.org", bio: [], teaching: [],
  },
  {
    slug: "mrs-shagun-goyal", name: "Mrs. Shagun Goyal", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["M.Tech. (Computer Science & Engineering)", "UGC-NET"], experience: 2.5, publications: 3, email: "shagun_feat@sgtuniversity.org",
    bio: ["Mrs. Shagun Goyal was a Senior Research Fellow at the Bhabha Atomic Research Centre, Mumbai, and later taught at St. Andrews Institute of Technology and Management. Mrs. Goyal holds an M.Tech. from Guru Jambheshwar University of Science & Technology, Hisar, and has qualified in UGC-NET, GATE and HTET."],
    teaching: ["Programming for problem solving", "Data structures and algorithms", "Theory of computation", "Compiler design", "Database management systems", "Data mining"],
    research: ["Data analytics"],
  },
  {
    slug: "dr-prashansa-taneja", name: "Mrs. Prashansa Taneja", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 5.2, publications: 14, conferences: 3, email: "prashansa_feat@sgtuniversity.org",
    bio: ["Mrs. Prashansa Taneja has more than five years of teaching experience in computer science and engineering and is pursuing a Ph.D. in the same subject, with expertise in machine learning and deep learning."],
    teaching: ["Artificial intelligence", "Machine learning", "Internet technologies and web design", "Computer networks", "Software engineering"],
    research: ["Deep learning", "Machine learning"],
  },
  {
    slug: "mrs-saumya-goyal", name: "Mrs. Saumya Goyal", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Computer Science & Engineering)", "UGC-NET"], experience: 9, publications: 6, conferences: 6, email: "saumya_feat@sgtuniversity.org",
    bio: ["Mrs. Saumya Goyal has more than nine years of academic experience. Mrs. Goyal took a B.Tech. and an M.Tech. in computer science and engineering at Kurukshetra University and is pursuing a Ph.D. at its University Institute of Engineering and Technology."],
    teaching: ["Theory of computation", "Data structures", "C and C++", "Compiler design", "Database management systems", "Python"],
    research: ["Artificial intelligence", "Machine learning", "Social networks"],
  },
  {
    slug: "ms-shewangi", name: "Ms. Shewangi", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Information Technology)", "B.Tech. (Computer Science & Engineering)"], experience: 3, publications: 4, conferences: 5, email: "shewangi_soet@sgtuniversity.org",
    bio: ["Ms. Shewangi is pursuing a Ph.D. in information technology at UIET, Panjab University, Chandigarh, with research on wireless communication and cognitive radio. Earlier teaching posts were at UIET and at St. Andrews Institute of Engineering and Technology, Gurugram."],
    teaching: ["Operating systems", "Computer networks", "Blockchain technology", "Database management systems"],
    research: ["Wireless communication", "Artificial intelligence"],
  },
  {
    slug: "shyam-ji-gupta", name: "Mr. Shyam Ji Gupta", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], experience: 14, publications: 5, conferences: 4, email: "shyam_soet@sgtuniversity.org",
    bio: [
      "Mr. Shyam Ji Gupta has more than 14 years of experience, including over 11 in higher education and over three in the corporate sector, with an M.Tech. from Swami Vivekanand Subharti University, Meerut, and a B.Tech. from Gautam Buddha Technical University.",
      "Mr. Gupta’s Scopus-indexed publications cover deep learning for medical image diagnosis, sports image classification, speech recognition, workforce analytics and wireless networks.",
    ],
    teaching: ["C and C++", "Data structures", "Design and analysis of algorithms", "Software engineering", "Theory of automata"],
    research: ["AI and machine learning", "Internet of Things"],
  },
  {
    // The page's teaching and research lists are word for word those of Ms. Juhi. Research here comes from the biography.
    slug: "ms-rashi-singh", name: "Ms. Rashi Singh", role: "Assistant Professor", dept: "cse", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech.", "B.Tech.", "UGC-NET"], experience: 10, publications: 16, conferences: 9, email: "rashi_soet@sgtuniversity.org",
    bio: ["Ms. Rashi Singh has over 10 years of academic and industry experience and is pursuing a Ph.D. at Maharshi Dayanand University, Rohtak. Current research looks at how artificial intelligence can raise awareness of cyber fraud and help prevent it. Ms. Singh has several patents in network security, AI frameworks and the smart grid, and has served as a programme coordinator."],
    teaching: ["Programming in C, C++, Java and Python", "Artificial intelligence and machine learning", "Database management systems", "Cloud computing", "Web development"],
    research: ["Cybersecurity", "Machine learning", "IoT", "Cloud computing", "Network security"],
  },

  /* Computer Applications */
  {
    slug: "mr-manpreet-singh-bajwa", name: "Mr. Manpreet Singh Bajwa", role: "Assistant Professor, HOD & Head, TPO (SOET)", dept: "ca", hod: true, profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Computer Science)", "B.Tech. (Computer Science & Engineering)"], experience: 9, publications: 25, conferences: 25, email: "manpreet_seat@sgtuniversity.org",
    bio: ["Mr. Manpreet Singh Bajwa heads the Department of Computer Applications. Mr. Bajwa took an M.Tech. at Amity University, Noida, and a B.Tech. at Jaipur National University, is pursuing a Ph.D. at Poornima University, Jaipur, and has more than 35 published patents. Mr. Bajwa is a professional member of the IEEE."],
    teaching: ["Data structures", "Design and analysis of algorithms"],
    research: ["Machine learning"],
  },
  {
    // 19 journal papers; the page counts 15 book chapters separately.
    slug: "dr-arnab-mitra", name: "Dr. Arnab Mitra", role: "Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (Engineering)", "M.Tech. (Computer Science & Engineering)", "B.E. (Information Technology)"], experience: 18, publications: 19, conferences: 21, email: "arnabmitra_soet@sgtuniversity.org",
    bio: [
      "Dr. Arnab Mitra earned a Ph.D. in engineering at Jadavpur University, with an Erasmus Mundus doctoral mobility fellowship at Gheorghe Asachi Technical University of Iași, Romania. Earlier posts were at Techno International New Town, SR University, SRM University-AP, Siksha ‘O’ Anusandhan, Adamas Institute of Technology and Guru Nanak Institute of Technology.",
      "Dr. Mitra’s research uses cellular automata as a framework for secure, decentralised and explainable intelligent systems, with applications in data security, eHealth, Industry 4.0 and 5.0, and social networks. Dr. Mitra has 19 journal papers, 15 book chapters and two patents, and serves on the editorial boards of several international journals.",
    ],
    teaching: ["Theoretical computer science", "Compiler design", "Cellular automata", "System programming", "Cyber security", "Database management systems", "Research methodology"],
    research: ["Cellular automata", "Theoretical computer science", "Data security", "eHealth", "Industry 4.0 and 5.0", "Social networks", "Distributed intelligence", "Decentralised decision-making", "Adaptive control", "Secure and explainable intelligent systems"],
  },
  {
    slug: "dr-megha-chhabra", name: "Dr. Megha Chhabra", role: "Associate Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D.", "M.Tech."], experience: 14, publications: 17, conferences: 5, email: "megha_feat@sgtuniversity.org",
    bio: ["Dr. Megha Chhabra has over 14 years of academic experience and a Ph.D. in image forensics, with expertise in image analysis, algorithm design, pattern recognition, computer vision and graph theory. Dr. Chhabra holds a patent, reviews for SCI and Scopus-indexed journals and IEEE conferences, and has coordinated Ph.D. and M.Tech. programmes at previous institutions."],
    teaching: ["Image forensics", "Algorithms", "Neural computing"],
    research: ["Image forensics", "Computer vision"],
  },
  {
    // The page's teaching and research lists are word for word those of Dr. Susanta Kundu, whose biography they match; left out here.
    slug: "dr-amit-asthana", name: "Dr. Amit Asthana", role: "Associate Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (Computer Science & Engineering)"], experience: 16, publications: 50, conferences: 35, email: "amitasthana_feat@sgtuniversity.org",
    bio: ["Dr. Amit Asthana works across AWS, Linux and SolarWinds network tools, and has handled projects in India and abroad. Dr. Asthana has published four books on data security and warehouses, and research papers in international journals."],
    teaching: [],
  },
  {
    slug: "dr-rydhm-beri", name: "Dr. Rydhm Beri", role: "Associate Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D.", "Postdoctoral research (pursuing)", "MCA", "M.A. (Education)"], experience: 10.5, publications: 25, conferences: 20, email: "rydhm_soet@sgtuniversity.org",
    bio: [
      "Dr. Rydhm Beri has over 10.5 years of experience in higher education, with expertise in artificial intelligence, the Internet of Things and data analytics. Dr. Beri has more than 25 journal articles, 10 published patents, three of them granted, and nine authored and edited books.",
      "Dr. Beri is Faculty Ambassador of the Innovation and Incubation Council and, for the past three years, has been faculty advisor to Google Developer Groups and Women Techmakers.",
    ],
    teaching: ["Programming", "Web development", "Mobile application development"],
    research: ["Machine learning", "Internet of Things"],
  },
  {
    slug: "dr-gomathy-m", name: "Dr. Gomathy M", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D.", "M.Phil.", "MCA"], experience: 21, publications: 10, conferences: 8, email: "gomathy_feat@sgtuniversity.org",
    bio: ["Dr. Gomathy M has 18 years of teaching experience and three years in the corporate sector, and has taught university rank holders. Dr. Gomathy has published in Scopus-indexed journals, is a published author and holds a patent."],
    teaching: ["Programming languages"],
    research: ["Cybercrime", "Malware analysis"],
  },
  {
    // The biography places Dr. Ashish in the Department of Mathematics; the faculty list has Computer Applications.
    slug: "dr-ashish", name: "Dr. Ashish", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (Mathematics)", "M.Sc. (Mathematics)", "B.Sc. (Mathematics)"], publications: 6, conferences: 11, email: "ashish1_sbas@sgtuniversity.org",
    bio: ["Dr. Ashish joined SGT University in July 2026, after a Ph.D. in mathematics at BITS Pilani in 2025 and a visiting post at FAME Institute, Gurugram. Dr. Ashish studied for a B.Sc. and an M.Sc. at the University of Delhi, and works on fractional differential equations: whether solutions exist, are unique and are stable."],
    teaching: ["Linear algebra", "Real analysis", "Complex analysis", "Ordinary and partial differential equations"],
    research: ["Fractional calculus"],
  },
  {
    slug: "ms-soman-shakari", name: "Ms. Soman Shakari", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (Computer Science, pursuing)", "MCA", "BCA"], experience: 1.5, publications: 1, conferences: 2, email: "soman_feat@sgtuniversity.org",
    bio: ["Ms. Soman Shakari is pursuing a Ph.D. in computer science at Noida International University and worked for a year and a half as a data analyst at RexGalaxy. Ms. Shakari and Dr. Sandeep Mathur have filed a patent application for an IoT sensor-based system that generates electricity from solar and wind energy."],
    teaching: ["Programming languages", "Data structures and algorithms", "Relational databases"],
    research: ["Generative AI", "Data science"],
  },
  {
    slug: "ms-shweta-prakash", name: "Ms. Shweta Prakash", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["M.Tech. (Information Technology)", "MCA", "B.Sc. (Mathematics, Hons.)"], experience: 18, publications: 2, conferences: 7, email: "shweta.prakash_feat@sgtuniversity.org",
    bio: [
      "Ms. Shweta Prakash is an academic and IT trainer who has worked with EduBridge Learning, as subject matter expert in Java full stack development and Training Excellence Manager, and with iNurture Education at Gujarat University, ICFAI Academy, CDAC and NIIT.",
      "Ms. Prakash holds certifications in data science with Python, Microsoft Azure cloud computing and clean coding.",
    ],
    teaching: ["Java full stack development", "Python", "C and C++", "Web programming with Angular", "Database management systems"],
    research: ["AI in education", "Educational technology platforms"],
  },
  {
    slug: "ms-palak-kalsi", name: "Ms. Palak Kalsi", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (pursuing)", "MCA", "BCA", "UGC-NET"], experience: 3.8, publications: 1, email: "palak_feat@sgtuniversity.org",
    bio: ["Ms. Palak Kalsi is pursuing a Ph.D. in computer science at NITTTR, Chandigarh. Ms. Kalsi has written on reinforcement learning, meta learning and deep learning for data analysis, and researches intelligent agents and large language models."],
    teaching: ["Deep learning", "Machine learning", "Neural networks"],
    research: ["Intelligent chatbots", "Large language models", "Machine learning techniques", "Natural language processing"],
  },
  {
    slug: "mr-sourav-pindal", name: "Mr. Sourav Pindal", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA", "BCA"], experience: 3, publications: 13, conferences: 16, email: "sourav.pindal_feat@sgtuniversity.org",
    bio: [
      "Mr. Sourav Pindal holds an MCA from Kurukshetra University and a BCA from Government College Chhachhrauli, Yamunanagar. Publications include a paper on data mining in education, presented at ICCESD-2024, and book chapters on 6G security, autonomous driving, sentiment analysis and weather forecasting.",
      "Current research covers vehicle emission monitoring with IoT and machine learning, blockchain in supply chains, and lightweight cryptography for IoT devices.",
    ],
    teaching: ["C and C++", "Web design", "Operating systems", "Data structures"],
    research: ["Artificial intelligence and machine learning"],
  },
  {
    slug: "juhi", name: "Ms. Juhi", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA", "BCA"], conferences: 5, email: "juhi_soet@sgtuniversity.org",
    bio: ["Ms. Juhi took a BCA and an MCA at Maharshi Dayanand University, Rohtak, coming second in the whole university in the MCA. Ms. Juhi has worked as a front-end developer at IBM SkillsBuild and completed a cyber security internship at CDAC, Noida."],
    teaching: ["Programming in C, C++, Java and Python", "Artificial intelligence and machine learning", "Database management systems", "Cloud computing", "Web development"],
    research: ["Machine learning and data analytics for predictive modelling", "AI in education and healthcare", "Web-based intelligent systems"],
  },
  {
    slug: "ms-sanchita-tiwari", name: "Ms. Sanchita Tiwari", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA", "BCA"], experience: 3, conferences: 5, email: "sanchita_soet@sgtuniversity.org",
    bio: ["Ms. Sanchita Tiwari has three years of experience, two in school teaching and one in the IT industry, with a focus on artificial intelligence, machine learning and data analytics. Ms. Tiwari aims to make complex ideas accessible and enjoyable."],
    teaching: ["Artificial intelligence", "Data analytics", "Natural language processing", "Web development"],
    research: ["Data analytics"],
  },
  {
    slug: "bhushan", name: "Mr. Bhushan", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (pursuing)", "MCA", "BCA"], experience: 4.2, publications: 2, conferences: 2, email: "bhushan_soet@sgtuniversity.org",
    bio: ["Mr. Bhushan worked in the IT industry for over two years before turning to teaching, and is pursuing a Ph.D. at Jaypee Institute of Information Technology, Noida. The research applies artificial intelligence and machine learning to brain stroke: predicting it early, diagnosing it accurately and assessing risk."],
    teaching: ["Operating systems", "Software quality assurance", "Database management systems", "Computer networks", "Java", "C and C++"],
    research: ["Blockchain technology", "AI and machine learning", "Cybersecurity"],
  },
  {
    slug: "mr-madhav-dua", name: "Mr. Madhav Dua", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA", "BCA"], experience: 3, publications: 2, conferences: 12, email: "madhav_soet@sgtuniversity.org",
    bio: ["Mr. Madhav Dua holds a BCA from Maharshi Dayanand University, Rohtak, and an MCA from Chandigarh Group of Colleges, Landran, and previously taught at CGC University, where the role included placement coordination. Publications are a paper on data mining, presented at ICCESD-2024, and a book chapter, “Industry 4.0 versus 5.0”."],
    teaching: ["IoT", "Computer graphics", "Computer networks", "Data structures"],
    research: ["Artificial intelligence", "Machine learning"],
  },
  {
    slug: "mr-prateek-chhikara", name: "Mr. Prateek Chhikara", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA", "BCA"],
    bio: ["Mr. Prateek Chhikara holds a BCA from Bharati Vidyapeeth and an MCA from BIT Mesra, Ranchi. As a lecturer at Quantum University, Roorkee, Mr. Chhikara trained more than 500 students in data structures and algorithms."],
    teaching: ["Programming", "Data structures", "Algorithms", "Machine learning"],
    research: ["Machine learning", "Large language models"],
  },
  {
    slug: "md-aqub-rashid", name: "Mr. Md Aqub Rashid", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (pursuing)", "MCA"], experience: 6, conferences: 10, email: "aquib_soet@sgtuniversity.org",
    bio: ["Mr. Md Aqub Rashid has more than six years of experience in technical training, development and data science, with large corporate clients as well as university students. The teaching aims to make students job-ready and confident in interviews."],
    teaching: ["Machine learning", "Data science", "Artificial intelligence", "Generative AI", "Natural language processing"],
    research: ["Data science", "Cloud computing"],
  },
  {
    // The page has no biography; this sentence only restates its table.
    slug: "nikhil-kumar-gupta", name: "Mr. Nikhil Kumar Gupta", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["MCA"], experience: 1, email: "nikhil_soet@sgtuniversity.org",
    bio: ["Mr. Nikhil Kumar Gupta holds an MCA and teaches programming, data structures and machine learning in the Department of Computer Applications."],
    teaching: ["C and C++", "Data structures and algorithms", "Java", "Python", "Android applications", "Machine learning and data science", "Prompt engineering"],
    research: ["Machine learning", "Large language models", "IoT"],
  },
  {
    slug: "dr-tanvi", name: "Dr. Tanvi Rustagi", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (K.R. Mangalam University, Gurugram, 2025)", "M.Tech. (MDU, Rohtak, 2010)", "B.Tech. (Apeejay College of Engineering, Sohna, 2006)"], experience: 20,
    bio: [
      "Dr. Tanvi Rustagi has taught computer science and engineering for more than 20 years, since August 2006, and has guided nine M.Tech. dissertations. Dr. Rustagi has coordinated the Centre of Excellence and the IPR Cell, and was project in-charge for SIH 2025.",
      "Published work covers cardiac disease prediction, forecasting with LSTM networks and AI-driven security, in journals such as Discover Artificial Intelligence and Frontiers in Health Informatics. Dr. Rustagi wrote the book “Cloud Computing – Concept & Essential” and holds two granted Indian design patents, for a portable oxygen concentrator and a device that detects anomalies in IoT networks.",
    ],
    teaching: ["Cloud computing", "Machine learning", "Deep learning", "Internet of Things", "Computer networks"],
    research: ["Machine learning", "Deep learning", "Healthcare analytics", "Recommendation systems"],
  },
  {
    slug: "pinkal", name: "Pinkal", role: "Assistant Professor", dept: "ca", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Computer Science & Engineering)", "B.Tech. (Computer Science & Engineering)"], conferences: 2, email: "pinkal_soet@sgtuniversity.org",
    bio: ["Pinkal took a B.Tech. and an M.Tech., with a gold medal, at Deenbandhu Chhotu Ram University of Science and Technology, and is pursuing a Ph.D. there. Pinkal has 13 months of corporate experience and eight months in teaching."],
    teaching: ["Machine learning", "Computer networks", "Database management systems", "Operating systems"],
    research: ["Machine learning", "Social networks"],
  },

  /* Electronics and Communication Engineering */
  {
    slug: "dr-seema", name: "Dr. Seema", role: "Associate Professor & HOD", dept: "ece", hod: true, profile: true,
    qualifications: ["Ph.D.", "M.Tech.", "B.Tech."], experience: 12, publications: 46, conferences: 71, email: "seema_soet@sgtuniversity.org",
    bio: [
      "Dr. Seema heads the Department of Electronics and Communication Engineering, and was previously a Faculty Fellow at IIT Delhi and a Research Fellow at NIT Kurukshetra. Dr. Seema took an M.Tech. at Banasthali Vidyapith and a B.Tech. at Kurukshetra University.",
      "Dr. Seema’s research focuses on VLSI design, tunnel field-effect transistors and machine learning applications, and includes multiple international patents. One Ph.D. and nine M.Tech. students have completed degrees under Dr. Seema’s guidance, and five more Ph.D.s are under way.",
    ],
    teaching: ["VLSI design", "VHDL", "Verilog HDL", "Nanoelectronics", "Digital electronics", "Analogue electronics", "Communication systems", "Quantum electronics"],
    research: ["Microelectronics", "Low-power VLSI design", "Hardware description languages", "Semiconductor devices", "Quantum technologies"],
  },
  {
    slug: "dr-s-p-singh", name: "Dr. S P Singh", role: "Professor", dept: "ece", profile: true,
    qualifications: ["Ph.D.", "M.E.", "MBA"], experience: 40, publications: 141, conferences: 100,
    bio: [
      "Dr. S P Singh has more than 40 years of experience in teaching, research and the development of radar and electronic systems. A gold medallist in the M.E., Dr. Singh earned both the M.E. and the Ph.D. at Osmania University, Hyderabad, and held senior posts at Mahatma Gandhi Institute of Technology, including in-charge principal.",
      "Dr. Singh has completed eight R&D and AICTE-funded projects and leads a DRDO-funded project worth ₹21 lakh. The work includes MIMO radar signal design, phased-array antenna modelling and reducing radar error, with one patent and 141 research papers. Dr. Singh has guided four Ph.D. scholars and supervises two more.",
    ],
    teaching: ["Radar systems", "Control systems", "Digital signal processing", "Microwave engineering", "Analogue and digital communications", "Microprocessors and microcontrollers", "Electronic devices and circuits", "Coding theory and techniques"],
    research: ["Signal and image processing", "Antenna design", "Speech signal processing"],
  },
  {
    // Table and biography disagree (12 or 17 years; 3 or 5 papers). The table's figures are used.
    slug: "mrs-neha-sharma", name: "Dr. Neha Sharma", role: "Assistant Professor", dept: "ece", profile: true,
    qualifications: ["Ph.D. (thesis submitted)"], experience: 12, publications: 3, conferences: 17, email: "neha1_soet@sgtuniversity.org",
    bio: ["Dr. Neha Sharma specialises in biomedical signal processing, using traditional and deep learning methods. The research covers brain–computer interfaces, EEG signals and AI in healthcare, and has led to three authored books, one edited book, two book chapters and four published patents."],
    teaching: ["Basic electrical and electronics engineering", "Analogue and digital electronics", "Data communication", "Optical communication", "Wireless communication", "Signals and systems"],
    research: ["Signal processing", "Biomedical signals", "EEG signal processing", "Deep learning", "Machine learning"],
  },
  {
    slug: "dr-payal-jangra", name: "Dr. Payal Jangra", role: "Assistant Professor", dept: "ece", profile: true,
    qualifications: ["Ph.D. (thesis submitted)", "M.Tech. (Electronics and Communication Engineering, VLSI Design)", "B.Tech. (Electronics and Communication Engineering)"], publications: 11, conferences: 10, email: "payal_soet@sgtuniversity.org",
    bio: [
      "Dr. Payal Jangra studied at Deenbandhu Chhotu Ram University of Science and Technology, Murthal: a B.Tech. in 2015, an M.Tech. in VLSI design in 2017, and a Ph.D. thesis, now submitted, on “Spintronics Based In-Memory Computation”.",
      "The research designs spintronic memory devices, and the energy-efficient logic and in-memory computing circuits that use them.",
    ],
    teaching: ["VLSI design", "Digital electronics", "Analogue electronics", "Electronic devices and circuits", "Embedded systems", "Hardware description languages (Verilog)"],
    research: ["Spintronic devices and memories", "In-memory computing", "MRAM technologies", "Energy-efficient computing architectures", "Nanoelectronics and emerging devices"],
  },
  {
    slug: "dr-amandeep-kaur", name: "Dr. Amandeep Kaur", role: "Assistant Professor", dept: "ece", profile: true,
    qualifications: ["Ph.D. (Electronics and Communication Engineering)"], experience: 2.4, conferences: 6, email: "amandeep_soet@sgtuniversity.org",
    bio: [
      "Dr. Amandeep Kaur earned a Ph.D. at Thapar Institute of Engineering and Technology, Patiala, on fractional-order filtering of ECG signals, and later taught there as a lecturer. Dr. Kaur was a Junior and Senior Research Fellow on projects sponsored by SERB, Department of Science and Technology, and an IP analyst at Clarivate Analytics.",
      "The research covers ECG signal processing, R-peak detection, arrhythmia classification and machine learning for biomedical signals.",
    ],
    teaching: ["Digital electronics", "Digital signal processing", "Python", "Machine learning"],
    research: ["Signal processing", "ECG signal processing", "Machine learning"],
  },
  {
    slug: "malini-soman", name: "Ms. Malini Soman", role: "Assistant Professor", dept: "ece", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (Wireless Sensor Networks and Applications)", "B.Tech."], experience: 19, publications: 12, conferences: 30, email: "malini_soet@sgtuniversity.org",
    bio: ["Ms. Malini Soman has over 19 years of teaching experience and three years in industry, and joined SGT University in 2016 after 13 years with Mahatma Gandhi University, Kottayam. Ms. Soman holds an M.Tech. from Amrita Vishwa Vidyapeetham and is pursuing a Ph.D. at SGT University on antennas for wireless applications."],
    teaching: ["Communication systems", "Wireless applications", "Microwave engineering", "Antennas", "Digital electronics"],
    research: ["Wireless body area networks", "Antennas for wireless applications"],
  },

  /* Civil Engineering */
  {
    slug: "dr-neeraj-saini", name: "Dr. Neeraj Saini", role: "Assistant Professor, HOD & Assistant Director (Ph.D. Programme)", dept: "civil", hod: true, profile: true,
    qualifications: ["Ph.D.", "Postdoctoral Fellow"], experience: 8, publications: 16, conferences: 17, awards: 1, email: "drneeraj.fet@sgtuniversity.org",
    bio: [
      "Dr. Neeraj Saini heads the Department of Civil Engineering. After a doctorate at IIT Roorkee, Dr. Saini was a postdoctoral fellow at Mahidol University, Bangkok, from November 2016 to October 2017. The earlier degrees are from Banaras Hindu University (2012) and Kurukshetra University (2010).",
      "Dr. Saini has three published patents and a book chapter, has reviewed for a Taylor & Francis biofuel journal, and is a life member of the Indian Association of Nuclear Chemists and Allied Scientists.",
    ],
    teaching: ["Environmental engineering"],
    research: ["Catalysis and chemosensors"],
  },
  {
    slug: "mr-kaushal-sharma", name: "Mr. Kaushal Sharma", role: "Assistant Professor & Additional Dean (DSW)", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Civil Engineering, pursuing)", "B.Tech. (Civil Engineering)"], experience: 10.5, publications: 10, conferences: 25, email: "kaushal@sgtuniversity.org",
    bio: ["Mr. Kaushal Sharma’s research centres on concrete technology and carbon footprint, with a further interest in structural dynamics. Mr. Sharma took both degrees at Maharshi Dayanand University, is pursuing a Ph.D., and helps run extracurricular activities across the university with the office of students’ welfare."],
    teaching: ["Strength of materials", "Surveying", "Concrete technology", "Design of steel structures", "Estimation and costing"],
    research: ["Structural dynamics", "Concrete technology"],
  },
  {
    slug: "dr-shobhit-maheshwari", name: "Dr. Shobhit Maheshwari", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Water Resources Engineering)", "M.Tech. (Environmental Engineering)", "B.Tech. (Civil Engineering)"], experience: 3.8, publications: 11, conferences: 10, email: "shobhit_soet@sgtuniversity.org",
    bio: [
      "Dr. Shobhit Maheshwari joined SGT University in May 2023 from RIMT University, Punjab. The Ph.D., at IIT Ropar, dealt with discharge indices and modelling how rivers carry sediment; the M.Tech. is from NIT Kurukshetra.",
      "Dr. Maheshwari has published in the Journal of Hydrology, the International Journal of River Basin Management and the ISH Journal of Hydraulic Engineering, and coordinates student research events including Anveshan, Shodh Shikhar and Synergy.",
    ],
    teaching: ["Environmental engineering", "Water resources engineering", "Solid waste management", "Advanced remote sensing", "Fluid mechanics", "Open channel flow", "Stochastic hydrology"],
    research: ["Flood-driven sediment transport modelling", "Hydrological and statistical modelling", "Climate change impact assessment", "Land use and land cover analysis", "Solid waste management"],
  },
  {
    slug: "dr-kiran-devi", name: "Dr. Kiran Devi", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Structural Engineering)", "M.Tech.", "B.Tech."], experience: 6, publications: 40, conferences: 30, awards: 2, email: "kiran_soat@sgtuniversity.org",
    bio: ["Dr. Kiran Devi took a Ph.D. (2021) and an M.Tech. (2013) at the National Institute of Technology, Kurukshetra, with an MHRD scholarship during the Ph.D. Dr. Devi researches the use of waste materials in cement composites and the design of structures, has published four books, and is on the editorial board of JBMS."],
    teaching: ["Design of concrete structures", "Design of steel structures", "Concrete technology", "Structural analysis", "Earthquake engineering"],
    research: ["Waste in cement composites", "Novel construction materials", "Design and analysis of structures"],
  },
  {
    // Published as 6 years 9 months.
    slug: "dr-akshay-sharma", name: "Dr. Akshay Sharma", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Civil Engineering)", "M.E. (Structural Engineering)", "B.Tech. (Civil Engineering)"], experience: 6.75, publications: 6, conferences: 2, email: "akshay_soet@sgtuniversity.org",
    bio: ["Dr. Akshay Sharma completed a Ph.D. in civil engineering at Thapar Institute of Engineering and Technology, Patiala. The research looks at how structural materials behave in fire and at eco-friendly construction composites."],
    teaching: ["Concrete technology", "Surveying", "Costing and estimation", "Concrete structures"],
    research: ["Structural engineering", "Structural materials", "Sustainable solutions for construction problems"],
  },
  {
    slug: "dr-shailesh-kumar-yadav", name: "Dr. Shailesh Kumar Yadav", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (IIT Patna)", "M.Tech. (IIT Guwahati)", "B.Tech. (Civil Engineering)"], publications: 12, conferences: 14, email: "shailesh_soet@sgtuniversity.org",
    bio: [
      "Dr. Shailesh Kumar Yadav works in geotechnical and geo-environmental engineering, on sustainable ways to improve ground and reuse waste. The doctoral research tested how biochar changes the engineering and environmental behaviour of soil.",
      "Dr. Yadav has published in Scientific Reports and the Journal of Materials in Civil Engineering, received an ISSMGE Foundation Award and travel support from SERB and CSIR, and was president of the IGS students’ chapter at IIT Patna. Dr. Yadav was a teaching assistant for seven years at IIT Guwahati and IIT Patna.",
    ],
    teaching: ["Soil mechanics", "Unsaturated soil mechanics", "Ground improvement techniques", "Geo-environmental engineering", "Rock mechanics", "Foundation engineering"],
    research: ["Geotechnical and geo-environmental engineering", "Ground improvement", "Biochar-amended soil", "Soil water retention", "Waste disposal and utilisation", "Hydrocarbon seepage", "Expansive and non-expansive soil", "Clay mineralogy", "Soil shrinkage and desiccation", "Landfill cover and liner systems"],
  },
  {
    slug: "aniruddha-khatua", name: "Aniruddha Khatua", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Feature Extraction and Emission Modelling)", "M.Tech. (Remote Sensing and GIS)", "B.Tech. (Civil Engineering)"], experience: 6.2, publications: 3, conferences: 5, email: "aniruddha_soet@sgtuniversity.org",
    bio: ["Aniruddha Khatua completed a Ph.D. at IIT Kharagpur in remote sensing, computer vision and urban transport emissions. The work covers mapping buildings and land use, analysing traffic video and modelling vehicle emissions, using drones, geospatial data and deep learning."],
    teaching: ["Remote sensing and GIS", "Machine learning", "Computer vision", "AR and VR", "Surveying", "Drones (UAVs)", "Transportation"],
    research: ["Transportation engineering", "Digital image processing", "Machine learning and deep learning applications"],
  },
  {
    slug: "vishal-kumar-poddar", name: "Mr. Vishal Kumar Poddar", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["M.Tech. (Structural & Construction Engineering)", "B.Tech. (Civil Engineering)"], experience: 12, publications: 2, conferences: 2, email: "vishal_soet@sgtuniversity.org",
    bio: ["Mr. Vishal Kumar Poddar holds an M.Tech. from the National Institute of Technology, Jalandhar, and brings over 12 years of teaching experience at Lovely Professional University. Academic interests include self-compacting concrete, limestone calcined clay, concrete durability and eco-friendly composites made with supplementary cementitious materials."],
    teaching: ["Concrete technology", "Construction materials", "Costing and estimation", "Concrete structures"],
    research: ["Structural engineering", "Structural materials", "Sustainable solutions for construction problems"],
  },
  {
    // The table lists the Ph.D. as held; the biography says the thesis has been submitted.
    slug: "vineet-jain", name: "Mr. Vineet Jain", role: "Assistant Professor", dept: "civil", profile: true,
    qualifications: ["Ph.D. (Civil Engineering, thesis submitted)", "M.Tech. (Transportation Engineering)", "B.E. (Civil Engineering)"], experience: 7.5, publications: 7, conferences: 5, email: "vineet_soet@sgtuniversity.org",
    bio: [
      "Mr. Vineet Jain has submitted a Ph.D. thesis at SVNIT, Surat, on traffic operations, road safety and data-driven modelling, and holds an M.Tech. from MANIT, Bhopal (2014). Mr. Jain previously taught at Bundelkhand Institute of Technology, Jhansi.",
      "International travel grants from the ANRF and the CSIR supported presentations at the Transportation Research Board annual meeting in Washington, D.C., and the Road Safety and Simulation conference in Naples, Italy.",
    ],
    teaching: ["Highway engineering", "Traffic engineering and management", "Transport economics"],
    research: ["Traffic safety", "Driving behaviour", "Drone (UAV) data analysis", "Artificial intelligence in civil engineering"],
  },

  /* Mechanical Engineering */
  {
    slug: "prof-dinesh-deshwal", name: "Prof. Dinesh Deshwal", role: "HOD, Mechanical Engineering", dept: "mech", hod: true, profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering, 2025)", "M.Tech. (Mechanical Engineering, 2014)", "B.Tech. (Mechanical Engineering, 2011)"], experience: 11.5, publications: 16, conferences: 34, email: "dinesh_soet@sgtuniversity.org",
    bio: ["Prof. Dinesh Deshwal has over 11.5 years of teaching experience and encourages students to learn through self-study, cases and their own ideas. Both the Ph.D. (2025) and the M.Tech., in mechanism and manipulator design, are from Deenbandhu Chhotu Ram University of Science and Technology, Murthal. Away from work, Prof. Deshwal enjoys travelling, cricket and basketball."],
    teaching: ["Theory of machines", "Mechanical vibrations", "Mechanism and manipulator design", "Robotics", "Electric vehicles"],
    research: ["Soft contact dynamics in robotics", "Nanotube-based mass sensors", "Electric vehicles"],
  },
  {
    // The Dean, listed on the site as a Professor of this department. See `dean` below.
    // The table says one publication and the biography says numerous, so the count is left out.
    slug: "dr-vivek-srivastava", name: "Dr. Vivek Srivastava", role: "Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering, MNNIT Allahabad)"], experience: 20, conferences: 45, email: "dean.feat@sgtuniversity.org",
    bio: [
      "Dr. Vivek Srivastava is Dean of the School of Engineering & Technology and Forvia-Hella Chair Professor at SGT University, and a Fellow of the Institution of Engineers (India). Dr. Srivastava has over two decades of experience across industry, higher education and research, and has an Indian patent for a two-wheeler seating system.",
    ],
    teaching: ["CAD and additive manufacturing"],
    research: ["Design", "Composites", "3D printing", "Self-healing materials"],
  },
  {
    slug: "dr-sandeep-bansal", name: "Dr. Sandeep Bansal", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering)", "M.Tech. (Mechanical Engineering)", "B.Tech. (Mechanical Engineering)"], experience: 19, publications: 38, conferences: 6, email: "sandeep_soet@sgtuniversity.org",
    bio: ["Dr. Sandeep Bansal has more than 11 years of industry experience and eight years of teaching. Dr. Bansal’s research on microwave processing of materials, cladding, surface engineering and cavitation erosion has appeared in SCI and Scopus-indexed journals, for which Dr. Bansal also reviews."],
    teaching: ["Materials engineering", "Thermodynamics", "Heat and mass transfer", "Engineering drawing", "Strength of materials", "Non-conventional manufacturing processes", "Elements of mechanical engineering", "Manufacturing processes"],
    research: ["Microwave materials processing", "Composites", "Surface engineering", "Vibratory cavitation erosion"],
  },
  {
    slug: "dr-mayank-choubey", name: "Dr. Mayank Choubey", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering, 2019)", "M.Tech. (Stress and Vibration Analysis, 2010)", "B.E. (Mechanical Engineering, 2007)", "GATE"], experience: 7, publications: 15, conferences: 23, email: "mayank_soet@sgtuniversity.org",
    bio: ["Dr. Mayank Choubey took a Ph.D. at NIT Rourkela and an M.Tech. at MANIT, Bhopal, and has held a senior research fellowship from DRDO. Expertise includes stress and vibration analysis, finite element modelling, and micro and vibration-assisted machining. Dr. Choubey is a member of the International Association of Engineers."],
    teaching: ["MOS", "Machine design", "Vibration", "BME", "Engineering mechanics", "Fluid mechanics"],
    research: ["Finite element analysis of structures and machining processes", "Hybrid machining and micro-EDM", "Vibration-assisted EDM and micro-EDM"],
  },
  {
    slug: "ms-monika-deshwal", name: "Ms. Monika Deshwal", role: "Assistant Professor & Additional Dean, Students Welfare", dept: "mech", profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering, pursuing)", "M.Tech. (Mechanical Engineering, 2014)", "B.Tech. (Mechanical Engineering, 2011)"], experience: 9.4, publications: 6, conferences: 25, email: "monika.nain@sgtuniversity.org",
    bio: [
      "Ms. Monika Deshwal is pursuing a Ph.D. at Deenbandhu Chhotu Ram University of Science and Technology, Murthal, where the M.Tech. in CAD/CAM was also completed. Research interests centre on hybrid composites and nanomaterials, and on quality practices in robotics and mechatronics.",
      "Ms. Deshwal is also chief coordinator for event planning, and organises extracurricular activities and events across the university.",
    ],
    teaching: ["Material science", "Power plant engineering", "Fluid power systems", "Engineering graphics and design", "Robotics", "Electric vehicles"],
    research: ["Material science", "Hybrid composites", "Robotics", "Electric vehicles", "Sensors and actuators"],
  },
  {
    slug: "mr-asad-habeeb", name: "Mr. Asad Habeeb", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (DCRUST, Murthal, pursuing)", "M.Tech. (Industrial Production and Management)", "B.Tech. (Mechanical Engineering, ZHCET, AMU)"], experience: 14, publications: 2, conferences: 7, email: "asad_fet@sgtuniversity.org",
    bio: ["Mr. Asad Habeeb studied at Aligarh Muslim University, winning the department’s gold medal in the M.Tech., and was a Sir Syed Global Scholar in 2013–14. Mr. Habeeb specialises in supply chain management and the automation of manufacturing, and works with the university’s Internal Quality Assurance Cell."],
    teaching: ["Solid and fluid mechanics", "Industrial automation and robotics", "Manufacturing science and production engineering", "Design software (AutoCAD, SolidWorks)", "Simulation software (MATLAB, ARENA, GPSS)", "Research methodology", "University administration", "University accreditation"],
    research: ["Supply chain management of perishable products", "IoT"],
  },
  {
    slug: "mr-pushpinder-kumar", name: "Dr. Pushpinder Kumar", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (Mechanical Engineering)", "M.E. (Machine Design)", "B.Tech. (Mechanical Engineering)"], experience: 15, publications: 7, conferences: 4, email: "pushpinder_soet@sgtuniversity.org",
    bio: ["Dr. Pushpinder Kumar earned a Ph.D. at Thapar Institute of Engineering and Technology on laminates made by large strain extrusion machining, and an M.E. at Punjab Engineering College, Chandigarh. From 2014 to 2018 Dr. Kumar taught at Dire Dawa University, Ethiopia, under a UNDP project."],
    teaching: ["Tribology", "Computer-aided design", "Fracture and fatigue", "Engineering drawing", "Manufacturing science", "Robotics"],
    research: ["Composite materials (PMC, MMC)", "Severe plastic deformation", "Large strain extrusion machining"],
  },
  {
    // The page names its awards rather than counting them; they are in the biography.
    slug: "dr-chayan-das", name: "Dr. Chayan Das", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D."], experience: 9, publications: 30, conferences: 15, email: "chayan_soet@sgtuniversity.org",
    bio: [
      "Dr. Chayan Das has over nine years of research experience, more than three of them postdoctoral, and taught for four years as guest faculty at Jadavpur University, Kolkata. The Ph.D. there, part of a DAE-BRNS project, studied how the wettability of a surface affects condensation.",
      "At Lehigh University, USA, Dr. Das developed lightweight alloys by 3D printing and a model for laser additive manufacturing; at IIT Gandhinagar, worked on condensing surfaces and fouling in heat exchangers; and at BITS Pilani, on natural refrigeration suited to India’s climate in an Indo-Norwegian project.",
      "Dr. Das is a University Gold Medallist with four conference best paper awards: two from ISHMT and one each from NITR and IEEE.",
    ],
    teaching: ["Heat transfer", "Thermodynamics", "Air conditioning and refrigeration", "Battery management systems"],
    research: ["Surface wettability", "Phase change heat transfer", "Natural refrigeration", "Desalination"],
  },
  {
    // The page says the Ph.D. (Mumbai University) is still being pursued though the name is published as Dr.; left out.
    slug: "dr-deepika-singh-singraur", name: "Dr. Deepika Singh Singraur", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["M.E. (Design Engineering)", "Bachelor’s (Mechanical Engineering)", "GATE"], experience: 15, publications: 10, conferences: 5, email: "deepika_soet@sgtuniversity.org",
    bio: ["Dr. Deepika Singh Singraur completed a master’s in design engineering at BITS Pilani in 2011 and a bachelor’s in mechanical engineering at Shri Govindram Seksaria Institute of Technology, Indore, in 2006. Research focuses on injection moulding, advanced manufacturing and computational fluid dynamics."],
    teaching: ["Manufacturing processes", "Strength of materials", "Fluid mechanics", "Engineering mechanics", "Theory of machines", "3D printing", "Advanced manufacturing"],
    research: ["Manufacturing processes", "3D printing", "Materials technology", "Computational fluid dynamics", "Rapid manufacturing"],
  },
  {
    // Headed "Mr." on the page, "Dr." in the faculty list and the biography.
    slug: "mr-ashish-kaushik", name: "Dr. Ashish Kaushik", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["M.Tech."], publications: 18, conferences: 10, email: "ashish_soet@sgtuniversity.org",
    bio: [
      "Dr. Ashish Kaushik, a University Gold Medallist, uses machine learning and artificial neural networks to optimise 3D printing. The doctoral research, funded by an AICTE Doctoral Fellowship, was on 3D-printed occlusal splints for dental care.",
      "Dr. Kaushik has around 18 journal papers, three book chapters and a patent, and is an Associate Editor of the Journal of Applied Biomaterials & Functional Materials.",
    ],
    teaching: ["3D printing", "Total quality management", "Six Sigma and lean manufacturing"],
    research: ["Additive manufacturing", "3D scanning", "Biomaterials and data acquisition"],
  },
  {
    slug: "mr-sunny-misra", name: "Mr. Sunny Misra", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["M.Tech.", "GATE (Mechanical Engineering)"], experience: 2, email: "sunny_soet@sgtuniversity.org",
    bio: ["Mr. Sunny Misra completed a master’s degree at Deenbandhu Chhotu Ram University of Science and Technology, Murthal, on hybrid composite materials, and has two years of teaching experience."],
    teaching: ["Engineering mechanics", "Strength of materials", "Fluid mechanics", "Kinematics of machines"],
    research: ["Hybrid composite materials"],
  },
  {
    slug: "mr-shivendra-singh", name: "Mr. Shivendra Singh", role: "Assistant Professor", dept: "mech", profile: true,
    qualifications: ["Ph.D. (pursuing)", "M.Tech. (CAD/CAM)", "B.Tech. (Mechanical Engineering)"], experience: 10, publications: 2, conferences: 6, email: "shivendra_soet@sgtuniversity.org",
    bio: ["Mr. Shivendra Singh is pursuing a Ph.D. at Delhi Technological University after postgraduate study at VIT University, Vellore. Two years in industry were spent on fuel systems for the LCA Tejas aircraft at DRDO-ADA, Bengaluru. Mr. Singh works on airfoil optimisation and on computational fluid dynamics for heat exchangers, turbine blades and drones."],
    teaching: ["Thermodynamics", "CAD/CAM", "Heat transfer", "Strength of materials"],
    research: ["Computational fluid dynamics", "Optimisation", "Airfoils", "Machine learning"],
  },
];

export const team: Member[] = people.map((p) => ({ ...p, photo: p.slug === "dr-vivek-srivastava" ? deanPhoto : portraits[p.slug] }));

/**
 * The Dean: /engineering/meet-the-dean.html, with the table on /engineering/professors/dr-vivek-srivastava.html.
 * `message` is "Message From Our Dean" on /engineering/about.html, whole and word for word.
 */
export const dean = {
  slug: "dr-vivek-srivastava",
  name: "Dr. Vivek Srivastava",
  role: "Dean, School of Engineering & Technology",
  photo: deanPhoto,
  qualifications: ["Ph.D. (Mechanical Engineering, MNNIT Allahabad)"],
  experience: 20,
  conferences: 45,
  email: "dean.feat@sgtuniversity.org",
  honours: ["Forvia-Hella Chair Professor, SGT University", "Fellow of the Institution of Engineers (India)", "Indian patent for a two-wheeler seating system"],
  message: [
    "Education is transformation—it ignites potential, shapes dreams, and prepares individuals to create a better world. At the School of Engineering and Technology, we don’t just educate; we inspire, empower, and uplift. With a legacy of nurturing minds and values, we have an environment where knowledge blends with life-changing skills and unshakable ethics. Our commitment to excellence drives us to craft experiences that spark curiosity, ignite creativity, and build resilience. As Guided by Mahatma Gandhi's wise words, “Be the change you wish to see in the world,” we strive to create a future where education empowers generations to thrive.",
  ],
  bio: [
    "Dr. Vivek Srivastava is Dean of the School of Engineering & Technology, with over two decades of experience across industry, higher education, research and innovation management. Dr. Srivastava is also the Forvia-Hella Chair Professor at SGT University and a Fellow of the Institution of Engineers (India).",
    "Dr. Srivastava has been instrumental in securing major CSR grants from Forvia-Hella and Mankind Pharma, which set up advanced laboratories for students, faculty and industry partners. Under Dr. Srivastava’s leadership the university has built industry collaborations and centres of excellence in electric vehicles, hydrogen technologies, additive manufacturing, AI-driven design and advanced instrumentation.",
    "Research interests span additive manufacturing, sustainable and composite materials, AI and machine learning in mechanical engineering, hydrogen energy systems and product design, with multiple patents and design registrations. Dr. Srivastava also works on curriculum, accreditation and NEP 2020, and mentors start-ups.",
  ],
  teaching: ["CAD and additive manufacturing"],
  research: ["Design", "Composites", "3D printing", "Self-healing materials"],
};
