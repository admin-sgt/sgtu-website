/**
 * The faculty's 18 programmes, from their pages on sgtuniversity.ac.in/agri/programmes, read 29 Dec 2026.
 * Wording is tightened, facts are not changed. Left out because the official page has another programme's
 * text there: the learning outcomes of the Ph.D.s in Genetics and in Soil Science (both print Fruit
 * Science's). Their careers follow those pages' own FAQ instead of a list written for horticulture.
 */
import { live } from "@/data/site";
import { programmes as all } from "@/data/programmes";
import { onlineSteps } from "@/data/admissions";
import { curricula } from "./curriculum";

type Named = { term: string; text: string };
type Page = {
  title: string; short: string; photo: string; alt: string; focus?: "left" | "right" | "top";
  lede: string; about: string[]; topicsTitle?: string; topics: string[];
  entry: string[]; outcomes?: string[]; careers: { title?: string; items: string[] }[]; careersNote?: string; faq: { q: string; a: string }[];
  scheme?: string; syllabus?: string; fee?: number; /** The official page offers a merit scholarship. */ merit?: boolean; sport?: boolean;
};
const list = (...items: string[]) => items;
const doc = (path: string) => live(`/${path}`);
const english = "English as one of your main subjects";
const speciality = "A master’s degree in agricultural sciences, in the speciality you will research";
const m55 = "At least 55% marks";
const phdLength = { q: "How long does it take?", a: "The duration follows UGC and ICAR norms, typically three to six years depending on your research progress." };
const phdTest = { q: "Is there an entrance examination?", a: "Yes. Admission is on a valid entrance score, such as CUET, the university’s own entrance test or an equivalent, followed by a personal interview." };
const phdWork = { q: "Can I do this Ph.D. while working full time?", a: "It is a full-time programme that needs you on campus, which may not be possible alongside a full-time job." };
const phdPartners = { q: "Are there opportunities for research collaboration?", a: "Yes, with national and international research organisations and agricultural institutes." };

