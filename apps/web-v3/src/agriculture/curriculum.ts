/**
 * What each programme teaches, from the official syllabus PDFs (and, for the MBA's basic courses, the
 * Ph.D. in Agribusiness and the Ph.D. in Soil Science, the official examination schemes, which are scans).
 * Postgraduate courses are grouped as the syllabus groups them, not by semester: the schemes move some
 * courses between semesters from year to year.
 *
 * A course is "Name|lectures+practical credits". A leading * marks a compulsory course.
 */
export type Group = { title: string; note?: string; total?: string; courses: string[] };
export type Curriculum = { intro: string; credits: { term: string; text: string }[]; groups: Group[]; rules?: string[] };

const common: Group = { title: "Common courses", note: "Taken by every postgraduate student.", total: "5 credits", courses: [
  "Library and information services|0+1", "Technical writing and communication skills|0+1", "Intellectual property and its management in agriculture|1+0",
  "Basic concepts in laboratory techniques|0+1", "Agricultural research, research ethics and rural development programmes|1+0",
] };
const masterCredits = [
  { term: "Major courses", text: "20" }, { term: "Minor courses", text: "8" }, { term: "Supporting courses", text: "6" },
  { term: "Common courses", text: "5" }, { term: "Seminar", text: "1" }, { term: "Research", text: "30" }, { term: "Total", text: "70" },
];
const doctorCredits = [
  { term: "Major courses", text: "12" }, { term: "Minor courses", text: "6" }, { term: "Supporting courses", text: "5" },
  { term: "Seminars", text: "2" }, { term: "Doctoral research", text: "75" }, { term: "Total", text: "100" },
];
const split = (courses: string[]): Group[] => [
  { title: "Compulsory major courses", courses: courses.filter((c) => c[0] === "*") },
  { title: "Major courses to choose from", courses: courses.filter((c) => c[0] !== "*") },
];
const master = (...courses: string[]): Curriculum => ({
  intro: "The degree is 70 credits over four semesters: major courses in your subject, minor and supporting courses from related ones, five short common courses, a seminar and a research thesis.",
  credits: masterCredits, groups: [...split(courses), common],
});
const doctor = (...courses: string[]): Curriculum => ({
  intro: "The degree is 100 credits: 25 of course work and seminars, then 75 of doctoral research leading to a thesis.",
  credits: doctorCredits, groups: split(courses),
});

