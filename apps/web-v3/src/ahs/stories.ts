/**
 * Every story on sgtuniversity.ac.in/ahs/news-and-events/, newest first, condensed from the story's own page.
 * Dates are those of the live index, except the entrepreneurship workshop, whose page date is used
 * (the index gives a day before the event took place).
 */
import type { DeptId } from "./departments";
import { photos, type StoryPhoto } from "./story-photos";

type Text = string | { ul: string[] };
type Entry = { slug: string; date: string; title: string; summary: string; text: Text[]; depts?: DeptId[] };
export type Story = Entry & { href: string; when: string; photo?: StoryPhoto; gallery: StoryPhoto[] };

const entries: Entry[] = [
  {
    slug: "industry-advisory-board-meeting", date: "2025-11-15", title: "Industry Advisory Board meeting",
    summary: "Industry professionals and academic experts met the faculty on 10 November 2025 to advise on its programmes.",
    text: ["The faculty held a meeting of its Industry Advisory Board on 10 November 2025, attended by industry professionals, academic experts and specialists in the field.", "Discussion covered improvements to the curriculum, practical skill development, internship pathways and future collaboration. The board’s recommendations were directed at closer links between industry and teaching, and at the employability of students."],
  },
  {
    slug: "national-nutrition-month-celebration-2025", date: "2025-09-01", title: "National Nutrition Month 2025", depts: ["nutri"],
    summary: "The Department of Nutrition and Dietetics announced a one-day symposium on public health and paediatric nutrition for 2 September 2025.",
    text: ["The Nutricare Club of the Department of Nutrition and Dietetics announced a one-day symposium, “Emerging Frontiers in Public Health and Pediatric Nutrition: Innovations to Combat Lifestyle Disorders”, for 2 September 2025 in the C-Block Auditorium.", "The announced speakers were:", { ul: ["Dr. Shweta Khandelwal, Visiting Scientist, Tata Institute of Fundamental Research, Hyderabad: Public Health Nutrition in India", "Ms. Anuja Agarwala, former Senior Dietitian, Department of Pediatrics, AIIMS, Delhi: Innovations and Technologies in Pediatric Nutrition Interventions", "Ms. Upasana Parv Kalra, Head, Department of Clinical Nutrition and Dietetics, Max Super Speciality Hospital, Dwarka: Addressing Obesity by Reducing Consumption of Salt, Sugar, and Oil"] }],
  },
  {
    slug: "au-revoir", date: "2025-06-11", title: "Farewell for final-year students",
    summary: "The faculty held its farewell, titled “Au Revoir”, on 31 May 2025.",
    text: ["The faculty held a farewell for its final-year students, titled “Au Revoir”, on 31 May 2025. It opened with Ganesh Vandana and the lighting of the lamp, followed by addresses from Prof. (Dr.) M. Ejaz Hussain, Dean, External Affairs, and Prof. (Dr.) Barkha Bhatnagar, then Dean of the faculty.", "The day included cultural performances and games by students from all departments, and titles were awarded to members of the outgoing batch. It closed with a vote of thanks, group photographs and lunch."],
  },
  {
    slug: "internship-cum-placement-fair-2025-empowers-future-healthcare-professionals", date: "2025-05-31", title: "Internship and Placement Fair 2025: the results",
    summary: "Of the 272 students who appeared at the fair on 27 and 28 May 2025, 29 from Allied Health Sciences were selected for placements with internships.",
    text: ["The faculty held its Internship cum Placement Fair on 27 and 28 May 2025, with the Internship/Training and Placement Committee and the Department of Industry Collaboration and Internship Affairs. It was open to final and pre-final year students.", "The organisations taking part included Manipal Hospitals, Lenskart, Park Hospital, Centre for Sight, Fare Labs, Shree Aggarsain International Hospital, VLCC, Alps International, the Institute of Eminence Science and Research, and Pulpy Nector.", "The fair received 330 registrations from students of Allied Health Sciences and of other disciplines, including physiotherapy, nursing, business administration and dental sciences. Of the 272 students who appeared, 29 from Allied Health Sciences were selected for placement cum internship positions, and 77, including students of other disciplines, were selected for a second round of interviews."],
  },
  {
    slug: "empowering-health-care-professionals", date: "2025-05-30", title: "Internship and Placement Fair: Empowering Health Care Professionals",
    summary: "Hospitals and companies met allied health students on campus on 27 and 28 May 2025.",
    text: ["The faculty, with Industry Collaboration and Internship Affairs, held the Internship cum Placement Fair “Empowering Health Care Professionals” on campus on 27 and 28 May 2025.", "Manipal Hospitals, Lenskart, Park Hospital, Centre for Sight, Fare Labs, Shree Aggarsain International Hospital, VLCC and other organisations offered placements and internships to students of the allied health disciplines.", "Of 272 students who appeared, 29 from Allied Health Sciences were selected for placement cum internship positions, and 77, including students of other disciplines, for a second round of interviews."],
  },
  {
    slug: "mou-with-iesr", date: "2025-05-30", title: "Memorandum of Understanding with IESR",
    summary: "SGT University and the Institute of Eminence Science and Research exchanged a Memorandum of Understanding on 28 May 2025.",
    text: ["SGT University and the Institute of Eminence Science and Research (IESR) exchanged a Memorandum of Understanding on 28 May 2025 in A-Block on the university campus.", "Under the agreement the two institutions are to work together in allied health sciences on joint research, training programmes, the exchange of faculty and students, and knowledge sharing."],
  },
  {
    slug: "internship-cum-placement-fair", date: "2025-05-26", title: "Internship and Placement Fair 2025: announcement",
    summary: "The faculty announced its Internship cum Placement Fair for 27 and 28 May 2025.",
    text: ["The faculty, with the Internship/Training and Placement Committee and Industry Collaboration and Internship Affairs, announced its Internship cum Placement Fair for 27 and 28 May 2025 in D-Block, from 9 am.", "The participating organisations named in the announcement included Manipal Hospitals, VLCC, Park Hospital, Alps, Kissan Diagnostics, Lenskart, Centre for Sight and Aakash Healthcare."],
  },
  {
    slug: "expert-talk-on-ayurveda", date: "2025-05-23", title: "Expert talk on Ayurveda", depts: ["aott"],
    summary: "The Department of Anaesthesia and Operation Theatre Technology hosted a talk on Ayurveda, health and holistic healing.",
    text: ["The Department of Anaesthesia and Operation Theatre Technology, with the Institution’s Innovation Council, held an expert talk titled “Ayurveda: The Means of Health and Holistic Healing”.", "Prof. (Dr.) Anil Sharma, Dean of the Indian Medical System, opened the session. Dr. Avinash Chaudhary then lectured on health and holistic healing in Ayurveda."],
  },
  {
    slug: "research-laboratory-visit-to-jamia-hamdard-university", date: "2025-05-23", title: "Research laboratory visit to Jamia Hamdard", depts: ["life"],
    summary: "Microbiology students visited the research laboratories of Jamia Hamdard on 21 May 2025.",
    text: ["The Department of Life Sciences arranged a visit to the research laboratories of Jamia Hamdard on 21 May 2025. Students of B.Sc. and M.Sc. Microbiology were accompanied by Dr. Sunita Sheoran, Dr. Monika and Dr. Neha.", "Students were introduced to high performance liquid chromatography (HPLC), cell line culture, protein extraction and purification, and electrospinning, which produces nanofibres for tissue engineering and drug delivery.", "The visit was supported by Dr. Bibhu Prasad Panda, Professor and Head of the Department of Pharmacognosy and Phytochemistry at Jamia Hamdard."],
  },
  {
    slug: "laboratory-visit-to-bionest-university-of-delhi", date: "2025-05-20", title: "Visit to BioNEST, University of Delhi", depts: ["life"],
    summary: "Biotechnology and microbiology students visited the BioNEST incubator at the University of Delhi’s South Campus on 19 May 2025.",
    text: ["Students of M.Sc. Biotechnology and Bioinformatics and B.Sc. Microbiology visited BioNEST at the South Campus of the University of Delhi on 19 May 2025.", "They toured the laboratories and workspaces, saw biotechnology research and product development, met officers and scientists, and learned how bio-incubators support early-stage companies. The visit was hosted by Dr. Aagosh Verma and the BioNEST team."],
  },
  {
    slug: "decode-your-career-in-health-sciences", date: "2025-05-16", title: "Career guidance session for final-year students",
    summary: "“Decode your career in health sciences”, a career counselling session, was arranged for 15 May 2025 in the Hospital Auditorium.",
    text: ["The faculty and the Centre for Career Advancement arranged a career counselling and guidance session, “Decode your career in health sciences”, for 15 May 2025 in the Hospital Auditorium. It was intended for final and pre-final year undergraduate and postgraduate students.", "The announced speakers were Dr. C. M. Bhagat, Director, Bhagat Hospital; Dr. Deepak Chawla, Managing Director, Startify Consultant; and Ms. Radhika Gupta, CEO and Director, Crystal Triangles."],
  },
  {
    slug: "fahs-students-visited-advanced-genomics-institute-and-the-laboratory-medicine-lab", date: "2025-05-15", title: "Visit to the Advanced Genomics Institute", depts: ["life"],
    summary: "Life sciences students observed cytogenetics techniques at the Advanced Genomics Institute and the Laboratory Medicine Lab on 13 and 14 May 2025.",
    text: ["Students of the Department of Life Sciences visited the Advanced Genomics Institute and the Laboratory Medicine Lab on 13 and 14 May 2025, as part of their curriculum.", "They observed cell line culture, cryopreservation and chromosome identification, including adherent and suspension culture of amniotic fluid samples. They saw chromosomes arranged by hand and by software, and examined a Down syndrome sample by fluorescence in situ hybridisation (FISH).", "The purpose of each instrument was explained, and students saw patient samples being processed and analysed."],
  },
  {
    slug: "alumni-talk-on-pacemaker", date: "2025-05-14", title: "Alumni talk on pacemakers", depts: ["cardiac"],
    summary: "Ms. Jyoti Prasad, a graduate of the faculty who works at Boston Scientific, spoke to cardiac technology students on 14 May 2025.",
    text: ["The Department of Cardiac, Perfusion and Renal Dialysis Technology held an alumni talk on pacemakers on 14 May 2025.", "The speaker, Ms. Jyoti Prasad, is a graduate of the faculty and a Clinical Representative at Boston Scientific in Delhi NCR. The talk covered the speaker’s studies and professional experience, career opportunities, and current developments in cardiac technology."],
  },
  {
    slug: "health-awareness-and-screening-camp", date: "2025-05-13", title: "Health awareness and screening camp, Mankdola", depts: ["nutri", "neuro", "opto", "mlt"],
    summary: "Four departments and the School of Dental Sciences screened pupils at the Government Senior Secondary School, Mankdola, on 13 May 2025.",
    text: ["The faculty and the School of Dental Sciences held a health awareness and screening camp at the Government Senior Secondary School, Mankdola, Haryana, on 13 May 2025. It was part of the university’s social outreach programme, “Samajik Vikas, SGT ka Prayas”.", { ul: ["Nutrition and Dietetics assessed the pupils’ nutritional awareness and explained the importance of a balanced diet.", "Neurosciences held sessions for classes 7 and 8 on sleep, mental health and the effect of night-time use of electronic devices.", "Optometry screened the pupils’ vision and referred those with concerns for further evaluation.", "Medical Laboratory Technology and Biochemistry tested basic health indicators, such as haemoglobin.", "The School of Dental Sciences examined 68 pupils, distributed toothbrushes and toothpaste, and taught brushing technique."] }],
  },
  {
    slug: "application-of-neuroimaging-techniques-in-neuroscience", date: "2025-05-08", title: "Alumni talk on neuroimaging techniques", depts: ["neuro"],
    summary: "Mr. Raman Gaur, a graduate of the faculty and an MRI application specialist at Philips, spoke to neuroscience students on 8 May 2025.",
    text: ["The Department of Neurosciences held an alumni talk, “Application of Neuroimaging Techniques in Neuroscience”, on 8 May 2025.", "The speaker, Mr. Raman Gaur, is a graduate of the faculty and an MRI application specialist at Philips, India. The talk covered the speaker’s studies and professional experience, career opportunities, and current developments in neuroimaging."],
  },
  {
    slug: "national-summit-on-food-innovations-technology", date: "2025-05-08", title: "National Summit on Food Innovations and Technology", depts: ["nutri"],
    summary: "Experts from regulators, companies and laboratories met at the university on 7 May 2025 to discuss food safety and nutrition.",
    text: ["The faculty held the National Summit “Food Innovations & Technology: Bridging Present Challenges and Future Opportunities” on 7 May 2025. The panels included experts from FSSAI, Codex Alimentarius, Amway, Yakult Danone, Global Organics, Fermentis Life Protein, FARE Labs and the National Dope Testing Lab.", "Discussion covered the harmonisation of regulation, digital methods in food safety and precision nutrition, including blockchain, AI-assisted testing and diagnostic tools for athletes’ diets.", "The outcomes included a collaborative roadmap for nutraceutical compliance and proposals on traceability, public health and sports nutrition."],
  },
  {
    slug: "exploring-the-frontiers-of-science-at-Jamias-central-instrument-facility-lab", date: "2025-05-07", title: "Visit to the Central Instrumentation Facility, Jamia Millia Islamia", depts: ["mlt"],
    summary: "Medical laboratory students visited the instrumentation and virology laboratories at Jamia Millia Islamia on 6 May 2025.",
    text: ["Students of the Department of Medical Laboratory Technology and Biochemistry visited the Central Instrumentation Facility and the virology laboratory at Jamia Millia Islamia, Delhi, on 6 May 2025.", "They saw a Raman microscope, a UV-Vis spectrophotometer and a flow cytometer in use, and were introduced to viral culture techniques and to the plaque assay, which is used to quantify viral particles."],
  },
  {
    slug: "fahs-successfully-hosted-a-popular-lecture-series", date: "2025-05-06", title: "Popular Lecture Series in life sciences", depts: ["life"],
    summary: "Three lectures on vaccines, antimicrobial resistance and laboratory quality were held on 1 May 2025, sponsored by the Department of Biotechnology.",
    text: ["The Department of Life Sciences held a Popular Lecture Series on 1 May 2025, sponsored by the Department of Biotechnology, Government of India. About 120 students from various schools attended, with faculty and professionals.", { ul: ["Prof. (Dr.) Atul Kumar Johri, Jawaharlal Nehru University: Vaccine Development: From Jenner to Genetics", "Dr. Vijay Pal Singh, CSIR-IGIB, New Delhi: Antimicrobial Resistance: A Food Perspective", "Prof. (Dr.) Manisha Khandait, Head of Medical Microbiology, SGT Medical College: Quality Control Techniques in Microbiology"] }],
  },
  {
    slug: "global-careers-in-speech-language-pathology", date: "2025-04-28", title: "Seminar on speech-language pathology careers in Australia", depts: ["audio"],
    summary: "Mr. Vishal Verma of Ozercruit, Australia, spoke to audiology and speech students on 21 April 2025.",
    text: ["The Department of Audiology and Speech Language Pathology held a seminar, “Global Careers in Speech Language Pathology: Exploring Opportunities in Australia”, on 21 April 2025.", "The speaker, Mr. Vishal Verma, is a speech-language pathologist and Co-Director of Ozercruit, Australia. The session covered the scope of the profession internationally and career opportunities in Australia."],
  },
  {
    slug: "alumni-talk-and-hands-on-demonstration", date: "2025-04-28", title: "Alumni talk and demonstration on antimicrobial resistance", depts: ["mlt"],
    summary: "Ms. Ranjana Yadav, a graduate who works at the National Centre for Disease Control, spoke on antimicrobial resistance.",
    text: ["The Department of Medical Laboratory Technology and Biochemistry held an alumni talk and practical demonstration on antimicrobial resistance (AMR).", "The speaker, Ms. Ranjana Yadav, is a graduate of the faculty and a technical assistant at the National Centre for Disease Control, Delhi. The talk covered the growth of antimicrobial resistance and its implications for public health.", "Students then practised methods used to detect and study resistance. Dr. Suchandra Gupta gave the vote of thanks."],
  },
  {
    slug: "community-visit-to-daultabad-village", date: "2025-04-26", title: "Community visit to Daultabad village", depts: ["mlt", "nutri"],
    summary: "Students ran an awareness drive on vector-borne diseases in Daultabad on 25 April 2025.",
    text: ["The departments of Medical Laboratory Technology and of Nutrition and Dietetics, with the School of Nursing, visited Daultabad village on 25 April 2025. Students of B.Sc. and M.Sc. MLT and M.Sc. Nutrition and Dietetics ran an awareness drive on dengue, malaria and chikungunya.", "Through discussions, posters and demonstrations they explained how the diseases spread, which symptoms to watch for, and how to prevent them: removing stagnant water, using mosquito nets and maintaining hygiene."],
  },
  {
    slug: "educational-visit-to-the-nbrc", date: "2025-04-25", title: "Visit to the National Brain Research Centre", depts: ["neuro"],
    summary: "Neuroscience students visited the National Brain Research Centre, Manesar, on 24 April 2025.",
    text: ["The Department of Neurosciences arranged a visit to the National Brain Research Centre (NBRC), Manesar, on 24 April 2025 for students of the B.Sc. and M.Sc. programmes.", "Students were introduced to functional MRI (fMRI) and magnetoencephalography (MEG), and to how these methods are used to study the structure and function of the brain. They also met researchers and heard about current projects at the centre."],
  },
  {
    slug: "workshop-on-scientific-writing-and-publication", date: "2025-04-23", title: "Workshop on scientific writing and publication",
    summary: "Students, scholars and faculty took part in a workshop on academic writing on 22 April 2025.",
    text: ["The faculty held a workshop on scientific writing and publication on 22 April 2025 for students, scholars and faculty members. It covered:", { ul: ["Structuring a scientific manuscript", "Choosing a journal", "The peer-review process", "Avoiding plagiarism, and research ethics", "Improving the prospects of publication"] }],
  },
  {
    slug: "hospital-visit-for-bsc-and-msc-students-to-medanta", date: "2025-04-21", title: "Visit to Medanta, The Medicity", depts: ["neuro"],
    summary: "Neuroscience students observed neurodiagnostic techniques at Medanta, Gurugram, on 19 April 2025.",
    text: ["The Department of Neurosciences arranged a visit to Medanta, The Medicity, Gurugram, on 19 April 2025 for B.Sc. and M.Sc. students.", "Students observed EEG, EMG and nerve conduction studies, and learned how the findings are interpreted. They also met Dr. Vinay Goyal, Chairman of the Neurosciences Institute, and discussed the importance of empathy and teamwork in patient care."],
  },
  {
    slug: "world-voice-day", date: "2025-04-18", title: "World Voice Day", depts: ["audio"],
    summary: "The Department of Audiology and Speech-Language Pathology marked World Voice Day at SGT Hospital.",
    text: ["The Department of Audiology and Speech-Language Pathology marked World Voice Day at SGT Hospital, under the guidance of Prof. Vivek Kumar Jha.", "Students took part in an e-poster competition on vocal health, and the winners received awards. Ms. Neha Yadav, Senior Research Associate at SpeechGears, presented current tools and technologies in the field."],
  },
  {
    slug: "workshop-on-texture-analysis-water-activity-of-food-samples", date: "2025-04-17", title: "Workshop on texture analysis and water activity of food", depts: ["nutri"],
    summary: "The Nutricare Club held a technical session and practical workshop on food analysis on 16 April 2025.",
    text: ["The Nutricare Club of the Department of Nutrition and Dietetics held a technical session and one-day practical workshop, “Texture Analysis & Water Activity of Food Samples”, on 16 April 2025. It was coordinated by Dr. Akanksha Yadav and Dr. Deepali Sharma. Prof. M. Ejaz Hussain, Dean Academics, addressed the students.", "The workshop was given by Scientific and Digital Systems. Ms. Ragini Sharma, Product Manager in its Technical Support Division, explained texture analysis, water activity measurement and headspace gas analysis, followed by a demonstration of the instruments."],
  },
  {
    slug: "ethics-in-research", date: "2025-04-11", title: "Session on ethics in research",
    summary: "Undergraduate and postgraduate scholars attended a session on research integrity and responsibility.",
    text: ["The faculty, with the UG Research Committee of the Research and Development Cell, held a session titled “Ethics in Research: Navigating Integrity and Responsibility for UG & PG Scholars”.", "The speakers were Prof. Shobha Baroor, Chairperson of the Screening Ethics Committee, and Prof. Nimarpreet Kaur, Member Secretary of the Institutional Ethics Committee. They covered informed consent, data transparency and institutional oversight, and discussed ethical questions that arise in practice."],
  },
  {
    slug: "fahs-students-visit-to-manipal-hospital-gurugram", date: "2025-04-09", title: "Visit to Manipal Hospital, Gurugram", depts: ["mlt"],
    summary: "Medical laboratory students visited the diagnostic departments of Manipal Hospital on 9 April 2025.",
    text: ["Bachelor’s students of Medical Laboratory Technology visited Manipal Hospital, Gurugram, on 9 April 2025.", "They visited the biochemistry, histopathology and microbiology departments and the blood bank, and observed current laboratory practice. Dr. Brahm Kumar Tiwari coordinated the visit, and Dr. Swati accompanied the students."],
  },
  {
    slug: "gut-reset-workshop", date: "2025-04-09", title: "Online workshop on gut health", depts: ["nutri"],
    summary: "The Department of Nutrition and Dietetics and Sarvodaya Healthcare held a two-day online workshop on 7 and 8 April 2025.",
    text: ["The Department of Nutrition and Dietetics and the Centre for Nutrition and Dietetics at Sarvodaya Healthcare, Faridabad, held a two-day online Gut Reset Workshop on 7 and 8 April 2025.", "On the first day Dr. Manoj Yadav, Consultant Gastroenterologist, spoke on leaky gut syndrome and the causes of gut-related disease, and Rhitika Sharma, senior dietitian, on the relation between the gut, emotions and mental health.", "On the second day Dr. Pratima, clinical dietitian, spoke on the food pyramid and dietary approaches, and Dr. Arpan, a naturopathy and yoga consultant, on naturopathy and yoga."],
  },
  {
    slug: "celebrating-world-optometry-day-at-sgt-university", date: "2025-03-24", title: "World Optometry Day 2025", depts: ["opto"],
    summary: "The Department of Optometry marked World Optometry Day with EssilorLuxottica on 24 March 2025.",
    text: ["The Department of Optometry marked World Optometry Day on 24 March 2025 with EssilorLuxottica. It opened with the lighting of the lamp by Prof. (Dr.) Barkha Bhatnagar, then Dean of the faculty, with faculty members and students.", { ul: ["An optometry quiz by Tanima Chakraborty, Regional EPS Manager, Essilor India", "A poster competition", "Cultural performances", "A skit on eye awareness"] }],
  },
  {
    slug: "cochlear-implant-360", date: "2025-03-23", title: "Cochlear Implant 360° programme, Faridabad", depts: ["audio"],
    summary: "BASLP students attended a scientific programme on cochlear implants at Sarvodaya Hospital on 22 and 23 March 2025.",
    text: ["Students of the Department of Audiology and Speech-Language Pathology attended the Cochlear Implant 360° Chapter 2 scientific programme at Sarvodaya Hospital, Faridabad, on 22 and 23 March 2025.", "The programme included live cochlear implant surgery, intraoperative monitoring, lectures, panel discussions and case deliberations. The speakers were Ms. Neevita Narayan, Ms. Mani Bansal, Ms. Ritu Nakra, Ms. Priyanjali Harit, Mr. M. Raja Suman and Ms. Mansi Gupta. Dr. Shubha Tak, Assistant Professor in the department, chaired a session."],
  },
  {
    slug: "industrial-visit-to-dietetics-dept-max-super-specialty-hospital-dwarka", date: "2025-03-22", title: "Visit to the dietetics department, Max Hospital, Dwarka", depts: ["nutri"],
    summary: "Nutrition students observed hospital dietetics at Max Super Speciality Hospital on 21 March 2025.",
    text: ["Students of the Nutri-Care Club visited the dietetics department of Max Super Speciality Hospital, Dwarka, on 21 March 2025.", "They observed the hospital kitchen, menu planning and dietary counselling, and saw how therapeutic diets are prepared for different medical conditions. Ms. Upasana Parv Kalra, Head Dietitian, explained diet planning, nutritional assessment, patient counselling and the role of the dietitian in a hospital."],
  },
  {
    slug: "experiential-learning-at-rcb-open-day", date: "2025-02-28", title: "Open day at the Regional Centre for Biotechnology", depts: ["mlt", "nutri"],
    summary: "Medical laboratory and nutrition students attended the open day of the Regional Centre for Biotechnology on 28 February 2025.",
    text: ["Students of the medical laboratory technology and nutrition programmes attended the open day of the Regional Centre for Biotechnology (RCB) on 28 February 2025.", "The day included a science carnival with research exhibitions, games, quizzes and a street theatre (nukkad natak) competition, and gave students the opportunity to meet scientists and see current research."],
  },
  {
    slug: "the-role-of-nutrition-in-enhancing-athletic-performance-and-recovery", date: "2024-12-06", title: "Symposium on nutrition for athletes", depts: ["nutri"],
    summary: "The Department of Nutrition and Dietetics held a symposium on nutrition, athletic performance and recovery on 5 December 2024.",
    text: ["The Department of Nutrition and Dietetics, with the Institution’s Innovation Council, held a symposium, “The Role of Nutrition in Enhancing Athletic Performance and Recovery”, on 5 December 2024. The speakers were Ms. Shilpa of the Sports Authority of India and Dr. Mahak Sharma of Manav Rachna International Institute of Research and Studies.", "They covered the role of macronutrients and micronutrients in an athlete’s diet, carbohydrate loading, meals before and after training, sources of fat, and hydration. Students then put questions to the speakers."],
  },
  {
    slug: "women-issues-in-sports", date: "2024-12-06", title: "Conference on women’s issues in sport", depts: ["nutri"],
    summary: "Students and faculty attended a one-day conference on women in sport at Rohtak on 29 November 2024.",
    text: ["The Department of Nutrition and Dietetics and the School of Physiotherapy attended a one-day conference, “Women Issues in Sports”, at Dada Lakhmi Chand State University, Rohtak, on 29 November 2024. Dr. Vatsala Saharan, Dr. Deepali Sharma and Dr. Pooja Bhati accompanied the students.", "Two panels brought together Commonwealth and Olympic athletes, including Rani Rampal, Annu Rani, Pritam Rani Siwach and Nitu Ghanghas, who spoke about equal opportunities, media coverage and support for women athletes.", "Ms. Rachna Govil lectured on gender equality in sport and Dr. Gulshan Lal Khanna on hydration for women athletes, followed by sessions on sports science."],
  },
  {
    slug: "workshop-on-entrepreneurship-and-start-up", date: "2024-11-26", title: "Workshop on entrepreneurship and start-ups",
    summary: "The faculty and the Atal Community Innovation Centre held a workshop on entrepreneurship on 22 November 2024.",
    text: ["The faculty held a workshop on entrepreneurship and start-ups on 22 November 2024, under the aegis of the Atal Community Innovation Centre. Prof. Barkha Bhatnagar, then Dean of the faculty, addressed the participants.", "Dr. Suman Gupta, Chief Operating Officer, Regional Centre for Biotechnology, spoke on bio-entrepreneurship and the support available to start-ups in biotechnology and the life sciences. Mr. Rishi Sharma, CEO of the Atal Community Innovation Centre, spoke on developing an idea, planning and forming a company, and the difficulties new companies face. Dr. Vibha Madan Jha gave the vote of thanks."],
  },
  {
    slug: "awareness-programme", date: "2023-04-24", title: "Awareness programme on iron-deficiency anaemia", depts: ["nutri"],
    summary: "More than 250 students and faculty attended an awareness programme on iron-deficiency anaemia on 6 March.",
    text: ["The Department of Nutrition and Dietetics held an awareness programme on iron-deficiency anaemia on 6 March in the C-Block Auditorium. It was coordinated by Dr. Jyoti Goyat, and more than 250 students and faculty members attended.", "Ms. Binu Bhatia, Senior Nutritionist, Steadfast Nutrition, spoke on the effects of iron deficiency on women of different ages, the absorption of iron, foods rich in iron and the recommended allowances."],
  },
  {
    slug: "symposia-onunderstanding-the-fascinating-brain", date: "2023-04-24", title: "Symposium: Understanding the Fascinating Brain", depts: ["neuro"],
    summary: "Four lectures on the brain were given at a symposium on 10 December 2022.",
    text: ["The Neuroscience and Neurotechnology programme held a symposium, “Understanding the Fascinating Brain”, on 10 December 2022, for its students and for others considering the field.", { ul: ["Prof. Neera Chaudhry, Head of Neurology, VMMC and Safdarjung Hospital, New Delhi: Epilepsy and ketogenic diet", "Prof. Rajat Sandhir, Department of Biochemistry, Panjab University, Chandigarh: Heat and pain sensing pathways", "Prof. H. N. Mallick, Head of Physiology, SGT University: Preoptic orchestra of sleep", "Dr. Sushil Jha, Associate Professor, School of Life Sciences, Jawaharlal Nehru University: Phantoms in the brain"] }],
  },
  {
    slug: "faculty-development-program-on-innovation-in-health-sciences-challenges-and-future-trends", date: "2023-04-24", title: "Faculty development programme on innovation in health sciences",
    summary: "A five-day programme for faculty was held from 13 to 17 February 2023.",
    text: ["The faculty held a five-day development programme, “Innovation in Health Sciences: Challenges and Future Trends”, from 13 to 17 February 2023 in the Dental TV Studio, B-Block.", "The theme of the first day was health and wellness, with four talks:", { ul: ["Dr. Deepti Verma, Head Nutritionist, VLCC, on nutrition, exercise, sleep and meditation", "Prof. H. N. Mallick, Head of Physiology, on sleep hygiene and the circadian rhythm", "Dr. Vineet Pathak, Assistant Professor of Community Medicine, on awareness of mental health", "Prof. Pooja Anand, Dean of Physiotherapy, on exercise as medicine and the FITT method of planning it: frequency, intensity, time and type"] }],
  },
  {
    slug: "nukkad-natak-and-quiz-at-government-middle-school-khera-khurrampur-village-on-the-occasion-of-poshan-maah", date: "2022-09-21", title: "Street theatre and quiz for Poshan Maah, Khera Khurrampur", depts: ["nutri"],
    summary: "Nutrition students performed and ran a quiz at the Government Middle School, Khera Khurrampur, on 21 September 2022.",
    text: ["The Department of Nutrition and Dietetics held a nukkad natak (street play) and quiz at the Government Middle School in Khera Khurrampur village on 21 September 2022, to mark Poshan Maah, the national nutrition month. Dr. Vatsala Saharan coordinated the event.", "Undergraduate and postgraduate students presented the importance of a balanced diet and healthy habits through the play, and pupils who answered the quiz correctly received prizes."],
  },
  {
    slug: "hands-on-training-program-in-khera-khurumpur", date: "2022-09-19", title: "Food preservation training in Khera Khurrampur", depts: ["nutri"],
    summary: "Women of Khera Khurrampur village and students took part in training on making lemon pickle on 19 September 2022.",
    text: ["The Faculty of Agricultural Sciences and the Department of Nutrition and Dietetics held a practical training programme in Khera Khurrampur village, Farrukhnagar, on 19 September 2022, on techniques for making lemon pickle. Fifteen women and 15 students took part.", "Nutrition and dietetics students demonstrated the process. Dr. Manjeet Panwar spoke on establishing a self-help group, Dr. Meenakshi Kumari on preservation and hygiene, and Dr. Vatsala Saharan on women entrepreneurs and the health benefits of the ingredients."],
  },
];

const when = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const news: Story[] = entries.map((e) => {
  const own = photos[e.slug] ?? [];
  return { ...e, href: `/ahs/news-and-events/${e.slug}`, when: when.format(new Date(e.date)), photo: own[0], gallery: own.slice(1) };
});
