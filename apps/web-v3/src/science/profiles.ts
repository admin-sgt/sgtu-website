/**
 * Each person's record, from their profile on sgtuniversity.ac.in/science/professors, read 29 Dec 2026, in plain
 * English. Keyed by slug; faculty.ts has the name, post, department and photograph. Where a profile contradicts
 * itself, the figure in its table is used. Only university e-mail addresses are given.
 */
export type Profile = { years?: string; papers?: string; meetings?: string; awards?: string; mail?: string; degrees: string[]; bio: string[]; teaches: string[]; researches?: string[] };
const at = (name: string) => `${name}@sgtuniversity.org`;

export const profiles: Record<string, Profile> = {
  "dr-mukesh-kumar": {
    years: "14 years", papers: "26", meetings: "30", mail: at("mukesh.kumar"), degrees: ["Postdoctoral research, IISc Bangalore", "Ph.D., IIT Kharagpur", "M.Tech.", "M.Sc."],
    bio: ["Dr. Mukesh Kumar heads the Department of Physics. Earlier posts were at the Dr. B. R. Ambedkar National Institute of Technology, Jalandhar, and in materials engineering at the Indian Institute of Science, Bangalore.", "Current research covers nickel-based alloys and composites for industry, magnetic nanomaterials for biomedicine, and 2D materials for storing energy. The record includes more than twenty papers and three patents. Dr. Kumar is president of the university’s OPTICA section."],
    teaches: ["Solid state physics", "Quantum mechanics", "Electronics", "Physics of nanomaterials"], researches: ["Thin film processing and characterisation", "Nanocrystalline Ni and TiN matrix nanocomposites", "Magnetic hyperthermia", "2D materials"],
  },
  "dr-sunanda": {
    years: "8.4 years", papers: "31", meetings: "21", mail: at("sunanda"), degrees: ["Ph.D., Physics and Materials Science, JUIT Waknaghat", "M.Sc. Physics, Himachal Pradesh University"],
    bio: ["Dr. Sunanda has taught physics at SGT University since April 2017, and is Deputy Dean for External Affairs. Research interests include chalcogenide glasses and thin films, and their structural, optical and thermal properties.", "Dr. Sunanda is a life member of the Materials Research Society of India and a member of OPTICA, and reviews for several journals."],
    teaches: ["Materials science", "Atomic and molecular physics"], researches: ["Materials science", "Atomic and molecular physics", "Chalcogenide glasses and thin films"],
  },
  "dr-chandra-mouli-pandey": {
    years: "10 years", papers: "52", meetings: "15", awards: "4", mail: at("chandramouli_fosc"), degrees: ["Ph.D. Chemistry, Banaras Hindu University, with CSIR–National Physical Laboratory"],
    bio: ["Dr. Chandra Mouli Pandey develops biosensors: point-of-care devices that detect cancer biomarkers, wearable sensors for diagnosis without a needle, and sensors that power themselves.", "Before joining SGT University, Dr. Pandey held a DST-INSPIRE Faculty Fellowship and a Dr. D. S. Kothari Postdoctoral Fellowship. The work has been cited over 2,000 times, with an h-index of 26, and Dr. Pandey is the author of Biosensors: Fundamentals and Applications (De Gruyter, Berlin).", "Dr. Pandey is on the editorial boards of Scientific Reports and Applied Biochemistry and Biotechnology."],
    teaches: ["Organic and analytical chemistry", "Nanomaterials", "Materials chemistry"], researches: ["Nanomaterials", "Biosensors", "Point-of-care diagnostics", "Microfluidics"],
  },
  "dr-sneh-lata": {
    years: "15+ years", papers: "10", meetings: "20", mail: at("snehlata_fosc"), degrees: ["Ph.D. Organic Chemistry, Panjab University, Chandigarh (CSIR Fellow)"],
    bio: ["Dr. Sneh Lata joined in November 2020 after eleven years in the pharmaceutical industry, working on process development for new chemical entities. Research now runs in the university’s Central Synthetic Chemistry Lab, with several pharmaceutical companies.", "Two funded projects are under way: novel ULK1 inhibitors for resistant cancers, a BIRAC project of ₹99 lakh, of which SGT’s share is ₹26.5 lakh; and selective ROCK2 degraders for chronic obstructive pulmonary disease, a SERB-CRG grant of ₹47.5 lakh as principal investigator.", "Dr. Sneh Lata also advises industry on organic synthesis for drug intermediates and impurities."],
    teaches: ["Drug design and discovery", "Organic reactions and mechanisms", "Photochemistry and pericyclic reactions", "Electrochemistry and reaction kinetics", "Fundamentals of inorganic chemistry", "Analytical chemistry"], researches: ["Drug discovery", "API process development", "Custom synthesis", "Phosphorus-based ligands for catalysis", "Green approaches to cross-coupling reactions", "Molecular docking for drug design"],
  },
  "dr-nutan-sharma": {
    years: "10.5 years", papers: "21", meetings: "20", mail: at("nutansharma_fps"), degrees: ["Ph.D. Organic Chemistry, University of Delhi", "Postdoctoral research, University of Delhi, 2015–2018"],
    bio: ["Dr. Nutan Sharma joined SGT University in February 2018, became Associate Professor in April 2022, and heads IARC. An extramural project under SERB-TARE, worth ₹18.3 lakh, has been completed.", "Dr. Sharma has supervised two Ph.D. theses and six M.Sc. dissertations, and is a life member of the Chemical Research Society of India and a member of the Royal Society of Chemistry and the American Chemical Society."],
    teaches: ["Reaction mechanisms in organic chemistry", "Organic spectroscopy"], researches: ["Heterocyclic chemistry", "Green chemistry", "Medicinal chemistry"],
  },
  "dr-divya-sareen": {
    years: "8.5 years", papers: "15", meetings: "28", mail: at("divyasareen_fosc"), degrees: ["Ph.D. Inorganic Chemistry, Guru Nanak Dev University, Amritsar", "M.Sc. (Honours) Chemistry", "B.Sc. (Honours) Chemistry", "NET, Chemical Sciences"],
    bio: ["Dr. Divya Sareen has taught at SGT University since December 2021, after postdoctoral research in organic and supramolecular chemistry at Kangwon National University, South Korea.", "The research is on designing and making molecules that change colour or fluoresce when they meet their target. Dr. Sareen is a life member of the Chemical Research Society of India and a member of the American Chemical Society."],
    teaches: ["Inorganic chemistry", "Coordination chemistry", "Spectroscopic techniques", "Bio-inorganic chemistry"], researches: ["Molecular probes", "Switches and sensors", "Fluorescent imaging of biomarkers"],
  },
  "dr-navjot-kaur": {
    years: "6 years", papers: "14", meetings: "15", mail: at("navjot_fosc"), degrees: ["Ph.D., Panjab University, Chandigarh", "M.Tech. Polymer Science", "M.Sc. (Hons.) Chemistry", "CSIR-NET and GATE"],
    bio: ["Dr. Navjot Kaur has taught at SGT University since July 2022. Dr. Kaur is a member of the American Chemical Society and co-adviser of its International Student Chapter here."],
    teaches: ["Physical chemistry"], researches: ["Computational nanoscience"],
  },
  "dr-pradeep-malik": {
    years: "11 years", papers: "18", meetings: "30", mail: at("pradeep_fosc"), degrees: ["Ph.D., IIT Roorkee", "M.Sc. and B.Sc. Mathematics, Chaudhary Charan Singh University, Meerut", "NET, 2007, and CSIR research fellow, 2008–2012"],
    bio: ["Dr. Pradeep Malik heads the Department of Mathematics and teaches applied mathematics from undergraduate to Ph.D. level.", "Dr. Malik organises workshops on research methodology and mathematical tools for research, one of them recognised by Elsevier, and is a member of The Mathematics Consortium, India."],
    teaches: ["Applied mathematics"], researches: ["Special functions and orthogonal polynomials", "Fractional calculus", "Operator theory", "Mathematical modelling"],
  },
  "mr-ritavan": {
    years: "10 years", papers: "13", meetings: "15", awards: "2", degrees: ["Master’s in Mathematics (MVA), École Normale Supérieure Paris-Saclay", "Sophie Germain scholarship, Fondation Mathématique Jacques Hadamard"],
    bio: ["Mr. Ritavan is founder and chief executive of Bavarian Tiger Ventures, with a background in mathematics and machine learning.", "Earlier roles include Chief Technology Officer at Heimkapital, a German asset manager, and work on enterprise AI products with the Hoffmann Group and the Horváth Group. Mr. Ritavan has been featured in Forbes and The AI Journal, and is adjunct faculty at the Munich University of Digital Technologies and Applied Sciences."],
    teaches: ["Data science and machine learning", "Data-driven value creation", "Quantitative business methods", "FinTech and PropTech strategy"], researches: ["AI for business value creation", "Predictive analytics"],
  },
  "dr-ashish-tiwari": {
    years: "8 years", papers: "8", meetings: "25", mail: at("ashish_fosc"), degrees: ["Ph.D., IIT Roorkee", "M.Tech., IIT Madras", "M.Sc. Mathematics", "CSIR-NET and GATE"],
    bio: ["Dr. Ashish Tiwari works in applied mathematics and scientific computing: mathematical modelling, fluid dynamics, shock waves and nonlinear partial differential equations.", "Eight papers have appeared in journals indexed in SCI and Scopus. Dr. Tiwari works in MATLAB, Maple, Mathematica, R, C++ and Python."],
    teaches: ["Linear and abstract algebra", "Real and complex analysis", "Engineering mathematics", "Differential equations", "Numerical methods and scientific computing", "Statistics and data science", "MATLAB and Python"], researches: ["Nonlinear and hyperbolic partial differential equations", "Shock wave theory", "Riemann problems", "Conservation laws", "Symmetry reduction and exact solutions"],
  },
  "dr-sonu-mehla": {
    years: "7 years", papers: "3", awards: "3", mail: at("sonu_fabs"), degrees: ["Ph.D., University of Delhi, 2019", "M.Phil. and M.Sc. Mathematics, M.D.U. Rohtak", "B.Sc. with Computer Science, M.D.U. Rohtak"],
    bio: ["Dr. Sonu Mehla joined SGT University in August 2024, after posts at Gurugram University, K. R. Mangalam University and the Netaji Subhas Institute of Technology, Delhi.", "The doctoral work was on how discontinuous waves evolve and interact in hyperbolic quasilinear systems."],
    teaches: ["Abstract and linear algebra", "Real and complex analysis", "Engineering mathematics", "Applied mathematics", "Statistics for computing"], researches: ["Shock wave dynamics", "Partial differential equations", "Hyperbolic quasilinear systems"],
  },
  "dr-rekha": {
    years: "7 years", papers: "8", meetings: "20", degrees: ["Ph.D. Mathematics, Amity University Haryana"],
    bio: ["Dr. Rekha’s research is in computational fluid dynamics, with papers in journals that include Computational and Applied Mathematics and the International Journal of Sediment Research.", "Dr. Rekha also mentors students in research, careers and further study."],
    teaches: ["Applied mathematics"], researches: ["Computational fluid dynamics"],
  },
  "dr-manisha-yadav": {
    years: "1.5 years", papers: "4", meetings: "15", awards: "1", mail: at("manisha_sbas"), degrees: ["Ph.D. Applied Mathematics, 2025"],
    bio: ["Dr. Manisha Yadav received the Best Ph.D. Thesis Award in 2025 for work on nonlinear dynamical systems and mathematical modelling, particularly in ecological systems.", "Dr. Yadav has contributed two book chapters, and has three patent applications on machine learning and healthcare monitoring."],
    teaches: ["Calculus", "Differential equations", "Operations research", "Probability and statistics", "Analysis"], researches: ["Mathematical modelling", "Dynamical systems", "Chaos theory", "Bifurcation analysis"],
  },
  "dr-lalit-mohan-joshi": {
    papers: "7", meetings: "11", awards: "2", mail: at("lalit_sbas"), degrees: ["Ph.D. Statistics, University of Delhi", "M.Sc. Statistics, Kumaun University, Nainital"],
    bio: ["Dr. Lalit Mohan Joshi applies statistical models and machine learning to real data from public health, psychology and large sample surveys.", "Dr. Joshi held a DST-INSPIRE Fellowship, and won the Vice Chancellor’s Gold Medal of Kumaun University for first rank in M.Sc. Statistics. Tools of the trade are R, Python, SPSS and LaTeX. Away from work, Dr. Joshi writes poetry."],
    teaches: ["Statistical methods and inference", "Biostatistics", "Regression analysis", "Machine learning and data science", "Design of experiments", "Sampling techniques"], researches: ["Statistical modelling", "Survey data analysis", "Machine learning", "Applied statistics"],
  },
  "dr-amit": {
    years: "4 years", papers: "8", meetings: "7", mail: at("amit_sbas"), degrees: ["Ph.D. and M.Sc. Mathematical Science", "CSIR JRF"],
    bio: ["Dr. Amit Kumar works on fractals and chaos, and on what they offer cryptography and image processing. In class, the aim is clear concepts, analytical thinking and the skill to solve problems."],
    teaches: ["Real and complex analysis", "Functional analysis", "Differential and integral equations", "Linear algebra", "Mathematical statistics", "Numerical analysis"], researches: ["Fractal theory", "Chaos theory", "Cryptography", "Image processing"],
  },
  "ms-deepika-kapoor": {
    years: "2 years", meetings: "7", mail: at("deepika_fosc"), degrees: ["M.Sc. Mathematics, M.D.U. Rohtak", "CSIR-NET, all-India rank 47", "Pursuing a Ph.D., SGT University"],
    bio: ["Ms. Deepika Kapoor has taught in the Department of Mathematics since August 2023, and before that in schools and at DPG Degree College."],
    teaches: ["Linear algebra", "Real and complex analysis", "Ordinary differential equations", "Numerical analysis", "Group theory", "Metric spaces", "Advanced Excel"], researches: ["Functional analysis", "Pure mathematics", "Real analysis", "Metric spaces"],
  },
  "dr-vikram-mor": {
    years: "9 years", papers: "25", meetings: "20", mail: at("vikram_fps"), degrees: ["Ph.D. and M.Sc. Environmental Science, M.D.U. Rohtak", "UGC-NET, 2014"],
    bio: ["Dr. Vikram Mor studies aerosols and their effect on light and climate, along with air quality, groundwater and the risks to health. The record includes over 25 papers, a book, four book chapters and two patents.", "A former head of the department, Dr. Mor is the university’s Deputy Proctor, guides three Ph.D. scholars and has supervised ten postgraduate dissertations."],
    teaches: ["Air pollution", "Meteorology and climatology", "Biodiversity conservation", "Analytical techniques"], researches: ["Air pollution", "Optical properties of atmospheric aerosols", "Aerosol radiative forcing", "Climate change"],
  },
  "dr-archana-chaudhary": {
    years: "20 years", papers: "30", meetings: "30", mail: at("archanac_fosc"), degrees: ["Ph.D. Zoology, Agra University", "M.Phil.", "M.Sc.", "B.Ed."],
    bio: ["Dr. Archana Chaudhary heads the university’s Cell for Holistic and Sustainable Development, and is an Innovation Ambassador of the Ministry of Education’s Innovation Cell and AICTE.", "Dr. Chaudhary was earlier Associate Director of the Internal Quality Assurance Cell, has worked with the UNESCO Bioethics Unit at SGT University, and has written and edited several books."],
    teaches: ["Environmental toxicology", "Biochemistry", "Ethics"], researches: ["Environmental toxicology", "Health effects of pesticides", "Environmental ethics"],
  },
  "mr-niladri-sekhar-roy": {
    years: "11 years", papers: "3", meetings: "9", mail: at("niladri_fosc"), degrees: ["M.Phil. and M.Sc. Environmental Science, Jiwaji University, Gwalior"],
    bio: ["Mr. Niladri Sekhar Roy has taught at SGT University since December 2020, after teaching elsewhere and a year in environmental consultancy. The published work is on waste management and wetland conservation.", "Mr. Roy is a life member of the Society for Environment and Sustainable Development, and helps to run the university’s cultural events."],
    teaches: ["Ecology and biodiversity", "Natural resources and conservation", "Environmental pollution", "Waste management", "Disaster management", "Environmental impact assessment", "Environmental legislation and policies"], researches: ["Biodiversity conservation", "Forest conservation", "Municipal solid waste management"],
  },
  "prof-dr-bhoopesh-kumar-sharma": {
    years: "19 years", papers: "45", meetings: "60+", awards: "8", mail: at("bhoopesh_fosc"), degrees: ["Ph.D. and M.Sc. Forensic Science", "M.Sc. Chemistry", "PG programme in Cyber Security", "PG Diploma in Forensic Accounting"],
    bio: ["Prof. (Dr.) Bhoopesh Kumar Sharma has taught, researched and led in forensic science for over 19 years, and is the faculty’s officiating dean. Earlier posts were at Amity University Dubai, as Programme Leader for Forensic Science for almost nine years, and at Amity University, Noida, for six.", "As Associate Director of the Internal Quality Assurance Cell, Prof. Sharma contributed to SGT University’s NAAC A+ grade in its first cycle.", "The record includes over 45 papers, 12 patents filed in forensic science and crime scene investigation, and more than 350 student dissertations and projects supervised."],
    teaches: ["Crime scene investigation", "Forensic ballistics", "Forensic chemistry", "Questioned document examination", "Fingerprinting", "AI in forensic investigations", "Smart device forensics"], researches: ["AI in forensics", "Forensic ballistics", "Questioned document analysis", "Fingerprinting", "New technology in forensic science"],
  },
  "dr-mandeep-kaur": {
    years: "7 years", papers: "16", meetings: "20", mail: at("mandeep_fosc"), degrees: ["Ph.D. and M.Sc. Forensic Science, Amity University, Noida", "B.Sc. Life Science, University of Delhi", "UGC-NET Forensic Science"],
    bio: ["Dr. Mandeep Kaur Purba heads the Department of Forensic Science, has guided more than 15 student projects and has three patents registered.", "Dr. Purba is a life member of International Forensic Sciences, Pune."],
    teaches: ["Questioned document examination", "Forensic medicine", "Forensic psychology", "Criminology"], researches: ["Questioned document examination", "Adulteration in food"],
  },
  "dr-vineeta-saini": {
    years: "16 years", papers: "35", meetings: "50", awards: "3", mail: at("vineeta_fpsc"), degrees: ["Ph.D. Forensic Science, Banaras Hindu University", "M.Sc. Forensic Science, Dr. B. R. Ambedkar University, Agra", "UGC-NET, 2005, and JRF, 2006"],
    bio: ["Dr. Vineeta Saini joined SGT University in August 2019. Five Ph.D. scholars and 14 postgraduate students have completed their work under Dr. Saini, along with three projects funded by the university.", "Dr. Saini has written six book chapters, and belongs to International Forensic Sciences, the International Association for Paleodontology and the Indo-Pacific Academy of Forensic Odontology."],
    teaches: ["Forensic anthropology and medicine", "Forensic odontology", "Forensic toxicology", "Crime scene investigation", "Basic forensic science"], researches: ["Forensic anthropology and odontology", "Forensic toxicology", "Child sexual abuse and femicide", "DNA fingerprinting", "Explosives analysis", "Environmental forensics"],
  },
  "dr-bhawana-joshi": {
    years: "7.5 years", papers: "10", meetings: "15", mail: at("bhawana_fosc"), degrees: ["Ph.D. Forensic DNA Fingerprinting, Punjabi University, Patiala", "M.Sc. Forensic Science, Amity University, Noida", "B.Sc. (H) Instrumentation, University of Delhi", "UGC-NET JRF, first rank in India"],
    bio: ["Dr. Bhawana Joshi has taught at SGT University since September 2020, and works on forensic biology, STR markers, population genetics and ancestry-informative markers.", "Dr. Joshi is a member of ADNAT and of the Royal Society of Chemistry."],
    teaches: ["Forensic science", "Forensic biology and serology", "Forensic DNA fingerprinting"], researches: ["Forensic DNA fingerprinting", "Population genetics"],
  },
  "ms-megha-walia": {
    years: "10 years", papers: "26", meetings: "56", awards: "8", mail: at("megha_fosc"), degrees: ["Ph.D. Forensic Science", "M.Phil. and M.Sc.", "UGC-NET Forensic Science", "FACT, Forensic Science"],
    bio: ["Dr. Megha Walia reported more than 550 cases before courts of law while at the Directorate of Forensic Science Laboratories, Mumbai, has handled over 100 cases of handwriting, signatures and fingerprints independently, and has appeared in court as an expert witness.", "The research looks for sustainable ways to develop latent fingerprints, and includes patented innovations.", "At SGT University, Dr. Walia leads SVSP, the outreach and community service programme, and has coordinated work for the Internal Quality Assurance Cell and NAAC."],
    teaches: ["Fingerprints", "Questioned document examination", "Forensic biology and serology", "Forensic anthropology", "Forensic physics", "Crime scene investigation", "Forensic toxicology and bioinformatics"], researches: ["Sustainable and eco-friendly forensic techniques", "Latent fingerprints on submerged surfaces", "Questioned document examination", "Forensic uses of nanotechnology", "AI and image processing"],
  },
  "dr-neha": {
    years: "4 years", papers: "15", meetings: "15+", mail: at("neha_fabs"), degrees: ["Ph.D. Toxicology, Jamia Hamdard, 2024", "M.Sc. Toxicology, 2019", "PG Diploma in Forensic Science, University of Delhi, 2017", "B.Sc. Botany, 2016"],
    bio: ["Dr. Neha works where cancer biomarkers, neurodegenerative disease, biosensors and forensic toxicology meet.", "Projects under way include a graphene oxide biosensor for glioblastoma biomarkers (ANRF-ECRG, three years, about ₹58 lakh) and the anti-ageing effects of skimmianine (DHR, three years, about ₹45 lakh).", "Dr. Neha held an INSPIRE Fellowship from 2020 to 2024, and has published a patent on a green chemistry method that detects adulterated petrol using betanin, 2025."],
    teaches: ["Crime scene investigation", "Forensic chemistry and toxicology", "Bioinformatics", "Adulteration studies", "Security documents and their examination", "Accident investigation"], researches: ["Cancer biomarkers", "Mechanisms of neurodegenerative disease", "Biosensor development", "Drug repurposing"],
  },
  "dr-naveen": {
    years: "4.5 years", papers: "3", meetings: "10", mail: at("naveen_fps"), degrees: ["Ph.D. Forensic Science, 2022", "M.Sc. Forensic Science, SGT University, 2018"],
    bio: ["Dr. Naveen is a graduate of SGT University who now teaches here. Document examination, fingerprints and forensic psychology are the special subjects. Dr. Naveen is a life member of International Forensic Sciences, Pune."],
    teaches: ["Document examination", "Fingerprint analysis", "Forensic psychology"], researches: ["Document examination", "Handwriting analysis"],
  },
  "dr-kanika-chhikara": {
    years: "1 year", papers: "7", meetings: "18", mail: at("kanika_fosc"), degrees: ["Ph.D. Forensic Science, SGT University", "M.Sc. Forensic Science, M.D.U. Rohtak", "B.Sc. (H) Chemistry, University of Delhi", "UGC-NET Forensic Science"],
    bio: ["Dr. Kanika Chhikara has taught at SGT University since September 2023, after more than four years of research in forensic toxicology, instrumental analysis, forensic anthropology and cybercrime."],
    teaches: ["Forensic toxicology", "Forensic chemistry", "Instrumental analysis", "Forensic anthropology", "Cyber forensics"], researches: ["Forensic anthropology", "Forensic toxicology", "Forensic chemistry"],
  },
  "dr-vaishalli": {
    mail: at("vaishalli_fosc"), degrees: ["M.Sc. Forensic Science, University of Delhi", "UGC-NET Forensic Science, 2022"],
    bio: ["Dr. Vaishalli has taught at SGT University since December 2022, and has trained in several government forensic laboratories."],
    teaches: ["Forensic chemistry", "Forensic toxicology", "Forensic medicine"], researches: ["Forensic toxicology", "Forensic chemistry"],
  },
  "dr-anuradha": {
    papers: "8", meetings: "20", mail: at("anuradha_sbas"), degrees: ["Ph.D. Forensic Science", "M.Sc. Forensic Science and Criminology, Panjab University, Chandigarh", "UGC-NET JRF, 2020"],
    bio: ["Dr. Anuradha specialises in forensic chemistry and nanotechnology: polymers, hydrogels and nanocomposites, and how they can help an investigation.", "The published work includes research articles, reviews, book chapters and copyright registrations."],
    teaches: ["Forensic chemistry", "Instrumentation", "Forensic nanotechnology"], researches: ["Detection of trace evidence", "Forensic nanotechnology", "Materials science"],
  },
  "dr-megha-upadhyay": {
    years: "2.5 years", papers: "5", meetings: "15", awards: "1", mail: at("megha.upadhyay_sbas"), degrees: ["Ph.D. Forensic Science", "M.Sc. Forensic Science", "Bachelor’s in Paramedical Sciences", "FACT, 2022"],
    bio: ["Dr. Megha Upadhyay works on forensic genetics: DNA profiling, how DNA degrades, population genetics, and molecular techniques that help to identify a person."],
    teaches: ["Forensic biology", "Forensic genetics", "Forensic DNA analysis", "Molecular biology"], researches: ["DNA profiling and analysis", "Forensic genetics", "Population genetics", "DNA degradation", "Molecular approaches to human identification", "Nanotechnology in forensic science"],
  },
  "dr-akanksha-behl": {
    years: "3.9 years", papers: "9", meetings: "7", mail: at("akanksha_fabs"), degrees: ["Ph.D. Forensic Sciences, National Forensic Sciences University, Delhi", "M.Sc. Forensic Sciences, Amity University, Noida", "B.Sc. Physical Sciences, University of Delhi", "UGC-NET Forensic Sciences, 2019 and 2020", "FACT, 2018 and 2022"],
    bio: ["Dr. Akanksha Behl’s doctoral research was on medicines and herbal supplements: finding drugs that the label does not mention, and heavy metals.", "Dr. Behl works with HPLC, LC-MS/MS, FT-IR and GC/C/IRMS, has trained in steroid profiling at the National Dope Testing Laboratory, New Delhi, and has written for Springer Nature and Wiley."],
    teaches: ["Forensic chemistry", "Forensic toxicology", "General forensic sciences", "Crime scene investigation", "Questioned documents and fingerprints"], researches: ["Forensic chemistry", "Forensic toxicology", "Pharmaceutical analysis", "Adulteration of herbal supplements"],
  },
  "ms-gunjan-chauhan": {
    papers: "2", meetings: "3", mail: at("gunjan_fabs"), degrees: ["M.Sc. and B.Sc. (Hons.) Forensic Science", "Pursuing a Ph.D. in Forensic Science"],
    bio: ["Ms. Gunjan Chauhan joined the department in 2024, with a specialisation in questioned documents and fingerprints.", "Ms. Chauhan won first position in the research category at Falling Walls Lab, Delhi NCR, first position in research and innovation at zonal level at Sharda University, and the best poster award at ICMRP-2024."],
    teaches: ["Questioned documents", "Fingerprints", "Ballistics", "Instrumental analysis", "Psychology"],
  },
};
