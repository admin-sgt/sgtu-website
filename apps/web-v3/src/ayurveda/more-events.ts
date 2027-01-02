/**
 * Events of the faculty which are not in the list on /ims, because the official news list does not have them either: six that only
 * the NCISM page links to, nine from the page of the outreach campus. Read 29 Dec 2026. Words are the faculty's; spacing, stray marks and
 * hashtags were put right, and the longest headings shortened. The date is the one each page carries.
 */
import { shots, type Shot } from "@/data/schools/ayurveda-stories";
import { stories, words } from "@/lib/cms";
import { live } from "@/data/site";

export type Body = string | string[];
export type Event = { title: string; date: string; page: string; camp?: boolean; poster?: boolean; folder?: "photos"; photos: Shot[]; text: Body[] };

const news = (p: string) => live(`/ims/news-and-events/${p}.html`), field = (p: string) => live(`/ims/outreach-campus/${p}.html`);

const listed: Event[] = [
  {
    title: "Empowering Students, Eradicating Ragging: Anti-Ragging Week at FIMS", date: "2025-08-30",
    page: news("empowering-students-eradicating-ragging-anti-ragging-week-at-fims-sgt-university"),
    photos: [{ file: "report-3008.jpg", alt: "BAMS students holding up the posters they made for Anti-Ragging Week" }],
    text: [
      "Anti-Ragging Week was organised by the Anti Ragging Committee of the Faculty of Indian Medical System, SGT University, Gurgaon, from 12th August to 30th August 2025.",
      "With a strong commitment to fostering a safe, inclusive, and respectful campus environment, FIMS at SGT University successfully conducted Anti-Ragging Week under the guidance of Dr. Geeta, Dean – FIMS, and dedicated faculty members.",
      "The campaign witnessed enthusiastic participation from all batches of BAMS students, who came together to raise awareness and stand united against ragging through a series of impactful activities:",
      ["Slogan Writing", "Poster Making", "Quiz Competitions", "Video Making", "Debate Sessions", "Seminars", "Interactive Sessions", "Rally", "Selfie Campaign"],
      "The week-long initiative wasn't just about activities—it was a strong message of zero tolerance towards ragging and a celebration of student unity, voice, and responsibility.",
      "Let’s continue to build a culture of respect and support.",
    ],
  },
  {
    title: "Quiz Wizards: Fostering Critical Thinking and Collaborative Learning Through Healthy Competition", date: "2025-04-29",
    page: news("quiz-wizards-competition-critical-thinking-collaboration"),
    photos: [{ file: "event-2904.jpg", alt: "The winners of Quiz Wizards with the Dean and their teachers" }],
    text: [
      "The Quiz Wizards competition was successfully conducted as an engaging academic event aimed at fostering a spirit of healthy competition, critical thinking, and collaborative learning among students.",
      "The students were shortlisted on the basis of a preliminary round conducted on 29 April 2025. Based on their performance in the preliminary round, a total of 16 students were selected to participate in the final event, which took place on 2nd May 2025. Out of these, 12 students were chosen from the 2024–2025 academic batch, while the remaining 4 students were selected from the 2023–2024 batch. The selection was purely merit-based, determined by the scores obtained in the preliminary quiz.",
      "The final event began with a warm welcome by Dr. Sunidhi Kaundal, Assistant Professor, Kaya Chikitsa Dept., who emphasized the importance of such intellectual platforms in enhancing both academic proficiency and personal growth. This was followed by the ceremonial lamp lighting, graced by the Dean FIMS, Prof. (Dr.) Anil Sharma, and faculty members, accompanied by students singing the auspicious Dhanvantari Vandana, invoking the blessings of health and knowledge.",
      "The Dean then addressed the gathering with encouraging words, motivating students to take advantage of every opportunity to learn beyond textbooks. Dr. Sunidhi Kaundal introduced the Quiz Master, Dr. Anjali Sanjeev, Assistant Professor, Agad Tantra Dept., who efficiently took charge of the competition. The quiz began with a fair and fun team formation process, where team leaders picked group labels and members through chits. Dr. Anjali Sanjeev then outlined the rules and structure of the competition, which included multiple rounds like a general round, MCQs, visuals, and a rapid-fire segment, making the quiz both challenging and enjoyable.",
      "Throughout the event, Dr. Sunidhi Kaundal engaged the audience with quiz questions to keep the energy alive and involve non-participants. The results were meticulously compiled by Dr. Karuna Deshmukh and Dr. Sakshi, Assistant Professors, Kriya Sharir Dept. A prize distribution ceremony followed, where winners were felicitated by the Dean FIMS. Awards were given to the fourth-place team, second runner-up, first runner-up, and the overall winner of Quiz Wizards.",
      "The event concluded with congratulatory remarks by the Dean FIMS, appreciating the effort of organizers and the enthusiasm of participants. The vote of thanks was delivered by Dr. Anupam Sharma, Professor & HOD of the Kriya Sharir Department, acknowledging the support of faculty, student volunteers, and everyone involved in making the event a success. Overall, Quiz Wizards not only tested academic knowledge but also promoted teamwork, confidence, and a love for learning among all who participated.",
    ],
  },
  {
    title: "One-Day Educational Visit to All India Institute of Ayurveda (AIIA), New Delhi", date: "2025-04-22",
    page: news("one-day-educational-visit-aiia"),
    photos: [{ file: "event-2204.jpg", alt: "Students and teachers in front of the All India Institute of Ayurveda" }],
    text: [
      "Organized by the Department of Samhita and Siddhanta, FIMS, SGT University.",
      "On 22 April 2025, a group of 91 enthusiastic students and 4 esteemed faculty members from the Faculty of Indian Medical System (FIMS), SGT University, embarked on an enriching educational visit to the All India Institute of Ayurveda (AIIA), Sarita Vihar, New Delhi.",
      "This immersive experience was designed to provide experiential learning and deepen understanding of classical Ayurvedic principles. Highlights of the visit included:",
      ["Introduction to manuscripts related to Ayurveda", "Hands-on exposure to language labs and their application in Ayurvedic education", "In-depth interaction with the Department of Samhita Siddhanta, exploring the roots of Ayurvedic philosophy and literature", "Guided orientation to the various academic and clinical activities of AIIA"],
      "The visit was led by our respected faculty members – Dr. Geeta, Dr. Kusum, Dr. Akhilesh, and Dr. Vyas – who actively engaged with the institute’s experts and encouraged students to connect traditional knowledge with modern academic tools.",
      "This collaborative initiative reinforced the importance of integrating classical Ayurvedic wisdom with contemporary practices, empowering future Vaidyas with holistic learning.",
    ],
  },
  {
    title: "Guest lecture by Dr. Hitesh Kaushik at the Department of Kriya Sharir", date: "2025-04-19",
    page: news("esteemed-guest-lecture-by-dr.-hitesh-kaushik-at-the-department-of-kriya-sharir"),
    photos: [{ file: "event-1904.jpg", alt: "Dr. Hitesh Kaushik receiving a memento after the lecture on Tridoshas" }],
    text: [
      "The Department of Kriya Sharir was delighted to welcome Dr. Hitesh Kaushik, Professor, Department of Kriya Sharir, VYDS College, Khurja, as esteemed guest speaker on April 19th, 10:00 AM, at D Block, FIMS, SGT University.",
      "Dr. Hitesh delivered an insightful session on the practical and applied aspect of Tridoshas, enlightening and motivating the new aspirants of Ayurveda.",
      "The session started with blessings of Lord Dhanwantari and was graciously inaugurated by Dr. Anil Sharma, Dean, FIMS, SGT University, and Dr. Vidyavati Hiramath, Associate Dean, FIMS.",
      "The stage proceedings were smoothly conducted by Ms Smridhi Chaturvedi of BAMS 1st Prof and by Dr. Karuna, Assistant Professor, Department of Kriya Sharir, FIMS.",
      "The lecture offered students a valuable opportunity to understand the applied aspect of some fundamental principles of Ayurveda, and concluded with a vote of thanks by Dr. Anupam Sharma, Professor, HOD, Kriya Sharir, FIMS, SGT University.",
    ],
  },
  {
    title: "“Introduction of Samhita”: a lecture by Dr. Sangeeta Mishra", date: "2025-04-16",
    page: news("event-by-dept-of-samhita-and-siddhant"),
    photos: [{ file: "event-1604.jpg", alt: "First-year students listening in the lecture hall", at: "50% 20%" }],
    text: [
      "We were honored to welcome Dr. Sangeeta Mishra, Associate Professor, Department of Samhita Siddhanta, Tibbia and Unani Ayurvedic College, Karol Bagh, New Delhi, as our esteemed guest speaker on April 16th at 11:00 AM.",
      "Dr. Mishra delivered an insightful session on the “Introduction of Samhita”, enlightening our first-year students with the foundational principles of Ayurveda straight from the classical texts.",
      "The session was graciously inaugurated by Dr. Anil Sharma, Dean, FIMS, SGT University, along with Dr. Vidyavati Hiramath, Associate Dean, FIMS. The stage proceedings were smoothly conducted by Dr. Kusum, Assistant Professor, Department of Samhita Siddhant, FIMS.",
      "Organized by the Department of Samhita Siddhant, this event offered students a valuable opportunity to dive deeper into the roots of Ayurvedic wisdom.",
    ],
  },
  {
    title: "National workshop on pharmacovigilance", date: "2025-03-19",
    page: news("national-workshop-on-pharmacovigilance"),
    photos: [{ file: "ims-event-0104.jpg", alt: "An expert receiving a memento at the national workshop on pharmacovigilance" }],
    text: [
      "The one-day workshop “Recent Advances in Pharmacovigilance for Ayurveda drugs” was organized by the Department of Dravyaguna on 19th March 2025, with the enthusiastic support of the entire FIMS team, under the guidance of the conveners, Prof. Anil Sharma, Dean, and Dr. Vidyavati V. Hiremath, Associate Dean; chief organizing secretary Professor Naresh Kumar Garg, HOD; and organizing secretaries Dr. Manjula and Dr. Ravi Kaushik, Assistant Professors, Dept. of Dravyaguna, FIMS.",
      "The workshop commenced with Dhanwantari Vandana and a welcome address by the Dean, FIMS. Addresses were delivered by the PVC - Medical & Health Sciences, SGTU, and the Chief Guest of the conference, Prof. Vd. Kartar Singh Dhiman, Hon'ble Vice Chancellor, Shri Krishna AYUSH University, Kurukshetra, emphasizing the importance of pharmacovigilance in the healthcare and pharmaceutical sectors.",
      "All the experts were eminent figures in the field with a rich academic profile, who gave the extract of their more than 20-30 years' experience in a short period. Prof. Vd. Rabinarayan Acharya, Director General, Central Council for Research in Ayurvedic Sciences, discussed the Drugs and Magic Remedies Act and the impact of misleading advertisements, and the laws and code of practice governing the advertising of medicinal products in India. He also made the participants aware of the research activities of CCRAS along with reporting and legal actions for misleading advertisements.",
      "Dr. Galib, Additional Professor & HOD in charge, Dept. of Rasa Shastra & Bhaishajya Kalpana, All India Institute of Ayurveda, New Delhi, expressed his views on “Drug Discovery and Development Phases and Introduction to Drug Safety”. He gave insight into the latest gazettes, along with many published and unpublished documents; when, where and to whom to report ADRs, which will prove to be appropriate guidance to the audience comprising many medical officers and future doctors. He also gave an introduction to the latest methods used in drug discovery.",
      "Prof. Sudip Rath, HOD, Dept. of Dravyaguna, National Institute of Ayurveda (Deemed to be University), Jaipur, deciphered the need of pharmacovigilance in AYUSH drugs and adverse drug reactions with classical and contemporary references. Unlike modern pharmaceuticals, AYUSH drugs are derived from natural sources, and while they are generally perceived as safe, they can still cause adverse drug reactions (ADRs) due to factors like improper dosage, contamination, or interactions with other medications. He encouraged the participants not to hesitate and to report ADRs positively, as it is not a complaint or meant to defame our science. Instead, it will augment the scientific development of drugs and assist in the 5 steps of pharmacovigilance, i.e. detection, assessment, understanding, prevention and treatment.",
      "A panel discussion was conducted, allowing participants to interact with the experts and seek clarifications on the discussed topics. More than 500 delegates across the country participated in the conference. The conference concluded with a session summary report by the Associate Dean, Dr. Vidyavati V. Hiremath, and the National Anthem.",
    ],
  },
  {
    title: "Medical camp in Farrukhnagar, Gurugram", date: "2025-04-25", camp: true, folder: "photos",
    page: field("medical-camp-report-at-farrukhnagar"),
    photos: [{ file: "ims-outreach-5.jpg", alt: "The medical camp in Farrukhnagar, Gurugram" }],
    text: [
      "A successful medical camp was organized on 25th April 2025 at Farrukhnagar, Gurugram, with the aim of providing free healthcare services to the local population. The camp was facilitated by a dedicated team comprising doctors, healthcare professionals, nursing staff, and volunteers who came together to ensure quality medical assistance reached those in need.",
      "Services offered during the camp included:",
      ["General health consultations", "Diagnostic tests such as blood pressure and blood sugar screenings", "Basic treatment and prescriptions", "Awareness sessions on hygiene, disease prevention, and the importance of a healthy lifestyle"],
      "Special attention was given to elderly patients and individuals with chronic illnesses, ensuring they received appropriate care and guidance. Over 27 patients benefited from the initiative, which emphasized early diagnosis and regular health monitoring.",
      "The camp was well-received by the community, reinforcing the need for ongoing medical outreach to promote better health in underserved areas.",
      "Key personnel:",
      ["Consultants: Dr. Pradeep, Dr. Seema", "RMO: Dr. Akash", "Interns: Himika, Puneet", "Nursing staff: Minakshi", "Camp coordinator: Mr. Vinod", "Attendant: Ravi"],
    ],
  },
  {
    title: "Medical camp in Harsaru, Gurugram", date: "2025-04-01", camp: true, folder: "photos",
    page: field("medical-camp-report-at-harsaru"),
    photos: [{ file: "ims-outreach-4.jpg", alt: "Doctors at the medical camp in Harsaru, Gurugram" }],
    text: [
      "A three-day free medical camp was successfully conducted from April 1st to April 3rd, 2025, at Harsaru, Gurugram. The purpose of the camp was to offer free Ayurveda medical consultations and healthcare services to the local residents.",
      "During the camp, a total of 95 patients suffering from various health conditions received medical attention and advice. This initiative was carried out with the collaborative efforts of a dedicated team of doctors, healthcare professionals, and volunteers.",
      ["Doctors: Dr. Subhash, Dr. Akash, Dr. Pooja", "Interns: Hariom, Puneet, Abhishek", "Nursing staff: Rakesh, Minakshi", "Camp coordinators: Mr. Satyapal, Mr. Vinod", "Attendant: Ravi"],
    ],
  },
  {
    title: "Medical camp of SGT Ayurved Hospital in the village of Dhankot", date: "2024-12-06", camp: true, folder: "photos",
    page: field("medical-camp-report-sgt-ayurved-hospital-at-dhankot"),
    photos: [{ file: "ims-outreach-2.jpg", alt: "The team of the medical camp in Dhankot" }],
    text: [
      "A medical camp was organized by SGT Ayurved Hospital on 6th December 2024 at Village Dhankot with the objective of providing free Ayurveda medical consultations and healthcare services to the local community.",
      "The camp was attended by esteemed medical professionals, including Dr. Lokesh, Assistant Professor in the Department of Kaya Chikitsa, Dr. Alka, Assistant Professor in Panchakarma, and Dr. Supriya, Associate Professor in Shalya Tantra, who offered expert advice and consultations to the patients.",
      "A total of 85 patients suffering from various health issues benefited from the camp. The success of the camp was made possible due to the active involvement of Dr. Pooja and Dr. Nitin (RMOs), Mr. Satyapal Singh (Admin), Mr. Rajesh (Pharmacy), Mr. Ravi (Attendant), Ms. Minakshi (Nursing Staff), and the interns from various departments, all of whom contributed to the smooth execution and management of the camp.",
      "The event proved to be a valuable opportunity for the villagers to receive much-needed healthcare and support.",
    ],
  },
  {
    title: "Medical camp of SGT Ayurved Hospital in the village of Iqbalpur", date: "2024-12-04", camp: true, folder: "photos",
    page: field("medical-camp-report-sgt-ayurved-hospital-at-iqbalpur"),
    photos: [{ file: "ims-outreach-1.jpg", alt: "Patients being registered at the medical camp in Iqbalpur" }],
    text: [
      "A medical camp was organized by SGT Ayurved Hospital on 4th December 2024, at Village Iqbalpur. The camp was aimed at providing Ayurveda medical consultation and advice to the local community. The following esteemed doctors from the hospital participated in the camp:",
      ["Dr. Lokesh, Assistant Professor, Department of Kaya Chikitsa", "Dr. Pardeep, Assistant Professor, Shalya Tantra", "Dr. Poonam, Associate Professor, Shalakya Tantra"],
      "A total of 58 patients suffering from various health conditions benefited from the consultations and medical advice provided during the camp.",
      "The smooth conduction of the camp was made possible through the dedicated efforts of the following team members:",
      ["Dr. Sakshi (RMO)", "Mr. Satyapal Singh (Admin)", "Mr. Rajesh (Pharmacy)", "Mr. Ravi (Attendant)", "Ms. Minakshi (Nursing Staff)", "Interns (various departments)"],
      "Their collective efforts ensured that the camp was well-organized and patients received timely care.",
    ],
  },
  {
    title: "Medical camp of SGT Ayurved Hospital in Kapashera, New Delhi", date: "2024-09-11", camp: true, folder: "photos",
    page: field("medical-camp-report-sgt-ayurved-hospital-at-kapashera"),
    photos: [{ file: "ims-outreach-3.jpg", alt: "Doctors seeing patients at the medical camp in Kapashera" }],
    text: [
      "A successful medical camp was held by SGT Ayurved Hospital on 11th September 2024, at Kapashera, New Delhi. The purpose of the camp was to offer free Ayurveda medical consultations and healthcare services to the local residents.",
      "The following expert medical professionals were present to assist patients and provide valuable guidance:",
      ["Dr. Lokesh, Assistant Professor, Department of Kaya Chikitsa", "Dr. Poonam, Associate Professor, Shalakya Tantra", "Dr. Supriya, Associate Professor, Shalya Tantra"],
      "During the camp, a total of 116 patients suffering from various health conditions received medical attention and advice.",
      "The success of the camp was made possible thanks to the active participation of the following team members:",
      ["Dr. Sakshi (RMO)", "Dr. Nitin (RMO)", "Mr. Satyapal Singh (Admin)", "Mr. Rajesh (Pharmacy)", "Mr. Ravi (Attendant)", "Ms. Minakshi (Nursing Staff)", "Interns (various departments)"],
      "Their collective commitment and hard work played a vital role in the effective organization and smooth execution of the camp, ensuring that the patients received the necessary care and attention.",
    ],
  },
  {
    title: "15 days Transitional Curriculum Programme, 2023-24 batch", date: "2024-02-12",
    page: field("transitional-curriculum-programme"),
    photos: [{ file: "transitional-curriculum-programme.webp", alt: "Lighting the lamp at the inauguration of the Transitional Curriculum Programme" }],
    text: [
      "An eventful day commences with the inauguration of the 15 days Transitional Curriculum Programme for the 2023-24 batch of BAMS at the Faculty of Indian Medical System.",
      "The newly admitted students were blessed with the wisdom words of Prof. (Dr.) O.P. Kalra, Honourable Vice Chancellor, SGT University. Prof. (Dr.) Rajesh Kumar Sinha, Dean Academics, SGT University, inspired the students through his enlightening words.",
      "Mr. Pawan, Ms. Riya, Ms. Namisha, Mr. Vaibhav, Mr. Sanjay and Ms. Dikshita (pursuing BAMS at FIMS) shared their experiences of vibrant life at the SGT University campus.",
      "The event also marked the felicitation of Ms. Himika and her mentor Dr. Kapil Yadav for the successful completion of the SPARK project under CCRAS.",
      "Prof. (Dr.) Prasanna V. Savanur, Dean, FIMS, concluded the session with his blessings and enriching thoughts.",
    ],
  },
  {
    title: "Workshop on Ayurpreneurship", date: "2024-02-12",
    page: field("workshop-on-ayurpreneurship"),
    photos: [{ file: "workshop-on-ayurpreneurship.webp", alt: "Guests lighting the lamp in the auditorium at the workshop on Ayurpreneurship" }],
    text: [
      "Industry meets Academia…",
      "A workshop on Ayurpreneurship was conducted on 30 September 2023 at the C-block Auditorium, SGT University, where Mr. Imran Javed Ansari from NirogStreet interacted with the BAMS students and interns of the Faculty of Indian Medical System.",
      "Prof. (Dr.) Annapurna R., Associate Dean, Faculty of Indian Medical System, SGT University, welcomed the guest with a sapling. Post session queries of the students and faculty members were addressed well by Mr. Ansari. Prof. (Dr.) Jyoti Kumbar, Head, Department of PTSR, felicitated the team member of NirogStreet and the event concluded with a vote of thanks by Prof. (Dr.) Rekha Phull, Head, Department of Kayachikitsa.",
    ],
  },
  {
    // Its photograph is missing on the official site as well (404).
    title: "Guest lecture on epigenetics in Ayurveda", date: "2024-02-12", page: field("guest-lecture-on-epigenetics-in-ayurveda"), photos: [],
    text: [
      "Lifestyle has a powerful influence on your genetic expression…",
      "An informative session by Dr. Sudhir Kumar, Head, Department of Rachna Sharir, Chaudhary Brahm Prakash Charak Ayurveda Sansthan, Govt. of NCT of Delhi, on 27 October 2023.",
    ],
  },
  {
    title: "Webinar on the concept of Garbhasamskara", date: "2024-02-12", poster: true, page: field("webinar-on-concept-of-garbhasamskara"),
    photos: [{ file: "webinar-on-concept-of-garbhasamskara.webp", alt: "Poster of the webinar on the concept of Garbhasamskara: 22nd September 2023, with Prof. Gayathri Bhat NV" }],
    text: ["An informative session on the concept of Garbhasanskar and its clinical relevance."],
  },
];
/** With the words and photos of the CMS, where it has them. */
export const moreEvents: Event[] = stories("ayurveda", listed, (s) => s.page, (s, own) => ({ ...own, title: s.title, date: s.date, page: s.href, photos: shots(s, own?.photos), text: s.parts.map((p) => p.li ?? p.h ?? p.p!) }), true);