export const curricula: Record<string, Curriculum> = {
  "bsc-in-agriculture": {
    intro: "Eight semesters under the 2025-26 syllabus: six of courses, one of electives you choose, and one spent in villages and industry. Every course is marked out of 100.",
    credits: [
      { term: "Semester 1", text: "21" }, { term: "Semester 2", text: "21" }, { term: "Semester 3", text: "21" }, { term: "Semester 4", text: "21" },
      { term: "Semester 5", text: "22" }, { term: "Semester 6", text: "21" }, { term: "Semester 7", text: "20" }, { term: "Semester 8", text: "20" },
    ],
    groups: [
      { title: "Semester 1", total: "21 credits", note: "Choose two skill enhancement courses. Deeksharambh, NCC or NSS and mathematics are extra to the 21 credits; mathematics is only for those who need it.", courses: [
        "Deeksharambh (induction and foundation course)|0+2", "Rural sociology and educational psychology|2+0", "Fundamentals of agronomy|2+1", "Fundamentals of soil science|2+1", "Fundamentals of horticulture|2+1",
        "Farming based livelihood systems|2+1", "Communication skills|1+1", "Artificial intelligence for everyone|2+0", "National Cadet Corps or National Service Scheme I|0+1", "Introductory mathematics (if needed)|1+0",
        "Skill course I: biofertiliser and biopesticide production, production technology of bioagents, or soil, plant and water testing|0+2",
        "Skill course II: mushroom production, piggery production, or floriculture and landscaping|0+2",
      ] },
      { title: "Semester 2", total: "21 credits", note: "Choose two skill enhancement courses.", courses: [
        "Soil fertility management|2+1", "Fundamentals of entomology|2+1", "Livestock and poultry management|1+1", "Fundamentals of plant pathology|2+1", "Environmental studies and disaster management|2+1",
        "Personality development|1+1", "National Cadet Corps or National Service Scheme II|0+1",
        "Skill course III: seed production and testing, poultry production, or commercial horticulture|0+2", "Skill course IV: post-harvest processing, agricultural waste management, or commercial sericulture|0+2",
      ] },
      { title: "Semester 3", total: "21 credits", note: "Choose one skill enhancement course.", courses: [
        "Principles of genetics|2+1", "Crop production technology I (kharif crops)|1+2", "Production technology of fruit and plantation crops|1+1", "Fundamentals of extension education|1+1", "Fundamentals of nematology|1+1",
        "Principles and practices of natural farming|1+1", "Entrepreneurship development and business communication|2+1", "Physical education, first aid, yoga practices and meditation|0+2",
        "Skill course V: beneficial insects farming, food processing, or organic production technology|0+2",
      ] },
      { title: "Semester 4", total: "21 credits", note: "Choose one skill enhancement course. You can leave after the second year with a UG Diploma, once you have finished 10 weeks of internship and 10 credits of online courses.", courses: [
        "Agricultural informatics and artificial intelligence|2+1", "Crop production technology II (rabi crops)|1+2", "Principles of agricultural economics and farm management|2+0", "Farm machinery and power|1+1", "Water management|1+1",
        "Problematic soils and their management|1+1", "Basics of plant breeding|2+1", "Production technology of vegetables and spices|1+1", "Skill course VI: plantation crop production and processing, or video production|0+2",
      ] },
      { title: "Semester 5", total: "22 credits", courses: [
        "Introduction to agro-meteorology|1+1", "Fundamentals of crop physiology|2+1", "Pest management in crops and stored grains|2+1", "Diseases of field and horticultural crops and their management|2+1", "Crop improvement I (kharif crops)|1+1",
        "Weed management|1+1", "Ornamental crops, medicinal and aromatic plants, and landscaping|1+1", "Introductory agroforestry|1+1", "Agricultural marketing and trade|2+1",
      ] },
      { title: "Semester 6", total: "21 credits", courses: [
        "Fundamentals of agricultural biotechnology|2+1", "Basic and applied agricultural statistics|2+1", "Crop improvement II (rabi crops)|1+1", "Renewable energy in agriculture and allied sectors|1+1", "Dryland and rainfed agriculture, and watershed management|1+1",
        "Agricultural microbiology and phytoremediation|1+1", "Agricultural finance and cooperation|1+1", "Essentials of plant biochemistry|2+1", "Fundamentals of seed science and technology|1+1",
      ] },
      { title: "Semester 7", total: "20 credits", note: "Choose five electives.", courses: [
        "Agribusiness management|3+1", "Management of natural resources|3+1", "Agrochemicals|3+1", "Agricultural journalism|3+1", "Landscaping|3+1", "Commercial plant breeding|3+1", "Food safety and standards|3+1", "Bioformulation and nanoformulation|3+1",
        "Biopesticides and biofertilisers|3+1", "System simulation and agro-advisory|3+1", "Hi-tech horticulture|3+1", "Protected cultivation|3+1", "Climate resilient agriculture|3+1", "Biotechnology of crop improvement|3+1",
        "Geoinformatics, remote sensing and precision farming|3+1", "Micropropagation technologies|3+1", "Commercial seed production|3+1", "Organic farming and conservation agriculture|3+1", "Food science and nutrition|3+1", "Post-harvest technology and value addition|3+1",
      ] },
      { title: "Semester 8", total: "20 credits", note: "Student READY: 20 weeks of Rural Agricultural Work Experience and Agro-industrial Attachment, or experiential learning, hands-on training, project work or an internship. The RAWE plan is 8 weeks in a village, 5 with a university unit, KVK or research station, 2 in a plant clinic and 3 in industry, with a week of orientation before and a week for the report after.", courses: ["Student READY|0+20"] },
    ],
  },
  "mba-in-agri-business": {
    intro: "The degree is 70 credits over four semesters, with five more for common courses. Taught courses are marked out of 100: 70 in the final examination and 30 during the semester.",
    credits: [{ term: "Major courses", text: "20" }, { term: "Minor courses", text: "8" }, { term: "Supporting courses", text: "6" }, { term: "Seminar", text: "1" }, { term: "Summer internship", text: "10" }, { term: "Project", text: "20" }, { term: "Common courses", text: "5" }],
    groups: [
      { title: "Major courses", total: "20 credits", courses: ["Principles of management and organisational behaviour|3+0", "Managerial accounting and control|3+0", "Applied agribusiness economics|2+0", "Human resource management for agricultural organisations|2+0", "Production and operations management|2+0", "Agricultural and food marketing management I|2+0", "Agricultural and food marketing management II|2+0", "Agri supply chain management|2+0", "International trade for agricultural products|2+0"] },
      { title: "Minor courses to choose from", total: "8 credits", courses: ["Food technology and processing management|3+0", "Rural marketing|3+0", "Fertiliser technology and management|3+0", "Management of agro-chemical industry|3+0", "Seed production technology management|3+0", "Technology management for livestock products|3+0", "Fruit production and post-harvest management|3+0", "Farm power and machinery management|2+0", "Food retail management|2+0", "Management of agricultural input marketing|2+0", "Feed business management|2+0", "Management of veterinary hospitals|2+0", "Poultry and hatchery management|2+0", "Management of floriculture and landscaping|2+0", "Risk management in agribusiness|2+0", "Management of agribusiness cooperatives|2+0", "Business analytics for agriculture|2+0", "Dairy business management|2+0", "Agri extension management|2+0", "Renewable energy sources management|2+0", "Quality management for agribusiness|2+0", "Advertising and brand management|2+0", "Agri infrastructure and warehousing management|2+0", "Contract farming|2+0", "Human resource competence and capacity building systems|2+0", "Agri commodity markets and futures trading|2+0"] },
      { title: "Supporting courses", total: "6 credits", courses: ["Strategic management for agribusiness enterprises|2+0", "Operations research|2+0", "Financial management in agribusiness|2+0"] },
      { title: "Internship and project", total: "30 credits", note: "The internship is six to eight weeks in a company, after the second semester. The project is chosen with your adviser, and an outside examiner holds the viva.", courses: ["Communication for management and agribusiness|3+0", "Research methodology for agribusiness management|3+0", "Summer training or industrial attachment|0+4", "Computer applications for agribusiness|3+0", "Project management and agribusiness entrepreneurship|3+0", "Agribusiness environment and policy|2+0", "Agribusiness laws and ethics|2+0", "Project work|0+10"] },
      common,
    ],
  },
  "msc-ag-in-agronomy": master("*Modern concepts in crop production|3+0", "*Principles and practices of soil fertility and nutrient management|2+1", "*Principles and practices of weed management|2+1", "*Principles and practices of water management|2+1", "Conservation agriculture|1+1", "Agronomy of major cereals and pulses|2+0", "Agronomy of oilseed, fibre and sugar crops|2+1", "Agronomy of medicinal, aromatic and underutilised crops|2+1", "Agronomy of fodder and forage crops|2+1", "Agrostology and agroforestry|2+1", "Cropping system and sustainable agriculture|2+0", "Dryland farming and watershed management|2+1", "Principles and practices of organic farming|2+1"),
  "msc-ag-in-agronomy-entomology": master("*Insect morphology|2+1", "*Insect anatomy and physiology|2+1", "*Insect taxonomy|1+2", "*Insect ecology|2+1", "*Biological control of insect pests and weeds|2+1", "*Toxicology of insecticides|2+1", "Host plant resistance|1+1", "*Concepts of integrated pest management|2+0", "*Pests of field crops|2+1", "*Pests of horticultural and plantation crops|2+1", "*Post-harvest entomology|1+1", "Insect vectors of plant pathogens|1+1", "Principles of acarology|1+1", "Vertebrate pest management|1+1", "Techniques in plant protection|0+1", "Apiculture|2+1", "Sericulture|2+1", "Lac culture|2+1", "Molecular approaches in entomology|2+1", "Plant quarantine, biosafety and biosecurity|1+1", "Edible and therapeutic insects|1+1", "Medical and veterinary entomology|1+1", "Forest entomology|1+1"),
  "msc-ag-in-genetics-and-plant-breeding": master("*Principles of genetics|2+1", "*Principles of plant breeding|2+1", "*Fundamentals of quantitative genetics|2+1", "Varietal development and maintenance breeding|1+1", "Principles of cytogenetics|2+1", "*Molecular breeding and bioinformatics|2+1", "Breeding for quality and special traits|2+1", "Mutagenesis and mutation breeding|2+1", "Hybrid breeding|2+1", "Seed production and certification|1+1", "Crop breeding I (kharif crops)|2+1", "Crop breeding II (rabi crops)|2+1", "Breeding vegetable crops|2+1", "Breeding fruit crops|2+1", "Breeding for stress resistance and climate change|2+1", "Germplasm characterisation and evaluation|1+1", "Genetic enhancement for plant genetic resource utilisation|1+1"),
  "msc-ag-in-soil-science-and-ag-chemistry": master("*Soil physics|2+1", "*Soil fertility and fertiliser use|2+1", "*Soil chemistry|2+1", "*Soil mineralogy, genesis and classification|2+1", "Soil erosion and conservation|2+1", "Soil biology and biochemistry|2+1", "Radioisotopes in soil and plant studies|1+1", "Soil, water and air pollution|2+1", "Remote sensing and GIS techniques for soil and crop studies|2+1", "Analytical techniques and instrumental methods in soil and plant analysis|0+2", "Management of problematic soils and water|1+1", "Land degradation and restoration|1+0", "Soil survey and land use planning|2+0", "Introduction to nanotechnology|2+1"),
  "msc-ag-in-plant-pathology": master("*Mycology|2+1", "*Plant virology|2+1", "*Plant pathogenic prokaryotes|2+1", "*Plant nematology|2+1", "*Principles of plant pathology|2+1", "Techniques in detection and diagnosis of plant diseases|0+2", "Principles of plant disease management|2+1", "Epidemiology and forecasting of plant diseases|1+0", "Disease resistance in plants|2+0", "Ecology of soil-borne plant pathogens|1+1", "Chemicals and botanicals in plant disease management|2+1", "Detection and management of seed-borne pathogens|2+1", "Biological control of plant diseases|1+1", "Integrated disease management|2+1", "Diseases of field and medicinal crops|2+1", "Diseases of fruits, plantation and ornamental crops|2+1", "Diseases of vegetable and spice crops|2+1", "Post-harvest diseases|2+1", "Plant quarantine and regulatory measures|1+0"),
  "msc-ag-in-horticulture-fruit-science": master("*Tropical fruit production|2+1", "*Sub-tropical and temperate fruit production|2+1", "*Propagation and nursery management for fruit crops|2+1", "*Breeding of fruit crops|2+1", "Systematics of fruit crops|2+1", "Canopy management in fruit crops|1+1", "Growth and development of fruit crops|2+1", "Nutrition of fruit crops|2+1", "Biotechnology of fruit crops|2+1", "Organic fruit culture|2+1", "Export oriented fruit production|2+1", "Climate management in horticultural production|1+0", "Minor fruit production|2+1"),
  "msc-ag-in-horticulture-vegetable-science": master("*Production technology of cool season vegetable crops|2+1", "*Production technology of warm season vegetable crops|2+1", "*Growth and development of vegetable crops|2+1", "*Principles of vegetable breeding|3+0", "*Breeding of self-pollinated vegetable crops|2+1", "Breeding of cross-pollinated vegetable crops|2+1", "Protected cultivation of vegetable crops|1+1", "Seed production of vegetable crops|2+1", "Production of underutilised vegetable crops|2+1", "Systematics of vegetable crops|1+1", "Organic vegetable production|1+1", "Production of spice crops|2+1", "Processing of vegetable crops|1+1", "Post-harvest management of vegetable crops|2+1"),
  "msc-ag-in-horticulture-in-floriculture-and-landscaping": master("*Systematics of ornamental plants|2+1", "*Breeding of ornamental plants|2+1", "*Commercial production of cut flowers|2+1", "*Commercial production of loose flowers|2+1", "*Ornamental gardening and landscaping|2+1", "Indoor plants and interiorscaping|1+1", "Nursery management in ornamental plants|2+1", "Turf grass management|2+1", "Value addition in floriculture|2+1", "Protected cultivation of flower crops|2+1", "CAD for landscaping|1+2", "Seed production in flower crops|1+1"),
  "phd-in-agronomy": doctor("*Current trends in agronomy|3+0", "Recent trends in crop growth and productivity|2+1", "Irrigation management|2+1", "Recent trends in weed management|2+0", "Integrated farming systems for sustainable agriculture|2+0", "Soil conservation and watershed management|2+1", "Stress crop production|2+1", "*Research and publication ethics|2+0"),
  "phd-in-entomology": doctor("*Insect phylogeny and systematics|1+2", "*Insect physiology and nutrition|2+1", "*Insect ecology and diversity|2+1", "Insect behaviour|1+1", "*Bio-inputs for pest management|2+1", "*Insect toxicology and residues|2+1", "Plant resistance to insects|1+1", "Acarology|1+1", "Molecular entomology|1+1", "Integrated pest management|2+0"),
  "phd-in-genetics-and-plant-breeding": doctor("*Advances in plant breeding systems|3+0", "Advances in biometrical genetics|2+1", "Molecular cytogenetics for crop improvement|2+0", "Plant genetic resources, conservation and utilisation|2+0", "*Genomics in plant breeding|3+0", "Population genetics|2+0", "Crop evolution|3+0", "Breeding designer crops|1+1", "*Intellectual property rights and regulatory mechanism (e-course)|1+0"),
  "phd-in-soil-science-and-agriculture-chemistry": {
    ...doctor("Recent trends in soil physics|2+0", "Modern concept in soil fertility|2+0", "*Physical chemistry of soil|2+0", "*Soil genesis and micromorphology|2+0", "Biochemistry of soil organic matter|2+0", "Soil resource management|3+0", "Modelling of soil plant system|2+0", "Clay mineralogy|2+1", "Recent trends in soil microbial biodiversity|2+1"),
    rules: ["The pass mark is 60%, with a minimum passing grade of 6.00 in each course.", "You need an overall grade point average of at least 6.50 to continue and to take the degree.", "An outside expert conducts the comprehensive oral examination."],
  },
  "phd-horticulture-fruit-science": doctor("*Innovative approaches in fruit breeding|3+0", "*Modern trends in fruit production|3+0", "Recent developments in growth regulation|3+0", "*Advanced laboratory techniques|1+2", "Arid and dry land fruit production|2+0", "Abiotic stress management in fruit crops|2+1", "Biodiversity and conservation of fruit crops|2+1", "Smart fruit production|2+0"),
  "phd-horticulture-vegetable-science": doctor("*Recent trends in vegetable production|3+0", "*Advances in breeding of vegetable crops|3+0", "Abiotic stress management in vegetable crops|2+1", "Seed certification, processing and storage of vegetable crops|2+1", "Breeding for special traits in vegetable crops|2+0", "Biodiversity and conservation of vegetable crops|2+1", "Biotechnological approaches in vegetable crops|2+1", "Advanced laboratory techniques for vegetable crops|1+2"),
  "phd-agribusiness-management": {
    ...doctor(),
    groups: [
      { title: "Major courses", total: "12 credits", courses: ["Econometrics for agribusiness|2+1", "Research methods I|2+1", "Agri input and output marketing|2+1", "Research methods II|2+1"] },
      { title: "Minor courses", total: "6 credits", courses: ["Natural resource management|2+0", "Knowledge management|2+0", "Value chain management in agribusiness|2+0"] },
      { title: "Supporting courses", courses: ["International food and agribusiness|2+0", "Communication for management teachers|0+2"] },
    ],
    rules: ["The minimum passing grade in a course is 6.00.", "You need an overall grade point average of at least 6.50 to continue and to take the degree.", "Submitting the thesis and defending it in a viva are compulsory."],
  },
};
