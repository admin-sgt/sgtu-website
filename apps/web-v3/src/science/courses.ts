/**
 * What each programme's own page adds to programmes.ts: overview, courses by semester, outcomes, careers and
 * questions. From sgtuniversity.ac.in/science/programmes and the schemes of examination linked there, read
 * 29 Dec 2026. The live links to the faculty brochure (404) and to the MBA's scheme (another programme's file)
 * are left out.
 */
import { live } from "@/data/site";

export type Term = { title: string; credits?: number; items: string[]; choose?: { label: string; items: string[] } };
export type Course = {
  overview: string[]; /** The photograph at the top: a name in media/. */ seen: string; /** Total credits, in words. */ credits?: string; terms?: Term[]; /** Where a student may stop, or what is arranged by semester. */ notes?: { term: string; text: string }[];
  fields?: string[]; outcomes: string[]; careers: string[]; faq: { q: string; a: string }[]; files?: { label: string; href: string }[];
};
const file = (path: string) => live(encodeURI(path));
const phd = (subject: string) => ({ q: "What do I need to apply?", a: `A master’s degree in ${subject} or a related field with at least 55%.` });
const exam = { q: "Is there an entrance examination?", a: "Yes: the university’s written test, then a personal interview. Candidates who have qualified the UGC-NET or JRF may be exempted from the written test." };

