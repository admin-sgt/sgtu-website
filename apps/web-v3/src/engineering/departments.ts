/**
 * The five department pages of the School of Engineering & Technology.
 * From sgtuniversity.ac.in/engineering/departments/, read 31 Dec 2026: facts as published, shortened
 * and with spelling corrected. Each photograph is the one the department shows for that item.
 */
import type { ImageMetadata } from "astro";
import robotics from "@/media/engineering/robotics-lab.jpg";
import evLab from "@/media/engineering-ev-lab.jpg";
import grinding from "@/media/engineering/workshop-grinding.jpg";
import engineLab from "@/media/engineering/engine-lab.jpg";
import cncLathe from "@/media/engineering/cnc-lathe.jpg";
import electrolyser from "@/media/engineering/research/electrolyser-poster.jpg";
import hydrogen from "@/media/engineering/research/hydrogen-generation.jpg";
import cloudLab from "@/media/engineering/cloud-lab.jpg";
import iosLab from "@/media/engineering/ios-lab.jpg";
import fullStack from "@/media/engineering/full-stack-lab.jpg";
import vlsi from "@/media/engineering/vlsi-lab.jpg";
import surveying from "@/media/engineering/surveying.jpg";
import concrete from "@/media/engineering/concrete-lab.jpg";
import ultratech from "@/media/engineering/ultratech-centre.jpg";
import msme from "@/media/engineering/research/msme-hackathon.jpg";
import excellence from "@/media/engineering/research/research-excellence.jpg";
import wireless from "@/media/engineering/research/wireless-charging.jpg";

export type Photo = { src: ImageMetadata; alt: string };
export type DeptPage = {
  key: "cse" | "ca" | "ece" | "mech" | "civil";
  /** The official page's file name, without .html. */ slug: string;
  name: string; lede: string; about: string[]; vision?: string; mission?: string[];
  hero: Photo;
  /** Published figures only. */ facts: { value: string; label: string }[];
  labs: { name: string; text?: string; photo?: Photo }[];
  research: string[];
  achievements: { title: string; text: string; date?: string; photo?: Photo }[];
  /** Companies the department says it works with. */ partners?: string[];
  /** Employers the page shows as its top recruiters. */ recruiters?: string[];
  /** Roles the page names, or jobs and employers of the alumni it lists. */ careers?: string[];
  gallery: Photo[];
  docs?: { label: string; href: string }[];
  /** The faculty profile's slug. */ head?: { name: string; slug: string };
  /** Industry advisory board. */ board?: { name: string; role: string }[];
};

const files = import.meta.glob<{ default: ImageMetadata }>("../media/engineering/departments/*/*.jpg", { eager: true });
const pic = (path: string, alt: string): Photo => {
  const f = files[`../media/engineering/departments/${path}.jpg`];
  if (!f) throw new Error(`Department photo missing: ${path}`);
  return { src: f.default, alt };
};