const pages: Record<string, Page> = {
  "bsc-in-agriculture": {
    title: "B.Sc. (Hons.) Agriculture", short: "B.Sc. (Hons.) Agriculture", photo: "nursery", alt: "Students watering rows of potted plants in the nursery",
    lede: "Four years of agricultural science, learnt in the laboratory, on the research farm and in the village.",
    about: [
      "The programme covers the core subjects of agriculture, from agronomy, horticulture and soil science to plant breeding, entomology, plant pathology, economics and extension. It adds newer fields: precision agriculture, biotechnology, the Internet of Things and geographic information systems.",
      "Much of the learning is practical. You work in laboratories, on the research farm and in polyhouses, then spend time with farmers and in industry through Rural Agricultural Work Experience (RAWE), the Agro-Industrial Attachment (AIA) and Experiential Learning Units (ELUs).",
      "The Faculty of Agricultural Sciences is accredited by the Indian Council of Agricultural Research (ICAR).",
    ],
    topicsTitle: "Subjects", topics: list("Agronomy", "Horticulture", "Soil science", "Plant breeding and genetics", "Entomology", "Plant pathology", "Agricultural economics", "Extension education", "Seed science"),
    entry: list("Class 12 in the science group (PCM, PCB or PCMB) or agriculture-related subjects", "At least 50% marks"),
    outcomes: list("Understand the principles and scientific foundations of the core agricultural disciplines.", "Apply that knowledge to crop production, resource management and sustainable farming.", "Design and conduct experiments, and collect, analyse and interpret data.", "Identify and solve agricultural problems with the right tools, technologies and methods.", "Work competently in the field and the laboratory, through RAWE, AIA and ELUs."),
    careers: [
      { title: "Government", items: list("Agriculture Development Officer", "Horticulture Officer", "Agricultural Field Officer in banks (IBPS, SBI)", "NABARD Grade A or B Officer", "Food Safety Officer", "Crop Insurance Officer", "Rural or Block Development Officer", "UPSC and State Public Service Commission posts") },
      { title: "Private sector", items: list("Agri-input and agrochemical companies", "Food processing and FMCG", "Seed production and certification", "Biotechnology laboratories", "Quality control and assurance", "Supply chain and procurement") },
      { title: "Your own enterprise", items: list("Crop production and farming", "Horticulture", "Agri-inputs and services", "Agro-processing and value addition", "Livestock and allied sectors", "Agri-exports and marketing") },
      { title: "Higher study", items: list("M.Sc. in agriculture and allied sciences", "MBA in Agribusiness", "Rural management", "Food and agribusiness", "Programmes abroad") },
    ],
    faq: [
      { q: "What practical exposure will I get?", a: "Field visits, laboratory experiments, a village attachment (RAWE), experiential learning units and internships in agricultural industries." },
      { q: "What is RAWE, and why does it matter?", a: "Rural Agricultural Work Experience: you work with farmers, see the problems they face and apply what you have learnt in their fields." },
      { q: "What is the Student READY programme?", a: "The part of the degree for skill development, entrepreneurship training, agribusiness exposure and hands-on experience, to prepare you for work." },
      { q: "How am I assessed?", a: "Continuous assessment, mid-term and final examinations, field evaluation, and assessment of projects and internships." },
      { q: "Can I start a business afterwards?", a: "Yes: organic farming, agri-input businesses, food processing units and consultancy are among the options." },
      { q: "What can I study next?", a: "An M.Sc. in Agriculture, an MBA, or programmes abroad. ICAR’s postgraduate examinations are open to you." },
      { q: "Are scholarships available?", a: "Yes, including ICAR, state government and university merit scholarships." },
      { q: "How are placements supported?", a: "Through the Training and Placement Cell, industry partnerships, campus drives and skill workshops." },
    ],
    fee: 87_500, merit: true, scheme: "agri/doc/soe/SOE .B.sc Agriculture 25-26.pdf", syllabus: "agri/doc/syllabus/Syllabus- BSc (Hons) Ag- 2025-26_R.pdf",
  },
  "mba-in-agri-business": {
    title: "MBA in Agribusiness", short: "Agribusiness", photo: "jobfair", alt: "A student being interviewed at a round table during the Agri Job Fair",
    lede: "A two-year management degree for the agricultural economy, from farm inputs to food brands.",
    about: [
      "The programme joins business management to agriculture, food systems and the rural economy. It concentrates on fast-growing areas: agri-tech, supply chain analytics, digital agriculture, food processing, agri-finance and commodity trading.",
      "You learn through field immersion, rural internships and live projects with agribusiness firms, start-ups and development organisations. If you want to start something of your own, there is support with incubation, mentoring and industry contacts.",
    ],
    topics: list("Agricultural economics", "Agribusiness management", "Financial management in agriculture", "Marketing of agricultural products", "Supply chain management in agribusiness", "Agricultural policy and rural development", "Farm management", "Agri-entrepreneurship"),
    entry: list("A bachelor’s degree in agriculture or an allied discipline, with an interest in agriculture and rural development", "At least 55% marks in aggregate", "Approval by the admission committee"),
    outcomes: list("Apply management concepts and analysis to problems in agribusiness.", "Design and improve agricultural value chains for efficiency, sustainability and market access.", "Start, manage and grow agribusiness ventures.", "Analyse agricultural markets, government policy and global trade to support decisions.", "Use data analytics and digital tools in agribusiness operations."),
    careers: [
      { title: "Agribusiness and corporate", items: list("Agribusiness manager", "Agri-marketing and brand manager", "Supply chain and logistics manager", "Procurement and sourcing manager", "Key account manager") },
      { title: "Agri-tech", items: list("Agri-tech product manager", "Business development manager", "Precision agriculture specialist", "Digital agriculture consultant") },
      { title: "Banking, finance and trade", items: list("Rural or agri-banking officer", "Agri-finance and credit analyst", "Crop insurance and risk adviser", "Commodity trader or analyst", "Export-import manager") },
      { title: "Food and processing", items: list("Food processing and operations manager", "Quality assurance and compliance manager", "Agri-food supply chain manager") },
      { title: "Consulting and development", items: list("Agribusiness consultant", "Rural development specialist", "Project manager in NGOs and agencies", "Policy analyst") },
      { title: "Your own enterprise", items: list("Farming, processing or agri-tech start-up", "Food brand", "Farmer Producer Organisation manager") },
    ],
    faq: [
      { q: "Who is this programme for?", a: "Graduates of agriculture and allied disciplines who want to work in agribusiness, agri-tech, food industries, rural development or a venture of their own. The official page’s questions also welcome other backgrounds, so ask admissions if your degree is not in agriculture." },
      { q: "What practical exposure does it offer?", a: "Field visits, rural immersion, internships, industry projects and meetings with agribusiness firms and start-ups." },
      { q: "Is there an internship?", a: "Yes: six to eight weeks in a company, after the second semester." },
      { q: "How is it different from a regular MBA?", a: "It combines core management with agriculture, food systems and rural markets, and mixes classroom learning with time in the field." },
      { q: "How are placements supported?", a: "Industry partnerships, internships, skill development sessions and career guidance." },
      { q: "Can I start my own agribusiness?", a: "Yes. You learn business planning, finance and market linkage, with mentoring and incubation support." },
    ],
    merit: true, sport: true, scheme: "agri/doc/soe/SOE.Ph.d & MBA Agribusiness .pdf", syllabus: "agri/doc/syllabus/MBA (Agri Buisness) Syllabus-FASC_Updated.pdf",
  },
  "msc-ag-in-agronomy": {
    title: "M.Sc. (Ag.) Agronomy", short: "Agronomy", photo: "agronomy", alt: "Three students examining seed samples beside a balance in the agronomy lab",
    lede: "Two years on how crops are grown, and how to grow them with less water, less loss and better soil.",
    about: [
      "The programme gives you advanced knowledge of sustainable crop production and resource management. It takes on climate change, declining soil fertility, water scarcity and weeds, with modern methods alongside the fundamentals.",
      "You learn in class, in the laboratory and in field experiments: analysing problems, designing trials and applying solutions under different agro-climatic conditions.",
    ],
    topics: list("Modern crop production", "Soil fertility and nutrient management", "Weed management", "Water management", "Conservation agriculture", "Major cereals and pulses", "Cropping systems and sustainable agriculture", "Dryland farming and watershed management"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture", m55),
    outcomes: list("Design sustainable crop production systems with efficient use of resources and nutrients.", "Apply precision agriculture tools and data to farm decisions.", "Conduct research and develop solutions to agronomic problems.", "Promote climate-smart practices for sustainable agriculture."),
    careers: [
      { title: "Roles", items: list("Agronomist", "Crop scientist", "Research analyst", "Agri consultant", "Farm manager", "Agri entrepreneur") },
      { title: "Where", items: list("State and central government departments", "Banking", "Fertiliser industry", "Seed industry", "Herbicide industry", "Micro-irrigation industry", "A Ph.D. in India or abroad") },
    ],
    faq: [
      { q: "Is there field work?", a: "Yes. The curriculum combines laboratory work with field experiments." },
      { q: "What research will I do?", a: "You learn to design experiments and develop solutions to agronomic problems, ending in a research thesis." },
      { q: "Does it cover climate and sustainability?", a: "Yes. Climate-smart and sustainable practices run through the programme." },
      { q: "Are modern technologies taught?", a: "Yes, including precision agriculture tools and data-driven farming." },
      { q: "Can I go on to a Ph.D.?", a: "Yes, in India or abroad." },
    ],
    fee: 1_25_000, scheme: "agri/doc/soe/SOE.M.Sc Agronomy.pdf", syllabus: "agri/doc/syllabus/MSc Ag. Agronomy 2023.pdf",
  },
  "msc-ag-in-agronomy-entomology": {
    title: "M.Sc. (Ag.) Entomology", short: "Entomology", photo: "entomology", alt: "Students and a teacher looking at specimens through microscopes in the entomology lab",
    lede: "The science of insects in farming: the ones that destroy a crop, and the ones that save it.",
    about: [
      "The programme explains how insects affect farming and other environments, and trains you to plan integrated pest management that protects food security.",
      "It favours ecological methods, such as biological control and crop rotation, and also teaches the useful side of insects within farming systems.",
    ],
    topics: list("Insect biology, ecology and taxonomy", "Integrated pest management", "Crop protection techniques", "Insecticide toxicology and resistance", "Biological control", "Agricultural ecosystems"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture, B.Sc. (Hons.) Horticulture, or B.Sc. in Zoology or Botany", "At least 55% marks in aggregate", english),
    outcomes: list("Identify and classify the major insect pests of key crops.", "Understand insect physiology, ecology and behaviour in agriculture.", "Design and carry out integrated pest management programmes.", "Use beneficial insects and parasitoids for biological control.", "Evaluate insecticide resistance and use pesticides judiciously."),
    careers: [{ items: list("Agricultural entomologist", "Insect taxonomist", "Integrated pest management specialist", "Pest control scientist", "Crop protection officer") }],
    faq: [
      { q: "Do I need a B.Sc. in Agriculture?", a: "A B.Sc. in Agriculture or a related life science, with at least 55% marks." },
      { q: "Does it follow ICAR?", a: "Yes, the curriculum follows an ICAR-approved framework." },
      { q: "What practical training is there?", a: "Pest scouting, biological control laboratories and live integrated pest management projects." },
      { q: "Are there internships?", a: "Yes, with agrochemical industries, research laboratories and agricultural universities." },
    ],
    merit: true, sport: true, syllabus: "agri/doc/syllabus/MSc Ag. Entomology 2023.pdf",
  },
  "msc-ag-in-genetics-and-plant-breeding": {
    title: "M.Sc. (Ag.) Genetics & Plant Breeding", short: "Genetics & Plant Breeding", photo: "genetics", alt: "Two students comparing seed samples in jars in the genetics and plant breeding lab",
    lede: "How better crop varieties are made, from Mendel’s laws to molecular markers and gene editing.",
    about: [
      "The programme builds a strong foundation in plant genetics and breeding, and joins theory to hands-on training in both classical and molecular methods.",
      "You also study statistics, plant pathology and agronomy, and practise field breeding, laboratory experiments and genomics.",
    ],
    topics: list("Principles of genetics", "Plant breeding methods", "Quantitative genetics", "Cytogenetics", "Molecular genetics and genomics", "Biotechnology and genetic engineering", "Marker-assisted selection", "Breeding of field crops", "Statistics in plant breeding", "Seed production and certification", "Intellectual property and biosafety"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture, or B.Sc. (Hons.) Horticulture", m55),
    outcomes: list("Explain genetics, heredity, gene action and inheritance.", "Apply classical breeding methods such as selection, hybridisation and population improvement.", "Analyse genetic variability with biometrical and statistical tools.", "Evaluate breeding material to find genotypes with better yield, quality and stress tolerance.", "Design crop improvement programmes that join conventional and molecular approaches.", "Use marker-assisted selection, genomics and gene editing.", "Manage seed production for genetic purity and quality.", "Plan and conduct independent research."),
    careers: [
      { title: "Roles", items: list("Plant breeder", "Geneticist", "Seed technologist", "Molecular breeder", "Crop improvement specialist", "Research scientist") },
      { title: "Industry and advisory", items: list("Seed production, quality control and R&D", "Biotechnology", "Tissue culture and genomics laboratories", "Agricultural or crop consultant", "Seed certification officer") },
      { title: "Government and research", items: list("Agricultural officer", "Plant breeding officer", "Scientist through ICAR and ARS", "CGIAR institutes", "Teaching and research", "NGOs and rural development") },
    ],
    faq: [
      { q: "Can I apply with a life sciences degree?", a: "The official page’s questions also list B.Sc. Life Sciences, Microbiology and Biotechnology with 55% marks, though its eligibility section does not. Check with admissions first." },
      { q: "Is there laboratory and field work?", a: "Yes: laboratory experiments, field breeding and a research thesis." },
      { q: "Is the course up to date with industry?", a: "It includes molecular markers, genomics and gene editing." },
      { q: "Can I go on to a Ph.D.?", a: "Yes, in India or abroad." },
    ],
    merit: true, sport: true, scheme: "agri/doc/soe/M.sc Plant breeding and genetics SOE.pdf", syllabus: "agri/doc/syllabus/MSc Ag. Genetics & Plant breeding 2023.pdf",
  },
  "msc-ag-in-soil-science-and-ag-chemistry": {
    title: "M.Sc. (Ag.) Soil Science & Agricultural Chemistry", short: "Soil Science & Agricultural Chemistry", photo: "soil", alt: "A student in a lab coat titrating a soil sample",
    lede: "What soil is made of, what it gives a crop, and how to keep it healthy.",
    about: [
      "The programme treats soil as a living, changing resource. It covers soil chemistry, fertility, plant nutrition and biogeochemical cycles, with modern methods of analysis.",
      "You are trained in soil and plant analysis, spectroscopy and the monitoring of pollutants such as heavy metals. It also covers soil health, carbon sequestration, nano-fertilisers and precision agriculture.",
    ],
    topics: list("Soil chemistry and fertility", "Plant nutrition", "Soil and plant analysis", "Nutrient management", "Soil health assessment", "Carbon sequestration", "Pollutant monitoring", "Nano-fertilisers and precision agriculture"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture", m55),
    outcomes: list("Analyse soil chemistry and nutrient dynamics, and test plant and water samples.", "Evaluate soil fertility and recommend nutrient management for a site.", "Use modern instruments for soil and plant analysis.", "Assess contamination, including heavy metals, and how to remedy it.", "Apply sustainable soil management and climate-resilient agriculture.", "Design and carry out experiments, and interpret the data."),
    careers: [{ items: list("Soil scientist or agricultural chemist", "Agricultural research scientist", "Soil pedologist", "Soil conservationist", "Environmental scientist", "Quality control chemist in private laboratories", "Environmental consultant") }],
    faq: [
      { q: "Is there a research thesis?", a: "Yes, based on an experiment or field trial." },
      { q: "What laboratory skills will I learn?", a: "Soil testing, plant analysis, water testing, spectroscopic techniques and environmental monitoring." },
      { q: "Does it prepare me for a Ph.D.?", a: "Yes, it is a strong foundation for doctoral research in soil science." },
      { q: "Is there work in industry?", a: "Yes, in fertiliser industries, environmental agencies and analytical laboratories." },
    ],
    merit: true, scheme: "agri/doc/soe/SOE.M.Sc soil.pdf", syllabus: "agri/doc/syllabus/MSc Ag. Soil Science 2023.pdf",
  },
  "msc-ag-in-plant-pathology": {
    title: "M.Sc. (Ag.) Plant Pathology", short: "Plant Pathology", photo: "mushroom", alt: "Two students examining a cluster of oyster mushrooms in the mushroom unit",
    lede: "Why plants fall ill, how to tell what is wrong, and how to protect the crop.",
    about: [
      "The programme studies plant diseases, their causes and their management, from mycology, bacteriology, virology and nematology to epidemiology and molecular plant pathology.",
      "You practise disease identification, pathogen isolation and culture, microscopy and molecular diagnosis. The subject matters more as climate change and human activity bring new pathogens that threaten yields and food safety.",
    ],
    topics: list("Plant disease diagnosis", "Mycology and plant pathogenic fungi", "Bacteriology and virology", "Nematology", "Plant disease epidemiology", "Integrated disease management", "Molecular plant pathology", "Seed pathology"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture, or B.Sc. (Hons.) Horticulture", m55),
    outcomes: list("Advanced knowledge of plant diseases", "Disease diagnosis and identification", "Laboratory and research competence", "Epidemiology and forecasting", "Molecular and biotechnological applications", "Data analysis and scientific communication", "Problem-solving in agriculture", "Professional and ethical skills"),
    careers: [
      { title: "Roles", items: list("Plant pathologist", "Agricultural officer", "Research scientist", "Seed technologist", "Crop consultant", "Quality control officer", "Plant protection officer") },
      { title: "Who recruits", items: list("Government agriculture departments", "ICAR institutes", "Seed and agrochemical companies", "NGOs and international organisations") },
    ],
    faq: [
      { q: "Is it better than Agronomy or Entomology?", a: "It depends on your interest: Plant Pathology for disease and laboratory work, Agronomy for crop production, Entomology for insect pests." },
      { q: "Is mathematics required?", a: "Basic statistics, but no advanced mathematics." },
      { q: "Does it help with ICAR NET or ARS?", a: "Yes. The syllabus follows ICAR standards, which helps with competitive examinations in agriculture." },
      { q: "Can I go on to a Ph.D.?", a: "Yes, in plant pathology, biotechnology or microbiology." },
      { q: "Is the degree useful abroad?", a: "Yes, especially with research publications, laboratory and molecular skills, and an English test such as IELTS or TOEFL." },
    ],
    merit: true, syllabus: "agri/doc/syllabus/MSc Plant Pathology  Ordinance-2023-24.pdf",
  },
  "msc-ag-in-horticulture-fruit-science": {
    title: "M.Sc. (Ag.) Horticulture: Fruit Science", short: "Horticulture: Fruit Science", photo: "news/mango2", alt: "Faculty and guests at a table of mango varieties at the Mango Festival",
    lede: "Growing, improving and handling fruit crops, from the nursery to the export box.",
    about: [
      "The programme develops advanced knowledge and research skill in fruit production, management and improvement. It covers sustainable cultivation, post-harvest handling and value addition, with practical work in modern technology and research methods.",
      "It suits you if you want to work in the horticulture industry, research, teaching or government, or to set up a fruit business of your own.",
    ],
    topics: list("Pomology", "Post-harvest technology", "Horticultural biotechnology", "Precision farming", "Laboratory techniques and instruments", "Data analysis and statistics", "Scientific writing", "Independent dissertation research"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture, Horticulture or a related field", "At least 55% marks in aggregate"),
    outcomes: list("Know pomology, fruit breeding and horticultural biotechnology in depth.", "Work hands-on in orchards, hydroponics, post-harvest management and tissue culture.", "Apply sustainable practice, including organic farming and precision agriculture.", "Bring entrepreneurial and research skills to agribusiness, consultancy, teaching or further research."),
    careers: [
      { title: "Industry", items: list("Nursery expert", "Orchard supervisor", "Agri-input professional", "Fruit export executive", "Post-harvest technology expert", "Precision horticulture specialist") },
      { title: "Government and research", items: list("Section officer or junior engineer, horticulture", "NABARD, FCI or NHB officer", "R&D specialist", "Research scientist", "Professor or academician") },
      { title: "Your own enterprise", items: list("Nursery", "Organic farm", "High-tech orchard", "Agro-tourism") },
    ],
    faq: [
      { q: "Who should apply?", a: "Graduates in agriculture and related life sciences who care about fruit production, orchard management and enterprise." },
      { q: "Does it help with government jobs?", a: "Yes. The content prepares you for ICAR-NET, ARS, UPSC and State PSC examinations in agriculture and horticulture." },
      { q: "Is there hands-on training?", a: "Yes: experimental orchards and research plots, nursery and post-harvest laboratories, visits to model farms and industries, and internships." },
      { q: "Will I do research?", a: "Yes. You are encouraged to take on projects, attend conferences and publish with faculty guidance." },
      { q: "Does it follow ICAR?", a: "Yes, it follows the curriculum prescribed by ICAR." },
    ],
    merit: true, sport: true, scheme: "agri/doc/soe/SOE For M.Sc Horticulture in fruit science.pdf", syllabus: "agri/doc/syllabus/M.Sc.  ordinance Fruit science 2026.pdf",
  },
  "msc-ag-in-horticulture-vegetable-science": {
    title: "M.Sc. (Ag.) Horticulture: Vegetable Science", short: "Horticulture: Vegetable Science", photo: "horticulture", alt: "A student misting a tray of seedlings in the horticulture lab",
    lede: "Better vegetables in open fields and under cover, from the seed to the market.",
    about: ["The programme develops advanced knowledge and practical skill in vegetable production, improvement, research and management. It joins modern cultivation, protected cultivation, precision farming and biotechnology to raise yield, quality and sustainability."],
    topics: list("Production in open and protected conditions", "Precision farming", "Vegetable physiology, genetics and breeding", "Seed production and nursery management", "Nutrient, pest and disease management", "Post-harvest handling and value addition", "Biotechnology and molecular tools", "Entrepreneurship and value chains"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture or Horticulture", "At least 55% marks in aggregate"),
    outcomes: list("Know vegetable production, physiology, genetics and breeding in depth.", "Apply protected cultivation and precision farming.", "Work with seed technology, nurseries and integrated crop management.", "Carry out post-harvest management and value addition.", "Use biotechnology to improve vegetable crops.", "Design and conduct experiments, analyse data and communicate results.", "Solve problems and build enterprises in vegetable production."),
    careers: [{ items: list("Vegetable scientist", "Horticulturist", "Agronomist", "Crop production manager", "Seed technologist or analyst", "Quality control officer", "Research scientist", "Agricultural consultant", "Farm manager", "Extension officer", "Academician") }],
    faq: [
      { q: "Is the programme practical?", a: "Yes, with hands-on training, field exposure, laboratory work and research projects." },
      { q: "Will I learn protected cultivation?", a: "Yes, along with precision farming and advanced production technologies." },
      { q: "Is seed production taught?", a: "Yes, with practical training in seed technology, seed production and nursery management." },
      { q: "Can I go on to a Ph.D.?", a: "Yes. You complete a research thesis and can go on to a Ph.D. or advanced research." },
      { q: "Is there placement and start-up support?", a: "Yes: placement assistance, industry exposure and support for ventures." },
    ],
    merit: true, sport: true, syllabus: "agri/doc/syllabus/MSC vegetable ordinance.pdf",
  },
  "msc-ag-in-horticulture-in-floriculture-and-landscaping": {
    title: "M.Sc. (Ag.) Horticulture: Floriculture & Landscaping", short: "Horticulture: Floriculture & Landscaping", photo: "news/krishi4", alt: "A stall of lilies and gerberas in yellow, orange and white",
    lede: "Flowers as a crop, and landscapes as a craft.",
    about: ["The programme develops advanced knowledge and practical skill in ornamental crops and landscape systems. It joins modern technology, research and industry training to meet the growing demand for flowers and green spaces."],
    topics: list("Cut flowers, loose flowers and ornamental crops", "Greenhouse and shade-net cultivation", "Propagation, nurseries and tissue culture", "Post-harvest handling, grading and storage", "Landscape design, execution and maintenance", "Crop improvement and biotechnology", "Entrepreneurship and value chains"),
    entry: list("B.Sc. or B.Sc. (Hons.) in Agriculture or Horticulture", "At least 55% marks in aggregate"),
    outcomes: list("Know floricultural crops, nurseries and protected cultivation in depth.", "Plan, design and manage landscapes, with modern tools and software.", "Use propagation, tissue culture and other techniques to multiply and improve ornamental crops.", "Manage post-harvest handling and value addition for shelf life and quality.", "Design and conduct research, interpret data and communicate findings.", "Solve problems in flower production, landscapes and resources.", "Find business opportunities and manage floriculture enterprises."),
    careers: [{ items: list("Floriculturist", "Landscape designer", "Nursery manager", "Protected cultivation specialist", "Horticulture development officer", "Extension specialist", "Research scientist", "Floristry consultant", "Urban greening officer", "Academician", "Flori-tech entrepreneur") }],
    faq: [
      { q: "Is there field-based training?", a: "Yes: field visits, laboratory work and real projects." },
      { q: "Will I learn protected cultivation?", a: "Yes, with advanced production technology and modern floricultural practice." },
      { q: "Is there research?", a: "Yes, in specialised areas of floriculture and landscaping, in your final year." },
      { q: "Can I start my own nursery or flower business?", a: "Yes. The programme gives you the technical and business skills to run one." },
      { q: "What support is there for start-ups?", a: "Training, mentoring, and exposure to start-up and incubation opportunities." },
    ],
    merit: true, sport: true, scheme: "agri/doc/soe/SOE.Msc.Floriculture and Landscaping 25-26.pdf", syllabus: "agri/doc/syllabus/MSC floriculture and landscape Ordinance.pdf",
  },
  "phd-in-agronomy": {
    title: "Ph.D. in Agronomy", short: "Agronomy", photo: "agronomy", alt: "Three students examining seed samples beside a balance in the agronomy lab",
    lede: "Doctoral research on climate-smart crop production, precision agriculture and the care of soil and water.",
    about: ["This is advanced research for scholars who want to work at the edge of agricultural science: climate-smart crop production, precision agriculture, soil and resource management, and sustainable farming. Your original research addresses a real problem in today’s farming systems."],
    topics: list("Current trends in agronomy", "Physiology and ecology of crop growth", "Advances in weed and irrigation management", "Research methodology and data analytics", "Soil fertility and fertiliser technology", "Soil physics and water conservation", "Climate-smart farming systems"),
    entry: list(speciality, "At least 55% marks in aggregate", english),
    outcomes: list("Design, conduct and publish original agronomic studies.", "Apply climate-smart and sustainable farming to raise productivity and save resources.", "Analyse complex data with modern tools for evidence-based decisions.", "Know soil, crop and water management in depth."),
    careers: [{ items: list("Assistant professor or lecturer", "Research scientist", "Agri-policy analyst", "Subject matter specialist", "Crop consultant", "Agricultural officer", "Corporate agronomist", "Area sales manager", "Farm manager") }],
    faq: [phdLength, { q: "Is there an entrance examination?", a: "Yes. Admission is on a valid entrance score, such as CUET or an equivalent, followed by a personal interview." }, phdWork, { q: "What are the main research areas?", a: "Crop production techniques, soil fertility management, climate-resilient farming and sustainable agriculture." }, phdPartners],
    scheme: "agri/doc/soe/SOE.Ph.d Agronomy.pdf", syllabus: "agri/doc/syllabus/PhD Ordinance 2023-24 - Agronomy.pdf",
  },
  "phd-in-entomology": {
    title: "Ph.D. in Entomology", short: "Entomology", photo: "museum", alt: "Students gathered round glass cases of insect specimens at IARI",
    lede: "Doctoral research in insect science, with artificial intelligence as a special focus.",
    about: ["The programme develops high-level research skill in insect science, pest management and sustainable agriculture. It joins classical entomology to artificial intelligence, data analytics and smart agriculture: identifying insects from images, monitoring pests with sensors and drones, and forecasting outbreaks with machine learning."],
    topics: list("Agricultural and horticultural entomology", "Integrated pest management", "Insect ecology and biodiversity", "Beekeeping and sericulture", "Stored grain and household pests", "Medical and veterinary entomology", "Insect toxicology and resistance", "Biological control and biopesticides", "AI for identification, monitoring and forecasting", "Digital pest advisories for farmers"),
    entry: list("M.Sc. in Entomology or Zoology, or M.Sc. Agriculture in Entomology", "At least 55% marks in aggregate", english),
    outcomes: list("Build advanced expertise in insect science and agro-ecosystems.", "Design and carry out sustainable pest management.", "Apply AI and modern technology to monitor and forecast pests.", "Do independent research with strong analytical skill."),
    careers: [{ items: list("Scientist or researcher", "Professor or academician", "Agri-tech and AI specialist", "Government and private research laboratories", "International research organisations", "Agri start-up and innovation leader") }],
    faq: [
      { q: "Is it in line with UGC and ICAR?", a: "Yes, the programme is structured to UGC and ICAR guidelines." },
      { q: "What is distinctive about this Ph.D.?", a: "A special emphasis on AI and new technologies for agriculture." },
      { q: "Are there scholarships?", a: "The programme page says merit scholarships of up to 100% and other schemes are open to eligible students. Ask admissions for this year’s terms." },
      phdTest,
    ],
    scheme: "agri/doc/soe/SOE.Entomology Ph.d 25-26.pdf", syllabus: "agri/doc/syllabus/Ph.D. Entomology Ordinance-2025-26.pdf",
  },
  "phd-in-genetics-and-plant-breeding": {
    title: "Ph.D. in Genetics & Plant Breeding", short: "Genetics & Plant Breeding", photo: "genetics", alt: "Two students comparing seed samples in jars in the genetics and plant breeding lab",
    lede: "Doctoral research for the plant breeders and geneticists of the next generation of crops.",
    about: ["The programme gives you the knowledge and skill for modern plant breeding, genetic engineering, molecular breeding and crop improvement. Course work and research lead to a doctoral dissertation. It prepares geneticists and breeders for agricultural research, the plant breeding and seed industries, and teaching."],
    topics: list("Plant breeding systems", "Biometrical genetics", "Molecular cytogenetics", "Plant genetic resources", "Genomics in plant breeding", "Population genetics", "Crop evolution", "Designer crops"),
    entry: list(speciality, "At least 55% marks in aggregate", english),
    careers: [{ items: list("Universities and academic institutions", "National and international research bodies, such as ICAR and ICRISAT", "Biotechnology companies", "The seed industry") }],
    faq: [
      { q: "Is it in line with UGC and ICAR?", a: "Yes, it follows UGC regulations and ICAR guidelines." },
      { q: "What research facilities are there?", a: "Laboratories for molecular biology, genomics, tissue culture and biotechnology, and field trial facilities." },
      { q: "Does the programme work with industry?", a: "Yes, with agricultural research centres, seed companies and biotechnology firms, for training and internships." },
      phdTest,
    ],
    syllabus: "agri/doc/syllabus/PhD Ordinance Genetics and Plant Breeding 2023-24.pdf",
  },
  "phd-in-soil-science-and-agriculture-chemistry": {
    title: "Ph.D. in Soil Science & Agricultural Chemistry", short: "Soil Science & Agricultural Chemistry", photo: "soil", alt: "A student in a lab coat titrating a soil sample",
    lede: "Doctoral research on soil, its fertility and the chemistry beneath sustainable farming.",
    about: ["The programme covers the latest knowledge in soil science and agricultural chemistry, and gives you the chance to add to it. It prepares you to solve problems of soil, soil fertility and sustainable agriculture."],
    topics: list("Soil fertility", "Soil chemistry", "Nutrient management", "Soil pollution", "Sustainable agriculture"),
    entry: list(speciality, "At least 55% marks in aggregate", english),
    careers: [{ items: list("Soil scientist", "Agronomist", "Environmental consultant", "Researcher", "Soil pedologist", "Crop consultant", "Teaching and research institutions") }],
    faq: [
      { q: "What does the programme focus on?", a: "Advanced research in soil fertility, soil chemistry, nutrient management, soil pollution and sustainable agriculture, with modern technology and field work." },
      { q: "Is it in line with UGC and ICAR?", a: "Yes, it is structured to UGC and ICAR guidelines." },
      { q: "Are there scholarships?", a: "The programme page says merit scholarships of up to 100% are possible, depending on academic record, CUET score and sport. Ask admissions for this year’s terms." },
      phdTest,
    ],
    scheme: "assets/docs/faculty/agri/soe/PHD soil science and Agricultural chemistry SOE.pdf",
  },
  "phd-plant-pathology": {
    title: "Ph.D. in Plant Pathology", short: "Plant Pathology", photo: "mushroom", alt: "Two students examining a cluster of oyster mushrooms in the mushroom unit",
    lede: "Doctoral research into plant disease: how it spreads, how to find it and how to stop it.",
    about: ["The programme develops high-level research in plant disease diagnosis, epidemiology, host-pathogen interaction and integrated disease management. It prepares you to take on climate change, biosecurity threats and sustainable agriculture, with strong training in analysis and scientific communication."],
    topicsTitle: "Key components", topics: list("Plant disease diagnosis and management", "Host-pathogen interaction and molecular plant pathology", "Epidemiology and forecasting models", "Biotechnology and genomics in plant pathology", "Experimental design and statistical analysis", "Research methodology and scientific writing", "Molecular diagnostics and culture methods", "Integrated disease management", "Teaching, seminars and academic development", "A thesis of original, publishable research"),
    entry: list("M.Sc. (Ag.) in Plant Pathology or a related discipline", "Marks as per university and ICAR norms"),
    outcomes: list("Identify research problems, form hypotheses and do independent, high-quality research.", "Diagnose and manage plant disease with classical and molecular methods.", "Use epidemiology and forecasting models to predict disease.", "Use molecular tools, microscopy and bioinformatics.", "Develop integrated disease management that relies less on chemicals.", "Write and publish in national and international journals."),
    careers: [
      { title: "Research and teaching", items: list("Scientist at ICAR, IARI or a state agricultural university", "Assistant professor", "Research scientist", "Plant pathologist", "Disease diagnostic expert") },
      { title: "Industry and policy", items: list("R&D in agribusiness and agrochemicals", "Plant quarantine officer", "Biocontrol specialist", "Crop protection consultant", "Integrated pest management specialist", "Policy adviser in plant health") },
    ],
    faq: [phdLength, phdTest, phdWork, { q: "What are the main research areas?", a: "Diagnostics, epidemiology and host-pathogen interaction, molecular plant pathology and biotechnology, integrated disease management and sustainable crop protection." }, phdPartners],
  },
  "phd-horticulture-fruit-science": {
    title: "Ph.D. in Horticulture: Fruit Science", short: "Horticulture: Fruit Science", photo: "orchard", alt: "Guests and students planting a fruit sapling on the Kaliawas research farm",
    lede: "Doctoral research in fruit crops: better varieties, resilient orchards and less waste after harvest.",
    about: ["The programme develops high-level research in fruit production, breeding, biotechnology and post-harvest management. It prepares you to take on climate change and sustainability, with strong training in analysis and scientific writing."],
    topicsTitle: "Key components", topics: list("Pomology and fruit production systems", "Fruit breeding, genomics and biotechnology", "Post-harvest physiology and technology", "Experimental design and statistical analysis", "Research methodology and scientific writing", "Molecular and tissue culture tools", "Precision horticulture and climate-resilient technology", "Teaching, seminars and academic development", "A thesis of original, publishable research"),
    entry: list(speciality, m55),
    outcomes: list("Form research problems and hypotheses, and do independent, high-quality research.", "Improve fruit crops through breeding, genomics and biotechnology.", "Apply precision horticulture and climate-resilient methods.", "Use molecular tools, tissue culture and statistical analysis.", "Improve quality, storage and value addition after harvest.", "Write and publish in national and international journals.", "Lead in teaching, mentoring, policy and joint research."),
    careers: [{ items: list("Assistant professor", "Research scientist", "Horticulture consultant", "R&D in agribusiness and multinationals", "Policy adviser", "Section officer or junior engineer, horticulture", "Nursery expert", "Horticulturist", "Post-harvest technology expert", "High-tech orchard developer", "Precision horticulture specialist") }],
    faq: [phdLength, phdTest, phdWork, { q: "What are the main research areas?", a: "Fruit improvement through breeding, genomics and biotechnology; precision horticulture and climate resilience; post-harvest technology and value addition; and pest, disease and orchard management." }, phdPartners],
    scheme: "assets/docs/faculty/agri/soe/SOE phd  Fruit Sci.pdf", syllabus: "assets/docs/faculty/agri/syllabus/PhD_Ordinance Fruit-science 2026 (1).pdf",
  },
  "phd-horticulture-vegetable-science": {
    title: "Ph.D. in Horticulture: Vegetable Science", short: "Horticulture: Vegetable Science", photo: "cabbage", alt: "Two students checking cabbages on the research farm",
    lede: "Doctoral research on vegetables for food and nutritional security in a changing climate.",
    about: ["The programme develops high-level research in vegetable production, breeding, biotechnology and post-harvest management. It prepares you to take on food and nutritional security, climate change and sustainable production, for leading roles in teaching, research and industry."],
    topicsTitle: "Key components", topics: list("Vegetable production systems and sustainable cultivation", "Vegetable breeding, genomics and biotechnology", "Precision farming and protected cultivation", "Post-harvest physiology, storage and value addition", "Experimental design and statistical analysis", "Research methodology and scientific writing", "Molecular tools and tissue culture", "Climate-resilient, resource-efficient production", "Teaching, seminars and academic development", "A thesis of original, publishable research"),
    entry: list(speciality, m55),
    outcomes: list("Form hypotheses and do independent research in vegetable science.", "Improve vegetable crops through breeding, genomics and biotechnology.", "Apply precision farming and protected cultivation.", "Use advanced laboratory, molecular and analytical techniques.", "Improve post-harvest management and value addition.", "Write and publish in high-impact journals.", "Lead in teaching, mentoring and joint research."),
    careers: [{ items: list("Scientist at ICAR, IARI or a state agricultural university", "Assistant professor", "Research scientist", "Vegetable breeder or seed technologist", "Horticulture consultant", "R&D in agribusiness and multinationals", "Policy adviser", "Precision farming specialist", "High-tech vegetable production expert") }],
    faq: [phdLength, phdTest, phdWork, { q: "What are the main research areas?", a: "Vegetable improvement through breeding, genomics and biotechnology; precision farming and protected cultivation; post-harvest technology; and nutrient, pest and disease management." }, phdPartners],
    scheme: "assets/docs/faculty/agri/soe/SOE Ph.d Horti Vegetable 25-26.pdf", syllabus: "assets/docs/faculty/agri/syllabus/PhD vegetable science ordinance (1).pdf",
  },
  "phd-agribusiness-management": {
    title: "Ph.D. in Agribusiness Management", short: "Agribusiness Management", photo: "news/basai", alt: "Students at an agro-chemical company’s stall at BASAI 2025",
    lede: "Doctoral research on the economics of farming, food supply and rural markets.",
    about: ["The programme develops high-level research in agricultural economics, agri-value chains and food systems management. Its subjects include agribusiness strategy, rural marketing, supply chain analytics, agri-finance and food policy, with strong training in quantitative analysis and writing for policy."],
    topicsTitle: "Key components", topics: list("Agribusiness strategy and agricultural economics", "Food supply chains, logistics and value chains", "Agri-finance, rural banking and commodity markets", "Quantitative methods and econometrics", "Research methodology and scientific writing", "Digital agriculture and data-driven decisions", "Trade policy, international markets and food regulation", "Sustainable agribusiness and rural entrepreneurship", "Teaching, seminars and academic development", "A thesis of original, publishable research"),
    entry: list("MBA (Agribusiness)", "Marks as per university and ICAR norms"),
    outcomes: list("Form research problems and hypotheses, and do independent, high-quality research.", "Analyse value chains and improve supply chains with econometric tools.", "Apply digital agriculture and data to sustainable business strategy.", "Use quantitative methods, statistical modelling and research design.", "Analyse and improve agri-finance and rural markets.", "Write and publish in national and international journals.", "Lead in teaching, mentoring, policy advice and joint research."),
    careers: [
      { title: "Research and teaching", items: list("Scientist at ICAR or a state agricultural university", "Assistant professor", "Research scientist", "Food systems economist", "Supply chain research analyst", "Commodity market researcher") },
      { title: "Industry and policy", items: list("Agribusiness consultant", "R&D in agricultural multinationals", "Agricultural policy adviser", "NABARD or SFAC research officer", "Agri-finance specialist", "Agri-tech innovation lead", "Rural development expert") },
    ],
    faq: [phdLength, phdTest, { q: "What are the main research areas?", a: "Agribusiness strategy, agricultural economics and food policy; supply chains, agri-finance and commodity markets; digital agriculture; rural enterprise; and international trade and food regulation." }, { q: "Are there opportunities for research collaboration?", a: "Yes, with national institutions, international research organisations and agribusiness schools, for joint research, co-publication and exchange." }],
    scheme: "assets/docs/faculty/agri/soe/SOE.Ph.d & MBA Agribusiness .pdf",
  },
};

/** Scholarship Policy 2026-27, page 4: the table for Agricultural Sciences, among others. M.Sc. Agronomy is excluded on page 1. */
export const scholarship = {
  slabs: [{ marks: "90% and above", waiver: "100%" }, { marks: "75 to 89.99%", waiver: "50%" }, { marks: "60 to 74.99%", waiver: "25%" }],
  rule: "The waiver is on tuition only and is a total for the whole course, not a yearly amount. Seats are limited, and it is reviewed every semester.",
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const phdSteps: Named[] = [
  { term: "Register", text: onlineSteps[0].text }, { term: "Apply", text: onlineSteps[1].text },
  { term: "Entrance score", text: "Have a valid score from CUET, the university’s entrance test or an equivalent." },
  { term: "Interview", text: "Meet the faculty in a personal interview." },
  { term: "Confirm your seat", text: onlineSteps[4].text },
];
const levels = { ug: "Bachelor’s", pg: "Master’s", phd: "Doctoral" } as const;
export type Level = keyof typeof levels;

/** The official pages of these Ph.D.s give no number of years. */
const unstated = ["phd-in-entomology", "phd-in-genetics-and-plant-breeding", "phd-in-soil-science-and-agriculture-chemistry"];

export const programmes = Object.entries(pages).map(([slug, page]) => {
  const p = all.find((x) => x.id === `agri-${slug}`);
  if (!p) throw new Error(`No programme agri-${slug} in data/programmes.ts`);
  const level = p.level as Level, isPhd = level === "phd";
  const years = level === "ug" ? 4 : 2;
  const fee = page.fee ?? 75_000;
  return {
    ...page, slug, level, isPhd, href: `/agri/programmes/${slug}`, degree: p.degree,
    years: isPhd ? undefined : years,
    length: isPhd ? (unstated.includes(slug) ? "As per ICAR norms" : "3 to 6 years") : `${years} years`,
    lengthNote: isPhd ? (unstated.includes(slug) ? "Years of study" : "As per UGC and ICAR norms") : `${years * 2} semesters`,
    fee: rupees(fee),
    fees: [
      { term: "A semester", text: rupees(fee) }, { term: "A year", text: rupees(fee * 2) },
      ...(isPhd ? [] : [{ term: level === "ug" ? "All four years" : "Both years", text: rupees(fee * 2 * years) }]),
    ],
    curriculum: curricula[slug],
    steps: isPhd ? phdSteps : onlineSteps.map((s) => ({ term: s.title, text: s.text })),
    documents: [
      ...(page.syllabus ? [{ label: "Course syllabus (PDF)", href: doc(page.syllabus) }] : []),
      ...(page.scheme ? [{ label: "Examination scheme (PDF)", href: doc(page.scheme) }] : []),
    ],
  };
});
export type Programme = (typeof programmes)[number];
export const groups = (Object.keys(levels) as Level[]).map((id) => ({ id, label: levels[id], items: programmes.filter((p) => p.level === id) }));