export const courses: Record<string, Course> = {
  "bsc-in-forensic-science": {
    seen: "labs/forensic",
    overview: ["Learn to collect, preserve and examine what is found at a crime scene, and the chemistry, biology and physics behind every test.", "Choose a three-year degree, or stay for a fourth year and an honours degree with research."],
    credits: "168 credits over eight semesters",
    terms: [
      { title: "Semester 1", items: ["Introduction to Forensic Science", "Crime Scene Management"] },
      { title: "Semester 2", items: ["Questioned Document Examination", "Fingerprints and Other Impressions"] },
      { title: "Semester 3", items: ["Forensic Biology and Serology", "Forensic Psychology and Criminology", "Internship"] },
      { title: "Semester 4", items: ["Forensic Chemistry", "Forensic Anthropology and Odontology"] },
      { title: "Semester 5", items: ["Forensic Physics", "Ballistics and Explosives", "Toxicology", "Internship"] },
      { title: "Semester 6", items: ["Digital Forensics and AI", "Forensic Medicine", "Instrumentation"] },
      { title: "Semester 7", items: ["Analytical Laboratory Techniques", "Forensic Engineering", "Economic Offences and Forensic Accounting", "Wildlife Forensics"] },
      { title: "Semester 8", items: ["Research Methodology and Statistics", "Forensic Genetics and DNA Profiling", "Forensic Linguistics", "Drugs of Abuse"], choose: { label: "Or, for honours with research", items: ["A 12-credit dissertation"] } },
    ],
    notes: [
      { term: "After one year", text: "A certificate, with 44 credits" }, { term: "After two years", text: "A diploma" },
      { term: "After three years", text: "The B.Sc. degree" }, { term: "After four years", text: "B.Sc. (Hons.), or B.Sc. (Hons. with Research) with a dissertation" },
    ],
    outcomes: ["Process a crime scene, and collect and preserve its evidence", "Apply forensic chemistry, biology, toxicology and digital forensics to real cases", "Work within the law and the ethics of an investigation", "Analyse evidence critically for investigators and the court"],
    careers: ["Forensic scientist", "Forensic auditor", "Crime scene investigator", "Crime laboratory analyst", "Fraud investigator", "Laboratory technician", "Scientific assistant", "Teacher"],
    faq: [
      { q: "Is it more theory or more practical?", a: "There is a balance, with a strong practical side: training in forensic laboratories and learning from cases." },
      { q: "Are internships part of the course?", a: "Yes. Students are offered internships with forensic laboratories, law enforcement agencies and research institutions." },
      { q: "Can I do research?", a: "Yes. The fourth year, honours with research, is built around an independent or guided project." },
      { q: "What can I do afterwards?", a: "Work as a forensic scientist, crime scene investigator, DNA analyst or toxicologist, or go on to a higher degree." },
    ],
    files: [{ label: "Scheme of examination (PDF)", href: live("/science/programmes/2025_SOE%20B.Sc%20(Hons%20with%20Research)%20Forensic%20Science%202025%20updated%2013%20nov.pdf") }],
  },
  "bsc-in-statistics-with-data-science": {
    seen: "labs/mathematics",
    overview: ["Statistics is how we learn from data. This degree joins its theory to the tools now used for it: Python, R, SQL and machine learning.", "It follows the National Education Policy 2020: three or four years, with more than one point of entry and exit, and a dissertation for honours with research."],
    credits: "168 credits over eight semesters",
    terms: [
      { title: "Semester 1", credits: 22, items: ["Applied Data Analytics using Excel", "Descriptive Statistics", "Calculus and Optimization for Data Science"] },
      { title: "Semester 2", credits: 22, items: ["Programming with Python for Data Analytics", "Probability Theory: Concepts and Applications in Machine Learning", "Differential Equations"] },
      { title: "Semester 3", credits: 22, items: ["R, SQL and Power BI for Data Analysis", "Sampling Theory", "Essential Linear Algebra for Machine Learning", "Optimization Techniques"] },
      { title: "Semester 4", credits: 20, items: ["Machine Learning", "Statistical Quality Control and Demography", "Inferential Statistics"] },
      { title: "Semester 5", credits: 22, items: ["Research Methodology", "Discrete Mathematics", "Applied Multivariate Analysis", "Time Series Analysis"], choose: { label: "Choose one", items: ["Mobile Application Development", "Numerical Methods", "Design of Experiment"] } },
      { title: "Semester 6", credits: 22, items: ["Introduction to LaTeX", "Reliability and Survival Analysis", "Internship or industrial training"], choose: { label: "Choose one", items: ["Introduction to Artificial Intelligence", "Number Theory", "Business Analytics", "Operating Systems"] } },
      { title: "Semester 7", credits: 20, items: ["Big Data Analytics", "Data Visualization and Modelling"], choose: { label: "Choose two", items: ["Database Management System", "Cryptography", "Decision Modelling", "Stochastic Process", "Linear Model and Regression Analysis"] } },
      { title: "Semester 8", credits: 20, items: ["Econometrics"], choose: { label: "With electives or a 12-credit dissertation", items: ["Data Mining and Data Warehousing", "Deep Learning Techniques", "Financial Mathematics", "Bayesian Inference"] } },
    ],
    outcomes: ["Build on probability, statistical modelling and multivariate analysis to read complex data", "Program in R and Python, and use SQL and big data tools on practical problems", "Design, test and use machine learning models to forecast, classify and decide", "Carry out research, write it up, and handle data ethically"],
    careers: ["Data scientist", "Data analyst", "Machine learning engineer", "Data engineer", "Business intelligence analyst", "Statistician", "Research scientist", "Database administrator", "Quantitative analyst"],
    faq: [
      { q: "How long is it?", a: "Four years, or eight semesters, for the honours degree. You can also leave with a degree after three years." },
      { q: "Do I need mathematics in Class 12?", a: "Yes. Mathematics is compulsory, with at least 60% overall." },
      { q: "Which tools will I learn?", a: "R, Python and SQL, with Excel, Power BI and other software for statistics and data science." },
      { q: "Is there research?", a: "Yes: research methodology, scientific writing, and a dissertation or project." },
    ],
    files: [{ label: "Programme guide (PDF)", href: file("/assets/docs/faculty/science/syllabus/Program Guide_B.Sc Statistics & Data science.pdf") }],
  },
  "msc-in-forensic-science": {
    seen: "field/evidence",
    overview: ["Take forensic science further: common foundations in the first year, then a specialisation in chemical, biological or physical science.", "Laboratory work, mock crime scenes and an internship run alongside the theory, and the last semester is a project of your own."],
    credits: "84 credits over four semesters",
    terms: [
      { title: "Semester 1", credits: 20, items: ["Research Methodology", "Forensic Quality Management", "Basic Forensic Sciences", "Instrumentation I", "Crime Scene Investigation", "Fundamentals of Fingerprint and Questioned Documents"] },
      { title: "Semester 2", credits: 20, items: ["Intellectual Property Rights", "Forensic Photography", "Fundamentals of Forensic Accounting and Digital Forensics", "Instrumentation II", "Proactive and Reactive Forensics", "Forensic Physical Anthropology and Medicine"] },
      { title: "Semester 3", credits: 24, items: ["Internship or industrial training", "Professional Ethics and Human Values", "One of Forensic Psychology, Biology and Serology, or Chemistry and Toxicology"], choose: { label: "And one specialisation", items: ["Chemical: forensic chemistry, toxicology, pharmacology and pharmacokinetics", "Biological: forensic biology, botany and microbiology, serology, genetics and DNA profiling", "Physical: ballistics, forensic physics, advanced fingerprints and documents, computer and cyber forensics"] } },
      { title: "Semester 4", credits: 20, items: ["Project work"] },
    ],
    outcomes: ["Show expertise in toxicology, ballistics, serology and DNA profiling", "Carry out forensic research of your own", "Apply the legal and ethical principles of criminal justice", "Work with law enforcement and forensic laboratories on cases and expert testimony"],
    careers: ["Forensic scientist", "Crime scene examiner", "Crime laboratory analyst", "Forensic IT specialist", "Forensic psychologist", "Forensic toxicologist", "Forensic investigator", "Ballistic expert"],
    faq: [
      { q: "Do I need a degree in forensic science?", a: "No. A B.Sc. with physics, chemistry and biology, mathematics or biotechnology, or a degree in nursing, pharmacy, engineering, agricultural science, BCA or B.Sc. LL.B. also qualifies, with at least 55%." },
      { q: "How much of it is practical?", a: "A good deal: laboratory courses, mock crime scene investigations, an internship and a research project." },
      { q: "Where are the internships?", a: "With forensic laboratories, private agencies and government organisations." },
    ],
    files: [{ label: "Scheme of examination (PDF)", href: live("/science/programmes/2025_SOE%20M.Sc.%20Forensic%20Science-2025%20updated%2013%20Nov%202025.pdf") }],
  },
  "msc-in-environmental-science": {
    seen: "centrifuge",
    overview: ["How science and engineering can answer environmental problems: water, soil, air, waste, energy and the climate.", "The degree is interdisciplinary, from chemistry and remote sensing to economics and law, with laboratory work in the first three semesters."],
    credits: "86 credits, with 4 more from an online course",
    terms: [
      { title: "Semester 1", credits: 22, items: ["Environmental Legislation and Policies", "Ecosystem Dynamics and Biodiversity", "Water and Soil Chemistry", "Environmental Sustainability and Climate Science", "Instrumentation and Analytics", "Research Methodology"] },
      { title: "Semester 2", credits: 22, items: ["Ethics and Adaptability for Sustainability", "Fundamentals of Geospatial Science and Technology", "Atmospheric Chemistry and Pollution", "Environmental Management and Audit", "Environmental Impact Assessment and Risk Analysis"], choose: { label: "Choose one", items: ["Environmental Geoscience and Resource Management", "Environmental and Social Governance"] } },
      { title: "Semester 3", credits: 22, items: ["Solid Waste Management and Remediation", "Data Analysis Lab", "Environmental Health and Safety", "Internship or training, four weeks"], choose: { label: "Choose three", items: ["Climate Action Plan for Sustainability", "AI for Environmental Modelling", "Clean Energy and Emerging Technologies", "Environmental Economics and Valuation", "Climate Finance and Sustainability"] } },
      { title: "Semester 4", credits: 20, items: ["Project work"] },
    ],
    outcomes: ["Understand environmental systems, pollution and the science of sustainability", "Use remote sensing, GIS and impact assessment to judge ecological effects", "Plan for waste, green infrastructure and better use of resources", "Design and carry out research on sustainability and climate adaptation"],
    careers: ["Environmental scientist", "Environmental consultant", "Sustainability manager", "Environmental auditor", "Health and safety officer", "Waste management officer", "Water resource specialist", "Conservation hydrologist", "Environmental journalist", "Research associate"],
    faq: [
      { q: "What are the eligibility criteria?", a: "Graduates in environmental, life, agricultural or non-medical science, or in environmental, civil or chemical engineering, with 50%, or 45% for SC candidates of Haryana." },
      { q: "Is there practical training?", a: "Yes. Students do research projects, and internships with pollution control boards, consultancies and environmental agencies." },
      { q: "What about placement?", a: "The university gives placement support, with openings in government, the private sector, NGOs and international agencies." },
    ],
    files: [{ label: "Scheme of examination (PDF)", href: live("/science/programmes/SOE%20M.Sc.%20Env%20Sustainability-2025.pdf") }],
  },
  "msc-digital-forensics": {
    seen: "field/polygraph",
    overview: ["Investigate crime that leaves its evidence on phones, disks, networks and the cloud, and learn to protect systems against it.", "Every one of the first three semesters includes industry training: crime scene, disk, then mobile devices."],
    credits: "86 credits over four semesters",
    terms: [
      { title: "Semester 1", credits: 22, items: ["Fundamentals of Digital Forensics", "Basic Forensic Science and Crime Scene", "Fundamentals of Computers", "Incident Response Management", "Research Methodology", "Forensic Quality Management", "Industry training I: crime scene"] },
      { title: "Semester 2", credits: 22, items: ["IT and Cyber Laws", "Proactive and Reactive Forensics", "Network and Malware Forensics", "Multimedia Forensics and IoT", "Intellectual Property Rights", "Forensic Photography", "Industry training II: disk forensics"] },
      { title: "Semester 3", credits: 22, items: ["Mobile, Email and Social Media Forensics", "Operating System Forensics", "Cloud Forensics", "Introduction to Artificial Intelligence", "Professional Ethics and Human Values", "Procedural Code of Cyber Forensics", "Industry training III: mobile devices"] },
      { title: "Semester 4", credits: 20, items: ["Project work"] },
    ],
    outcomes: ["Use the tools of cybercrime investigation, malware analysis, and mobile and cloud forensics", "Design, analyse and manage secure systems with network security and cryptography", "Handle digital evidence within the law and professional ethics", "Write forensic reports, from real casework and internships"],
    careers: ["Digital forensic expert", "Cybercrime investigator", "Information security analyst", "Forensic IT specialist", "Malware analyst", "Incident response specialist", "Ethical hacker", "Security consultant"],
    faq: [
      { q: "Can I apply without a forensic background?", a: "Yes. Degrees in computer science, IT, BCA, bioinformatics and other science streams qualify, with 55% or above." },
      { q: "Is there training in every semester?", a: "The first three semesters each include industry training. The fourth is your project." },
      { q: "What placement support is there?", a: "Internships, and recruitment drives through the university’s industry partnerships." },
    ],
    files: [{ label: "Scheme of examination (PDF)", href: live("/science/programmes/2025_SOE%20M.Sc.%20Digital%20Forensics%20and%20Information%20Security-2025%20updated%2013%20Nov%202025.pdf") }],
  },
  "mba-forensic-accounting-and-fraud-investigation": {
    seen: "labs/forensic-team",
    overview: ["Management, finance and investigation in one degree, for people who want to find fraud, prove it and prevent it.", "Learn to examine financial records, detect manipulation, assess the risk of fraud, and write reports that stand up in legal and regulatory proceedings."],
    credits: "84 credits over four semesters",
    terms: [
      { title: "Semester 1", credits: 22, items: ["Research Methodology", "Basic Forensic Sciences", "Accounting for Managers", "Questioned Documents and Financial Statement Analysis", "Business Communication", "Management and Organizational Behaviour", "Financial Crime Scene Investigation (practical)", "Analytics using Excel"] },
      { title: "Semester 2", credits: 22, items: ["Intellectual Property Rights", "Forensic Accounting and Digital Forensics", "Banking and Insurance Fraud Investigation", "Financial Management", "Economic Offences", "Python for Analytics Lab", "Entrepreneurship Skills"], choose: { label: "Choose one", items: ["ESG, Climate Finance and Fraud Risk", "Quantitative Methods for Financial Investigation"] } },
      { title: "Semester 3", credits: 20, items: ["Internship or industrial training", "Litigation Support and Expert Witness", "Legal Aspects of Fraud Investigation", "Forensic Auditing", "Multimedia Forensics and IoT", "Mobile, Email and Social Media Lab", "Professional Ethics and Human Values"] },
      { title: "Semester 4", credits: 20, items: ["Major project, dissertation or industry internship"] },
    ],
    outcomes: ["Use forensic accounting to detect, analyse and prevent financial fraud", "Find irregularities and misstatements in accounts, audit reports and transactions", "Know the legal, regulatory and ethical frame of financial crime and compliance", "Use digital tools to investigate cyber-enabled crime and support litigation"],
    careers: ["Forensic accountant", "Fraud investigator", "Forensic auditor", "Risk and compliance manager", "Financial crime analyst", "Internal auditor", "Banking and insurance fraud specialist", "Litigation support consultant"],
    faq: [
      { q: "Is it only for commerce graduates?", a: "No. Graduates in science, law, engineering, pharmacy, management and forensic science can apply too, with at least 55%." },
      { q: "Is there practical training?", a: "Yes: case studies, forensic laboratories, digital investigations and projects with industry." },
      { q: "How long is it?", a: "Two years, in four semesters." },
    ],
    files: [{ label: "Programme structure (PDF)", href: file("/assets/docs/faculty/science/syllabus/Program structure MBA FA&FI 2026.pdf") }],
  },
  "msc-in-data-science": {
    seen: "news/ai-sessions",
    overview: ["Statistics, programming and machine learning, taken through deep learning and generative AI to problems from industry.", "It suits graduates of any discipline who have studied mathematics, statistics or computer science for at least one semester. The last semester is a capstone project with real data."],
    credits: "Courses for the first year, from the 2026–27 programme guide",
    terms: [
      { title: "Semester 1", credits: 21, items: ["Research Methodology", "Professional Communication", "Programming with Python", "Fundamentals of Data Science", "Applied Linear Algebra for Machine Learning", "Probability and Statistics", "Advanced Database Management System"] },
      { title: "Semester 2", credits: 21, items: ["Intellectual Property Rights", "Critical Reasoning and Systems Thinking", "Statistical Inference", "Time Series Forecasting", "Design and Analysis of Algorithms", "Graph Analytics and Vector-Based Data Systems", "Fundamentals of Artificial Intelligence and Machine Learning"] },
      { title: "Year 2", items: ["Deep learning: CNNs, RNNs and transformers", "Generative AI, large language models and prompt engineering", "Data analytics laboratory, led by industry experts", "Dissertation or industry capstone project"] },
    ],
    outcomes: ["Analyse complex, real data with advanced statistics and computing", "Design, build and deploy machine learning and deep learning models in Python", "Work with structured and unstructured data in SQL and NoSQL databases", "Do research that is ethical, responsible and reproducible"],
    careers: ["Data scientist", "Machine learning engineer", "AI engineer", "Data analyst", "Business intelligence analyst", "Data engineer", "Research associate", "AI consultant", "Quantitative analyst"],
    faq: [
      { q: "Can I apply from another subject?", a: "Yes, with a bachelor’s degree in any discipline, if you studied mathematics, statistics or computer science in at least one semester and have 55%." },
      { q: "Will I work with industry?", a: "Yes. There are laboratories, case studies, sessions led by industry and a capstone project with real datasets." },
      { q: "Are there scholarships?", a: "Yes, up to 100%, on merit." },
    ],
    files: [{ label: "Programme guide (PDF)", href: file("/assets/docs/faculty/science/syllabus/Program Guide_M.Sc Data Science.pdf") }],
  },
  "phd-in-physics": {
    seen: "labs/physics",
    overview: ["Original research in theoretical or experimental physics, guided by the department’s faculty."],
    fields: ["Quantum mechanics", "Thermodynamics", "Electromagnetism", "Statistical mechanics", "Condensed matter physics", "High-energy physics"],
    outcomes: ["Understand complex physics in theory and in practice", "Design, carry out and present original research", "Bring scientific method to problems in physics and allied sciences", "Publish in reputable journals and speak at conferences", "Contribute to universities, industry R&D and government projects"],
    careers: ["Research scientist", "Professor", "Laboratory supervisor", "Technical writer", "Physics consultant", "Data scientist", "Natural science manager", "Quantitative analyst"],
    faq: [phd("physics"), exam, { q: "Are there fellowships?", a: "Eligible candidates may receive fellowships through the UGC and CSIR, and support from the university." }, { q: "Does the university support publishing?", a: "Yes. Scholars are encouraged, and supported financially, to publish and to take part in conferences in India and abroad." }],
  },
  "phd-in-chemistry": {
    seen: "labs/chemistry",
    overview: ["A research degree that ends in a thesis on your own original work, under the guidance of the chemistry faculty."],
    fields: ["Organic and inorganic chemistry", "Physical and analytical chemistry", "Environmental chemistry", "Nanochemistry", "Materials chemistry", "Medicinal chemistry"],
    outcomes: ["Design, carry out and interpret independent research", "Know your specialisation in depth", "Publish in peer-reviewed journals and present your findings", "Use advanced instruments and analytical tools", "Contribute to universities, industry R&D and government projects"],
    careers: ["Research scientist", "Professor", "Analytical chemist", "Process development engineer", "Government scientist", "Forensic scientist", "Industrial R&D specialist"],
    faq: [phd("chemistry"), { q: "How long does it take?", a: "Usually three to six years, depending on how the research goes." }, { q: "Are there fellowships?", a: "Selected candidates may be eligible for university or government fellowships, depending on availability and performance." }],
  },
  "phd-in-mathematics": {
    seen: "news/ramanujan",
    overview: ["Original research in pure or applied mathematics, working closely with an experienced supervisor."],
    fields: ["Algebra", "Analysis", "Differential equations", "Geometry", "Topology", "Applied mathematics", "Mathematical modelling"],
    outcomes: ["Understand core and advanced mathematics", "Add original work to mathematical knowledge", "Solve complex problems by logical reasoning", "Present and publish mathematics clearly", "Judge research papers, and find what is still open"],
    careers: ["Mathematician", "Statistician", "Professor", "Researcher", "Data analyst", "Financial analyst", "Curriculum designer", "Government economist"],
    faq: [phd("mathematics"), { q: "Can I apply while working?", a: "Yes. The programme takes scholars from universities and from industry, with flexible guidance." }, { q: "Where can it lead?", a: "To universities, research institutions, government, data science, finance and analytics." }],
  },
  "phd-in-environmental-science": {
    seen: "labs/environmental",
    overview: ["Independent research on ecology, climate change, pollution and the use of resources, ending in a dissertation."],
    fields: ["Climate change", "Air and water pollution", "Environmental toxicology", "Waste management", "Sustainable agriculture", "Biodiversity conservation", "Environmental impact assessment"],
    outcomes: ["Design and carry out research on critical environmental issues", "Join ecology, science and policy to solve complex problems", "Use modern analytical tools, laboratory and field methods", "Write, present and publish your findings"],
    careers: ["Environmental management analyst", "Hydrologist", "Forest carbon specialist", "Conservation hydrologist", "Catastrophe risk modeller", "Waste management director", "Zoologist", "Environment journalist", "Wildlife film-maker"],
    faq: [phd("environmental science"), exam, { q: "How is a supervisor chosen?", a: "After admission, by your area of interest and the expertise and availability of the faculty." }, { q: "What can scholars use?", a: "Laboratories, environmental simulation software, journals, digital libraries, and projects with industry and government agencies." }],
  },
  "phd-in-forensic-science": {
    seen: "field/stereozoom",
    overview: ["Coursework, then research of your own that adds to forensic science, with seminars, workshops and joint projects along the way."],
    fields: ["DNA forensics", "Forensic toxicology", "Digital forensics", "Forensic anthropology", "Crime scene investigation"],
    outcomes: ["Design and carry out original forensic research", "Master toxicology, DNA analysis, ballistics and crime scene reconstruction at a high level", "Assess complex evidence for legal and investigative purposes", "Work with legal, law enforcement and scientific communities"],
    careers: ["Forensic scientist", "Forensic consultant", "Lecturer", "Forensic psychologist", "Crime scene investigator", "Forensic toxicologist", "Forensic IT specialist", "Forensic anthropologist"],
    faq: [{ q: "What do I need to apply?", a: "A master’s degree in forensic science or a related field, such as biotechnology, chemistry or criminology, with at least 55%." }, { q: "How long does it take?", a: "Usually three to five years, depending on the research and the thesis." }, { q: "Is there funding?", a: "Deserving candidates may receive research assistantships, stipends or external grants, depending on performance and availability." }],
  },
  "pg-diploma-in-environmental-sustainability-and-climate-resilience": {
    seen: "field/air",
    overview: ["One year on climate science, ESG, environmental law and carbon markets, for graduates and working professionals from any background.", "It is taught in physical and hybrid modes, with industry. Each semester has industrial training or a project."],
    credits: "42 credits over two semesters",
    terms: [
      { title: "Semester 1", credits: 21, items: ["Environment, Ecosystems and SDGs", "Environmental Laws and Compliance", "ESG Principles, Ethics and Governance", "Climate Change, Decarbonization and Carbon Management", "ESG Reporting and Sustainability Analytics", "Environmental Monitoring and Assessment (practical)", "Carbon Accounting and ESG Reporting (practical)", "Industrial training or project I"] },
      { title: "Semester 2", credits: 21, items: ["Sustainability Economics, Policy and Strategy", "Climate Risk, Adaptation and Governance", "ESG and EHS Management", "Green Buildings and Sustainable Infrastructure", "Green Finance and Responsible Investment", "Sustainability in the Digital Age (practical)", "ESG Auditing and Compliance Practice (practical)", "Industrial training or project II"] },
    ],
    outcomes: ["Know sustainability, ESG frameworks and strategies for climate resilience", "Account for greenhouse gases, analyse a carbon footprint and evaluate environmental risk", "Apply environmental law, labour regulations and governance standards to ESG reporting", "Design projects for climate adaptation, carbon management and sustainable development"],
    careers: ["Sustainability analyst", "ESG analyst", "Climate policy advisor", "Carbon market analyst", "Environmental consultant", "Climate risk analyst", "CSR and sustainability officer", "ESG compliance officer", "Project officer, climate and development"],
    faq: [
      { q: "Do I need a science degree?", a: "No. Graduates of any discipline can apply." },
      { q: "Can I do it while working?", a: "It is designed for working professionals as well as graduates, and is offered in physical and hybrid modes." },
      { q: "Are there scholarships?", a: "Yes, up to 100%, on merit." },
    ],
    files: [{ label: "Syllabus (PDF)", href: live("/science/programmes/pg-diploma-climate-syllabus.pdf") }],
  },
};