/** departments/mechanical-engineering.html */
const mech: DeptPage = {
  key: "mech", slug: "mechanical-engineering", name: "Mechanical Engineering",
  lede: "Robotics, electric vehicles and digital manufacturing, learned in the labs and with the companies that build them.",
  about: [
    "The department teaches undergraduate, postgraduate and doctoral programmes. The B.Tech. has specialisations in Robotics, Electric Vehicles and Digital Manufacturing, and brings programming and AI techniques into the course.",
    "Students learn in laboratories and simulation centres, and through work with companies such as FORVIA HELLA, Mankind, Electric One and CST Envirotech.",
    "The M.Tech. covers green energy, the design and fabrication of advanced materials, finite element analysis, vibration and condition monitoring, and computer integrated manufacturing systems. Ph.D. scholars work in thermal engineering, design, manufacturing, green energy and robotics.",
  ],
  vision: "To be a leading centre of excellence in mechanical engineering education, research and innovation, shaping globally competent engineers who drive sustainable and technological advancements.",
  mission: ["To impart industry-aligned education, foster interdisciplinary research, and nurture innovation through experiential learning, cutting-edge technology, and strong industry-academic collaborations."],
  // Panoramic: 1800 × 516.
  hero: pic("mech/kart-drive", "Two students in blazers drive an orange open vehicle along a campus road"),
  facts: [
    { value: "3", label: "B.Tech. specialisations" },
    // The two grants are from the school's news pages on each centre, as on the home page.
    { value: "₹2 crore", label: "CSR grant for the LEADS Centre, with FORVIA HELLA" },
    { value: "₹35 lakh", label: "CSR grant for the Green Hydrogen Lab, with Mankind Pharma" },
  ],
  labs: [
    { name: "Robotics Lab", photo: { src: robotics, alt: "Three students program an ABB industrial robot arm" } },
    { name: "SMC Lab", photo: pic("mech/smc-lab", "A student connects hoses on an SMC Lab training rig") },
    { name: "Electric Vehicles Lab", photo: { src: evLab, alt: "Two students assemble an orange electric kart on the workshop floor" } },
    { name: "Workshop Technology Lab", photo: { src: grinding, alt: "A student in safety glasses works a surface grinder as sparks fly" } },
    { name: "Internal Combustion Engine Lab", photo: { src: engineLab, alt: "A student in safety glasses turns the crank of an engine model" } },
    { name: "Automation in Manufacturing Lab", photo: { src: cncLathe, alt: "Two students set up a computer-controlled lathe" } },
    { name: "Advanced Graphics Design Lab", photo: pic("mech/graphics-lab", "A student works on a 3D model of a machine part on a computer") },
    { name: "Centre for Sustainable Innovation and Collaboration", photo: pic("mech/environmental-chamber", "Two students use the control panel of a Weiss Technik environmental chamber") },
  ],
  research: ["Robotics", "Green energy", "Thermal engineering", "Design", "Manufacturing", "Design and fabrication of advanced materials", "Finite element analysis", "Vibration and condition monitoring", "Computer integrated manufacturing systems"],
  achievements: [
    { title: "Hydrogen Generation", text: "First place in natural resources and sustainability, for a project by Dr. Pushpinder Kumar, Mr. Asad Habeeb and students Lavish Lakra, Reetesh and Tanish Choudhary.", photo: { src: hydrogen, alt: "Students receive a trophy on stage at a valedictory ceremony, with faculty beside them" } },
    { title: "Wireless Charging Station", date: "2024", text: "First place in future tech and innovation at Synergy 2024, for a project by Prof. Dinesh Deshwal and students Nikhil Kumar, Vishal and Ayush Kumar Jha.", photo: { src: wireless, alt: "The team with certificates and a trophy on the Synergy 2024 stage" } },
    { title: "Robo War, Chandigarh University", text: "First place in the Robo War competition at the university’s tech event.", photo: pic("mech/robo-war", "A group holds a trophy together on a stage at night") },
    { title: "Shodh Shikhar, Vigyan Parv 2025", date: "28–29 March 2025", text: "A ₹10,000 cash prize at the international conference on research, innovation and science communication.", photo: pic("mech/shodh-shikhar", "Students and faculty with a trophy and a prize cheque for ₹10,000") },
    // The page gives the prize money; the cheque in the photograph reads "3rd Prize".
    { title: "Design hackathon, Sharda University", date: "March 2025", text: "A ₹10,000 cash prize.", photo: pic("mech/design-hackathon", "Students and faculty with a Design Express Hackathon prize cheque for ₹10,000") },
    { title: "Anveshan 2024", date: "2024", text: "Second place for Reetesh, Tanish Bansal, Lavish Lakra and Tanishq, at Galgotias University.", photo: pic("mech/anveshan-2024", "Five people hold up two gold Anveshan plaques") },
    { title: "Robowar, Roborace and Robo Soccer", text: "At Maharishi University of Information Technology, Lucknow, Yash Yadav came first in Robowar and second in Roborace, and Deepanshu came second in Robo Soccer.", photo: pic("mech/botfiesta", "The winners hold a large champions’ board on an outdoor stage") },
    { title: "Hydrogen electrolyser poster", text: "First place for the poster “Fabrication of Electrolyser for Hydrogen Production”, at Rukmini Devi Institute, New Delhi.", photo: { src: electrolyser, alt: "People holding certificates at a poster presentation competition" } },
    { title: "Anveshan 2023, North Region", date: "2023", text: "Third place for Tanish, Rohit and Ayush, B.Tech. Mechanical Engineering.", photo: pic("mech/anveshan-2023", "A large group of prize winners with trophies in a lecture hall") },
    { title: "Mechatronics Cup", text: "First place and a ₹10,000 cash prize for B.Tech. students Karamjeet and Ashwini, in the competition organised by SMC Corporation." },
    { title: "Game of Drones", text: "First place for B.Tech. students Kumar Gaurav and Mohit Gusain, in the event organised by DTU, New Delhi." },
    { title: "SIEP E-Bike Challenge, Pune", text: "The Future Award, for a team of B.Tech. Mechanical Engineering students." },
  ],
  partners: ["FORVIA HELLA", "Mankind", "Electric One Mobility", "CST Envirotech"],
  recruiters: ["Maruti Suzuki", "Amber", "AVL", "ICICI Bank", "Honda", "Hero"],
  // Graduates whose employer differs between this page and the placement page are left out.
  careers: ["Associate Manager, Honda Cars India", "Senior Engineer, Ramboll India", "Engineer, Engineers India Ltd.", "Junior Research Engineer, Raphe mPhibr", "Marelli India", "Ernst & Young", "Medtronic India", "Hitachi Air Conditioning India", "Info Edge India", "Beumer Group", "Solberg Manufacturing", "Ministry of Labour and Employment"],
  gallery: [
    pic("mech/robot-cell", "Two students operate an ABB robot arm in the robotics lab"),
    pic("mech/motorcycle-workshop", "Four people work on a motorcycle raised on a workshop stand"),
  ],
  head: { name: "Prof. Dinesh Deshwal", slug: "prof-dinesh-deshwal" },
  board: [
    { name: "Dr. Jagjit Singh", role: "CEO, CST Envirotech" },
    { name: "Mr. Amit Das", role: "Founder and CEO, Electric One Mobility Pvt. Ltd." },
    { name: "Mr. K. D. Singh", role: "Managing Director, Aircon Engineers Pvt. Ltd." },
    { name: "Mr. Vikash Deshwal", role: "DGM Service and Logistic Purchase, Tata Motors, Lucknow" },
    { name: "Mr. Sachin Gupta", role: "CEO, Amber Enterprises India Limited, Gurgaon" },
    { name: "Mr. Aparajay Sharma", role: "Chief of Assembly, Indo-Russian Rifles Pvt. Ltd." },
  ],
};