/** Older entries on the NCISM page. They have a title, a date and at most a picture there, and no report: so no page here. */
export const earlier: { title: string; date: string; photo?: Shot; poster?: boolean }[] = words("ayurveda/ncism_credentials", "NCISM credentials", [
  { title: "Transitional Curriculum", date: "2022-04-27", photo: { file: "2022-transitional-curriculum.webp", alt: "New students listening to a teacher in a consulting room" , at: "30% 20%" } },
  { title: "Transitional Curriculum, day 12", date: "2022-04-25", photo: { file: "2022-transitional-curriculum-day12.webp", alt: "Students in a lecture during the Transitional Curriculum", at: "50% 35%" } },
  { title: "Quiz competition Prashna Manch 2022", date: "2022-03-10", photo: { file: "2022-prashna-manch-2022.webp", alt: "Lighting the lamp at the quiz competition Prashna Manch" } },
  { title: "Need of Philosophy in Ayurveda Clinical Practice", date: "2022-02-21" },
  { title: "Ayurveda Management of Pregnancy Induced Hypertension and its Complications", date: "2022-02-18", poster: true, photo: { file: "2022-ayurveda-management-of-pregnancy-induced-hypertension-its-complications.webp", alt: "Poster of the webinar on pregnancy induced hypertension, 18th February 2022" } },
]);