/** departments/computer-science.html. The page publishes no figures and no captions for its event
 *  photographs: the names of the events are taken from the picture files. */
const cse: DeptPage = {
  key: "cse", slug: "computer-science", name: "Computer Science & Engineering",
  lede: "Artificial intelligence, cyber security, cloud and full stack development, from the B.Tech. to the Ph.D.",
  about: [
    "The department teaches undergraduate, postgraduate and doctoral programmes in areas such as artificial intelligence and machine learning, data science, cyber security, cloud computing, full stack development, DevOps, AR and VR, and generative AI.",
    "Outside class there are student clubs, coding competitions, technical events and research across disciplines. Internships, industrial training and live projects give students practice in industry, with certification programmes run alongside technology companies.",
    "Students who want to study further get guidance for competitive examinations, a place on research projects and mentoring from the faculty.",
  ],
  vision: "To be recognised globally through outstanding education and research that produces qualified engineers who are ready to cater to ever-changing industrial and social demands.",
  mission: [
    "To create an environment conducive to quality teaching and learning, interdisciplinary research, and innovation.",
    "To establish an academic system facilitating real learning in Computer Science & Engineering.",
    "To prepare graduates to be leaders in the profession.",
    "To inculcate universal human values, professional ethics, and a lifelong learning attitude.",
    "To empower learners to devise their own path of education, acquiring multiple specialisations and skills.",
  ],
  hero: pic("cse/apple-lab", "Students at a row of iMacs in the university’s Apple Lab"),
  facts: [],
  labs: [
    { name: "Cloud Computing Lab", photo: { src: cloudLab, alt: "Students at workstations in the Cloud Computing Lab" } },
    { name: "Cyber Security Lab", photo: pic("cse/cyber-security-lab", "Students at computers in blue booths while a teacher looks on") },
    { name: "Data Science Lab", photo: pic("cse/data-science-lab", "A row of students working at desktop computers") },
    { name: "iOS Lab", photo: { src: iosLab, alt: "Students working at a long bench of iMacs" } },
    { name: "Java Lab", photo: pic("cse/java-lab", "Students coding side by side at a long desk") },
    { name: "Machine Learning Lab", photo: pic("cse/machine-learning-lab", "Students at a row of computers along a wall") },
  ],
  research: ["Artificial intelligence and machine learning", "Generative AI", "Data science", "Cyber security", "Cloud computing", "Full stack development", "DevOps", "Blockchain", "AR and VR"],
  achievements: [],
  recruiters: ["Accenture", "Adobe", "Egencia", "Air India", "Airtel", "Amazon", "American Express", "Cognizant", "Deloitte", "Infosys", "Publicis Sapient", "TCS", "Zomato"],
  careers: ["Software Developer", "Data Scientist", "Cyber Security Analyst", "Cloud Engineer"],
  gallery: [
    pic("cse/code-club", "Members of the Code Club in matching black T-shirts"),
    pic("cse/ideathon", "Students present an idea to a table of judges at an ideathon"),
    pic("cse/ideathon-winners", "Winners of the ideathon hold their certificates, with faculty beside them"),
    pic("cse/pradarshan-5", "A full hall at the Pradarshan 5.0 techfest"),
    pic("cse/mock-placement", "Students sit in a circle for a mock placement session"),
    pic("cse/idea-to-patent", "Students with laptops around a table in the Atal Community Innovation Centre"),
    pic("cse/trash-to-tech", "Two students pot a plant at the Trash to Tech event"),
    pic("cse/engineers-day", "Prize winners at the Engineers’ Day celebration"),
  ],
  head: { name: "Prof. Vinod Kumar", slug: "mr-vinod-kumar" },
  board: [
    { name: "Mr. Adeen Shukla", role: "CTO, Metafic" },
    { name: "Mr. Sagar Pandit", role: "CEO, Qualwebs" },
    { name: "Mr. Tarun Singhal", role: "Senior Vice President, Engineering, Hughes Systique" },
    { name: "Mr. Vikas Agarwal", role: "CEO, Piana IT Solutions" },
  ],
};

/** departments/computer-applications.html. It has no vision and mission, and names no students. */
const ca: DeptPage = {
  key: "ca", slug: "computer-applications", name: "Computer Applications",
  lede: "BCA, MCA and Ph.D. programmes in the software people use, and the data and logic beneath it.",
  about: [
    "The BCA (Honours / Honours with Research) has specialisations in AI and Machine Learning, Cloud Computing, Cyber Security, Data Science, and Full Stack Web Development. The MCA has AI and Machine Learning, Cyber Security, and Data Science. There is also a Ph.D. in Computer Applications.",
    "Theory is paired with lab work, live projects and work with industry, including internships, certifications and expert sessions.",
    "Students are encouraged to publish, patent, and take part in conferences, hackathons and projects across disciplines. Mentoring, communication and career preparation run through the course.",
  ],
  hero: pic("ca/computer-lab", "Students at rows of computers in a glass-walled lab during a class"),
  facts: [
    { value: "5", label: "BCA specialisations" },
    { value: "3", label: "MCA specialisations" },
    { value: "₹15 lakh", label: "grant won at MSME Idea Hackathon 5.0" },
  ],
  labs: [
    { name: "Cloud Computing Lab", photo: pic("ca/cloud-lab", "Three students at computers in the Cloud Computing Lab") },
    { name: "Cyber Security Lab", photo: pic("ca/cyber-security-lab", "Students at a long row of computers in the Cyber Security Lab") },
    { name: "Data Science Lab", photo: pic("ca/data-science-lab", "Students working at computers in a bright, white lab") },
    { name: "Full Stack Web Development Lab", photo: { src: fullStack, alt: "Students in the Full Stack Web Development Lab" } },
  ],
  research: ["Artificial intelligence", "Data science", "Cloud computing", "Cyber security"],
  achievements: [
    { title: "₹15 lakh grant for an AI-based solution", text: "Secured at MSME Idea Hackathon 5.0.", photo: { src: msme, alt: "Two people with a trophy and certificates beside three others on stage" } },
    { title: "Research Excellence Award", text: "For research, innovation and patent contributions, along with second prize at Synergy.", photo: { src: excellence, alt: "A Research Excellence Award cheque being presented on stage" } },
    { title: "A pitch at NITI Aayog", text: "Selection as an ACIC Community Innovator Fellow, with a start-up pitch presented at NITI Aayog.", photo: pic("ca/niti-aayog", "A young woman speaks into a microphone at a conference table") },
    { title: "First prize, Internal Hackathon", text: "For a team of students.", photo: pic("ca/internal-hackathon", "The winning team receives a trophy in a lecture hall") },
    { title: "₹20,000 start-up grant", text: "For a start-up making organic fertiliser from vermicompost, after a pitch presentation.", photo: pic("ca/startup-grant", "Two young women hold a plaque and a certificate on stage") },
    { title: "Internship in Dubai", text: "An international internship opportunity, for global exposure and professional experience.", photo: pic("ca/dubai-internship", "Four people with a certificate at the American University in the Emirates") },
    { title: "Gold medal", text: "Awarded for exceptional academic excellence.", photo: pic("ca/convocation", "A graduate in a mortarboard receives an award at the 12th Convocation") },
    { title: "Table tennis", text: "First place at an inter-university annual fest.", photo: pic("ca/table-tennis", "The table tennis winner is given a medal on stage at GD Goenka University") },
    { title: "Inter-Faculty Football Tournament", text: "Winners of the tournament.", photo: pic("ca/football", "A football team in red with their medals and trophy") },
    { title: "Table tennis, Genesis 2026", date: "2026", text: "First place in the girls’ singles and doubles." },
    { title: "SGFI Basketball Championship", text: "First place in the competition." },
  ],
  recruiters: ["Accenture", "Adobe", "Egencia", "Air India", "Airtel", "Amazon", "American Express", "Cognizant", "Deloitte", "Infosys", "Publicis Sapient", "TCS", "Zomato"],
  careers: ["Maruti Suzuki", "NIIT Limited", "Ubiquiti Inc.", "Evren Global Solutions", "Big Pluto Technologies", "Zopper Solvy Tech Solutions", "Kcloud Technologies", "Attentions AI", "Aw Infra Sec", "Further study at the National Forensic Sciences University", "Further study at the University of Greenwich, London"],
  gallery: [pic("ca/automation-talk", "A young man speaks into a microphone at an industry interaction on automation")],
  head: { name: "Mr. Manpreet Singh Bajwa", slug: "mr-manpreet-singh-bajwa" },
  // The page shows the same board as Computer Science & Engineering.
  board: cse.board,
};

/** departments/electronics-and-communications.html. It lists no events or awards. */
const ece: DeptPage = {
  key: "ece", slug: "electronics-and-communications", name: "Electronics & Communication Engineering",
  lede: "Chips, embedded systems and communications, from first circuits to a VLSI design lab of its own.",
  about: [
    "The department teaches B.Tech. and M.Tech. programmes with several specialisations, and a Ph.D. The foundation is electronics, communication systems, VLSI, embedded systems and signal processing, with work on 5G, IoT, AI-driven networking and semiconductor technologies.",
    "There are in-house summer training programmes and customised programmes for extended learning. Students take part in workshops and seminars organised under IEEE, IIRS and NITTTR, and the department has carried out sponsored research funded by various agencies.",
  ],
  vision: "To be recognised globally through outstanding education and research that produces qualified engineers who are ready to cater to ever-changing industrial and social demands.",
  mission: [
    "To create an environment conducive to quality teaching and learning, interdisciplinary research, and innovation.",
    "To establish an academic system facilitating real learning in Electronics and Communication Engineering.",
    "To prepare graduates to be leaders in the profession.",
    "To inculcate universal human values, professional ethics, and a lifelong learning attitude.",
    "To empower learners to devise their own education path, acquiring multiple specialisations and skills.",
  ],
  hero: pic("ece/student-at-laptop", "A student smiles beside a laptop showing a circuit layout, with classmates behind"),
  // From the school's news page on the lab, as on the home page.
  facts: [{ value: "November 2025", label: "VLSI Design Lab opened, under Chips to Startup, Government of India" }],
  labs: [
    { name: "VLSI Design Lab", photo: { src: vlsi, alt: "Students working on a chip layout in the VLSI Design Lab" } },
    { name: "IoT and Embedded Systems Lab", photo: pic("ece/iot-lab", "Students at a row of computers in the IoT and Embedded Systems Lab") },
    { name: "Measurement & Instrumentation Lab", photo: pic("ece/instrumentation-lab", "A teacher helps students take readings from a wired instrument panel") },
    { name: "Communication Systems Lab", photo: pic("ece/communication-lab", "Students and a teacher around small dish antennas and test equipment") },
    { name: "Digital Electronics Lab", photo: pic("ece/digital-lab", "Two students wire up a circuit trainer") },
  ],
  research: ["VLSI", "Embedded systems", "Communication systems", "Signal processing", "5G", "IoT", "AI-driven networking", "Semiconductor technologies"],
  achievements: [],
  recruiters: ["Microchip", "Siemens", "DMRC", "Bharat Electronics", "DRDO", "ISRO"],
  careers: ["Sub Divisional Officer, Haryana Vidyut Prasaran Nigam", "Embedded System Engineer, Maruti Suzuki India", "Software Engineer, Concentrix India", "Customer Engineer, HPE India", "Honeywell UOP", "HCLTech", "Vodafone Idea"],
  gallery: [
    pic("ece/circuit-test", "Two students test a small circuit connected to a laptop"),
    pic("ece/open-instrument", "Two students look inside an opened electronic instrument"),
    pic("ece/students", "Seven students of the department with books and laptops, outdoors"),
  ],
  head: { name: "Dr. Seema", slug: "dr-seema" },
  // The page gives no employers for the board.
  board: [{ name: "Dr. Priti Gupta", role: "Senior Design Engineer" }, { name: "Mr. Abhishek Sharma", role: "Senior Lead Engineer" }, { name: "Mr. Rajat Kumar", role: "CEO" }],
};

/** departments/civil-engineering.html. It has no vision, mission, alumni or events. Its founding year (2010)
 *  is left out: the school's home page gives 2015. */
const civil: DeptPage = {
  key: "civil", slug: "civil-engineering", name: "Civil Engineering",
  lede: "Design, surveying and construction, with field visits to major projects and a materials centre built with UltraTech Cement.",
  about: [
    "The department works in design, surveying and construction. Teaching happens in the laboratories and on faculty-led field visits to nationally significant civil engineering projects.",
    "The undergraduate, postgraduate and Ph.D. programmes cover smart infrastructure, sustainable construction, artificial intelligence in civil engineering, geospatial technologies, transportation systems and advanced construction materials.",
    "The Centre of Excellence in Advanced Construction Materials, set up with UltraTech Cement, gives students and researchers hands-on work in construction practice, material testing and industry-oriented research.",
  ],
  hero: pic("civil/bridge-model", "Students take measurements on a model of an orange arch bridge"),
  // From the school's news page on the centre, as on the home page.
  facts: [{ value: "July 2026", label: "MoU signed with UltraTech Cement for the materials centre" }],
  labs: [
    { name: "Surveying Laboratory", photo: { src: surveying, alt: "Students learn to use a yellow total station under the trees" } },
    { name: "Transportation Engineering Laboratory", photo: pic("civil/ductility-test", "Two students run a bitumen ductility test and note the result") },
    { name: "Construction Engineering Laboratory", photo: pic("civil/construction-lab", "Two students work with a wooden model of a lifting frame") },
    { name: "Environmental Engineering Laboratory", photo: pic("civil/environmental-lab", "Students and a teacher record readings from a bench instrument") },
    { name: "Centre of Excellence in Advanced Construction Materials", text: "Set up with UltraTech Cement.", photo: { src: ultratech, alt: "Guests in the centre beside a wall of tile and material samples" } },
  ],
  research: ["Smart infrastructure", "Sustainable construction", "Artificial intelligence in civil engineering", "Geospatial technologies", "Transportation systems", "Advanced construction materials"],
  achievements: [],
  partners: ["UltraTech Cement"],
  recruiters: ["Airports Authority of India", "DLF", "Emaar", "GMR Group", "National Highways Authority of India", "Shapoorji Pallonji"],
  gallery: [
    pic("civil/soil-test", "Students prepare a soil sample in a testing machine and take notes"),
    { src: concrete, alt: "Two students test the strength of concrete cubes with a hand-held instrument" },
    pic("civil/survey-field", "A teacher and five students around a total station on an open field"),
    pic("civil/compaction-test", "Students operate a compaction machine in the Transportation Engineering Laboratory"),
  ],
  head: { name: "Dr. Neeraj Saini", slug: "dr-neeraj-saini" },
};

export const departmentPages: DeptPage[] = [mech, ece, cse, ca, civil];
